const BODY_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

export function createKeyValueRow() {
  return {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    key: "",
    value: "",
    enabled: true,
  };
}

export function buildFinalUrl(baseUrl, params = []) {
  const url = new URL(baseUrl);

  params.forEach((param) => {
    if (param.enabled && param.key.trim()) {
      url.searchParams.append(param.key.trim(), param.value);
    }
  });

  return url.toString();
}

export function buildHeaders({
  method,
  headers = [],
  body,
  authorization,
}) {
  const requestHeaders = {};

  headers.forEach((header) => {
    if (header.enabled && header.key.trim()) {
      requestHeaders[header.key.trim()] = header.value;
    }
  });

  const canSendBody =
    BODY_METHODS.has(method.toUpperCase()) && typeof body === "string";
  const hasBody = canSendBody && body.trim().length > 0;

  if (hasBody) {
    const hasContentType = Object.keys(requestHeaders).some(
      (key) => key.toLowerCase() === "content-type",
    );

    if (!hasContentType) {
      requestHeaders["Content-Type"] = "application/json";
    }
  }

  if (authorization?.type === "bearer" && authorization.token) {
    requestHeaders.Authorization = `Bearer ${authorization.token}`;
  }

  if (authorization?.type === "basic") {
    const credentials = `${authorization.username || ""}:${authorization.password || ""}`;
    const bytes = new TextEncoder().encode(credentials);
    const binary = String.fromCharCode(...bytes);

    requestHeaders.Authorization = `Basic ${btoa(binary)}`;
  }

  return requestHeaders;
}

export function validateAndSerializeBody(method, body) {
  if (!BODY_METHODS.has(method.toUpperCase())) {
    return null;
  }

  if (!body || !body.trim()) {
    return null;
  }

  try {
    return JSON.stringify(JSON.parse(body));
  } catch (error) {
    const location = error.message ? ` ${error.message}` : "";
    throw new Error(`Invalid JSON body.${location}`, { cause: error });
  }
}
