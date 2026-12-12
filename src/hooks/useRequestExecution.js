import { useCallback, useEffect, useRef, useState } from "react";
import {
  buildFinalUrl,
  buildHeaders,
  validateAndSerializeBody,
} from "../utils/requestUtils";

const DEFAULT_TIMEOUT_MS = 30000;

function validateUrl(url) {
  if (!url.trim()) {
    return "Enter a URL before sending the request.";
  }

  try {
    const parsedUrl = new URL(url);

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return "Only HTTP and HTTPS URLs are supported.";
    }

    return null;
  } catch {
    return "Enter a valid URL, including http:// or https://.";
  }
}

function parseResponseBody(rawText, contentType) {
  if (!rawText) {
    return {
      body: null,
      displayText: "",
      isJson: contentType.includes("json"),
      jsonValid: true,
    };
  }

  const shouldParseJson =
    contentType.includes("json") ||
    rawText.trim().startsWith("{") ||
    rawText.trim().startsWith("[");

  if (shouldParseJson) {
    try {
      const body = JSON.parse(rawText);
      return {
        body,
        displayText: JSON.stringify(body, null, 2),
        isJson: true,
        jsonValid: true,
      };
    } catch (caughtError) {
      return {
        body: rawText,
        displayText: rawText,
        isJson: true,
        jsonValid: false,
        parseError: caughtError.message,
      };
    }
  }

  return {
    body: rawText,
    displayText: rawText,
    isJson: false,
    jsonValid: false,
  };
}

function getResponseSize(rawText, headers) {
  const contentLength = headers["content-length"];

  if (contentLength && !Number.isNaN(Number(contentLength))) {
    return Number(contentLength);
  }

  return new TextEncoder().encode(rawText).length;
}

function createErrorResponse(method, url, error, responseTime = null) {
  return {
    method,
    url,
    status: null,
    statusText: null,
    responseTime,
    responseSize: null,
    headers: {},
    body: null,
    rawBody: "",
    displayText: "",
    contentType: "",
    isJson: false,
    jsonValid: false,
    error,
  };
}

export default function useRequestExecution(timeoutMs = DEFAULT_TIMEOUT_MS) {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);
  const [status, setStatus] = useState(null);
  const [responseTime, setResponseTime] = useState(null);
  const [requestInfo, setRequestInfo] = useState(null);

  const activeRequestRef = useRef(null);

  const cancelActiveRequest = useCallback(() => {
    const activeRequest = activeRequestRef.current;

    if (!activeRequest) {
      return;
    }

    activeRequestRef.current = null;
    window.clearTimeout(activeRequest.timeoutId);
    activeRequest.controller.abort();
  }, []);

  useEffect(() => {
    return () => {
      cancelActiveRequest();
    };
  }, [cancelActiveRequest]);

  const executeRequest = useCallback(
    async ({
      url,
      method,
      params = [],
      headers = [],
      body = "",
      authorization = { type: "none" },
    }) => {
      let finalUrl;
      let serializedBody;

      try {
        finalUrl = buildFinalUrl(url, params);
      } catch {
        const validationError = validateUrl(url);
        cancelActiveRequest();
        setLoading(false);
        setResponse(null);
        setError(validationError);
        setStatus(null);
        setResponseTime(null);
        setRequestInfo({ method, url });
        setResponse(createErrorResponse(method, url, validationError));
        return;
      }

      const validationError = validateUrl(finalUrl);

      if (validationError) {
        cancelActiveRequest();
        setLoading(false);
        setResponse(null);
        setError(validationError);
        setStatus(null);
        setResponseTime(null);
        setRequestInfo({ method, url: finalUrl || url });
        setResponse(
          createErrorResponse(method, finalUrl || url, validationError),
        );
        return;
      }

      try {
        serializedBody = validateAndSerializeBody(method, body);
      } catch (caughtError) {
        cancelActiveRequest();
        setLoading(false);
        setResponse(null);
        setError(caughtError.message);
        setStatus(null);
        setResponseTime(null);
        setRequestInfo({ method, url: finalUrl });
        setResponse(createErrorResponse(method, finalUrl, caughtError.message));
        return;
      }

      cancelActiveRequest();

      setRequestInfo({ method, url: finalUrl });
      setLoading(true);
      setResponse(null);
      setError(null);
      setStatus(null);
      setResponseTime(null);

      const controller = new AbortController();
      const activeRequest = {
        controller,
        timeoutId: null,
        timedOut: false,
        method,
        url: finalUrl,
      };
      activeRequestRef.current = activeRequest;

      const startedAt = performance.now();

      activeRequest.timeoutId = window.setTimeout(() => {
        activeRequest.timedOut = true;
        controller.abort();
      }, timeoutMs);

      try {
        const fetchOptions = {
          method,
          signal: controller.signal,
          headers: buildHeaders({
            method,
            headers,
            body,
            authorization,
          }),
        };

        if (serializedBody !== null) {
          fetchOptions.body = serializedBody;
        }

        const fetchResponse = await fetch(finalUrl, fetchOptions);

        const rawText = await fetchResponse.text();
        const elapsedTime = Math.round(performance.now() - startedAt);
        const contentType =
          fetchResponse.headers.get("content-type")?.toLowerCase() ?? "";
        const responseHeaders = Object.fromEntries(fetchResponse.headers.entries());
        const parsedBody = parseResponseBody(rawText, contentType);

        if (activeRequestRef.current !== activeRequest) {
          return;
        }

        setStatus({
          code: fetchResponse.status,
          text: fetchResponse.statusText,
          ok: fetchResponse.ok,
        });
        setResponseTime(elapsedTime);
        setResponse({
          method,
          url: finalUrl,
          status: fetchResponse.status,
          statusText: fetchResponse.statusText,
          responseTime: elapsedTime,
          responseSize: getResponseSize(rawText, responseHeaders),
          error: null,
          body: parsedBody.body,
          displayText: parsedBody.displayText,
          rawBody: rawText,
          headers: responseHeaders,
          contentType,
          size: getResponseSize(rawText, responseHeaders),
          isJson: parsedBody.isJson,
          jsonValid: parsedBody.jsonValid,
          parseError: parsedBody.parseError ?? null,
        });
      } catch (caughtError) {
        if (activeRequestRef.current !== activeRequest) {
          return;
        }

        const elapsedTime = Math.round(performance.now() - startedAt);
        setResponseTime(elapsedTime);
        setStatus(null);
        setResponse(null);

        let requestError;

        if (activeRequest.timedOut) {
          requestError = `Request timed out after ${timeoutMs} milliseconds.`;
        } else if (caughtError.name === "AbortError") {
          requestError = "The request was cancelled.";
        } else {
          requestError =
            caughtError instanceof Error
              ? caughtError.message
              : "A network error occurred.";
        }

        setError(requestError);
        setResponse(
          createErrorResponse(method, finalUrl, requestError, elapsedTime),
        );
      } finally {
        if (activeRequestRef.current === activeRequest) {
          window.clearTimeout(activeRequest.timeoutId);
          activeRequestRef.current = null;
          setLoading(false);
        }
      }
    },
    [cancelActiveRequest, timeoutMs],
  );

  const cancelRequest = useCallback(() => {
    const activeRequest = activeRequestRef.current;

    if (activeRequest) {
      activeRequestRef.current = null;
      window.clearTimeout(activeRequest.timeoutId);
      activeRequest.controller.abort();
      const requestError = "The request was cancelled.";
      setLoading(false);
      setError(requestError);
      setResponse(
        createErrorResponse(
          activeRequest.method,
          activeRequest.url,
          requestError,
        ),
      );
      setStatus(null);
      setResponseTime(null);
    }
  }, []);

  return {
    executeRequest,
    cancelRequest,
    loading,
    response,
    error,
    status,
    responseTime,
    requestInfo,
  };
}
