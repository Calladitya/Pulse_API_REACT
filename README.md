::: {align="center"}
# ⚡ PulseAPI

### A clean, lightweight API testing workspace built for developers.

**Build requests. Inspect responses. Debug APIs. Understand every
step.**

![React](https://img.shields.io/badge/React-2026-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-Powered-646CFF?logo=vite)
![JavaScript](https://img.shields.io/badge/JavaScript-JSX-F7DF1E?logo=javascript)
![Tailwind
CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss)
![Status](https://img.shields.io/badge/Status-Active%20Development-orange)
:::

------------------------------------------------------------------------

## 📌 About PulseAPI

**PulseAPI** is a React-based API testing platform designed to make
sending HTTP requests and inspecting API responses straightforward.

The project is being developed incrementally, with a focus on
understanding the complete request lifecycle---from configuring a
request to executing it, processing the response, and presenting useful
debugging information.

The current implementation provides a reusable request execution
foundation, request configuration controls, and a detailed response
workspace.

> **Project status:** Under active development. Features listed below
> describe the current frontend implementation; deployment and future
> capabilities may still be in progress.

## ✨ Features

### Request Builder

-   Select HTTP methods: `GET`, `POST`, `PUT`, `PATCH`, and `DELETE`.
-   Enter a request URL.
-   Submit a request using the Send button or Enter key.
-   Configure query parameters.
-   Add custom request headers.
-   Write and validate JSON request bodies.
-   Configure Bearer Token and Basic Authentication.

### Request Execution

-   Reusable request execution lifecycle.
-   Loading and request status handling.
-   Request cancellation and replacement.
-   Timeout and network-error handling.
-   HTTP responses remain distinguishable from network failures.

### Response Inspector

-   View HTTP status code and status text.
-   Inspect response time and approximate response size.
-   View response body in formatted or raw mode.
-   Display JSON with token coloring.
-   Display plain-text responses.
-   Handle empty responses.
-   Inspect response headers.
-   Show browser-safe cookie availability information.

### Developer Workspace

-   Dark developer-focused interface.
-   Responsive request controls.
-   Clear request and response sections.
-   UI states for loading, errors, and empty responses.

## 🧰 Tech Stack

  Technology          Purpose
  ------------------- -----------------------------------------
  React               Component-based user interface
  Vite                Development server and production build
  JavaScript (JSX)    Application logic and UI components
  Tailwind CSS v4     Styling and responsive layouts
  Browser Fetch API   Sending HTTP requests

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

-   [Node.js](https://nodejs.org/) (use a version compatible with the
    project dependencies)
-   npm
-   Git

### 1. Clone the repository

``` bash
git clone https://github.com/Calladitya/Pulse_API_REACT.git
cd Pulse_API_REACT
```

### 2. Install dependencies

``` bash
npm install
```

### 3. Start the development server

``` bash
npm run dev
```

Open the local URL printed in your terminal by Vite.

## 🏗️ Production Build

Create an optimized production build:

``` bash
npm run build
```

Vite generates the production files in the `dist/` directory.

Preview the production build locally:

``` bash
npm run preview
```

## ✅ Available Checks

Run the project checks with:

``` bash
npm run lint
npm run build
```

## 🧪 API Testing Guide

You can use the following public endpoints to test common response
scenarios from PulseAPI.

  ------------------------------------------------------------------------------------------------------------
  Scenario          Method            URL                                                   Expected result
  ----------------- ----------------- ----------------------------------------------------- ------------------
  Successful JSON   GET               `https://jsonplaceholder.typicode.com/todos/1`        `200 OK` with JSON
  response                                                                                  

  JSON 404 response GET               `https://jsonplaceholder.typicode.com/todos/999999`   `404 Not Found`

  Plain-text        GET               `https://httpstat.us/200`                             `200 OK` with text
  response                                                                                  

  Empty response    GET               `https://httpstat.us/204`                             `204 No Content`
  ------------------------------------------------------------------------------------------------------------

### Test a POST request

**Method:** `POST`

**URL:**

``` text
https://jsonplaceholder.typicode.com/posts
```

**Header:**

``` text
Content-Type: application/json
```

**Body:**

``` json
{
  "title": "PulseAPI Test",
  "body": "Testing a POST request",
  "userId": 1
}
```

Expected result: `201 Created` with a response containing the submitted
post data and an assigned ID.

### Test a PATCH request

**Method:** `PATCH`

**URL:**

``` text
https://jsonplaceholder.typicode.com/posts/1
```

**Header:**

``` text
Content-Type: application/json
```

**Body:**

``` json
{
  "title": "Updated by PulseAPI"
}
```

Expected result: `200 OK` with the updated representation.

> **Note:** JSONPlaceholder is a fake REST API for testing. POST and
> PATCH requests return simulated responses; they do not permanently
> update a real database.

### Expected request behavior

-   Successful JSON responses should be parsed and formatted.
-   HTTP error responses such as `404` should retain their HTTP status
    and response body.
-   Plain-text responses should be displayed without forcing JSON
    parsing.
-   Empty responses such as `204 No Content` should show an
    empty-response state.
-   Invalid URLs should produce a useful validation or request error.
-   Network failures and timeouts should be distinguishable from HTTP
    status responses.

> Public APIs may be temporarily unavailable or affected by browser CORS
> policies. A failed browser request does not necessarily mean the
> request builder itself is broken.

## 📁 Project Documentation

The documentation directory contains detailed material about the
codebase and learning process.

  ----------------------------------------------------------------------------------
  Document                                       Description
  ---------------------------------------------- -----------------------------------
  [Architecture](docs/ARCHITECTURE.md)           Application architecture and major
                                                 responsibilities

  [Learning Notes](docs/LEARNING_NOTES.md)       Concepts and implementation notes

  [Frontend API                                  Frontend request and response
  Documentation](docs/API_DOCUMENTATION.md)      implementation

  [Project Journey](docs/PROJECT_JOURNEY.md)     Development journey and
                                                 implementation decisions

  [File-by-File                                  Explanation of important project
  Guide](docs/FILE_BY_FILE_GUIDE.md)             files

  [Data Flow](docs/DATA_FLOW.md)                 Component relationships and request
                                                 data flow

  [React Concepts in                             React and JavaScript concepts used
  PulseAPI](docs/REACT_CONCEPTS_IN_PROJECT.md)   in the project

  [Debugging and                                 Debugging notes and test records
  Testing](docs/DEBUGGING_AND_TESTING.md)        

  [Learning Roadmap](docs/LEARNING_ROADMAP.md)   Suggested sequence for
                                                 understanding the codebase
  ----------------------------------------------------------------------------------

## 🗺️ Development Roadmap

PulseAPI is being built in milestones. The following are possible next
steps, not claims that they are already implemented:

-   [ ] Request history and replay
-   [ ] Collections for organizing saved requests
-   [ ] Environment variables
-   [ ] Further UI and accessibility improvements
-   [ ] Backend integration and persistent storage
-   [ ] Deployment and production hardening

## 🔐 Security Notes

-   Do not commit `.env` files, API keys, passwords, or private tokens.
-   Avoid sharing screenshots or logs that expose authorization
    credentials.
-   Treat browser-based API testing carefully: browser CORS restrictions
    can prevent access to some APIs or response headers.
-   Browser JavaScript cannot read `HttpOnly` cookies.

## 🤝 Contributing

This is an actively developed learning project. Suggestions, bug
reports, and improvements are welcome.

If you want to contribute:

1.  Fork the repository.
2.  Create a feature branch.
3.  Make a focused change.
4.  Run the available checks.
5.  Open a pull request describing the change.

## 👨‍💻 Author

**Aditya Nath Tiwari**

-   GitHub: [@Calladitya](https://github.com/Calladitya)
-   Project: [PulseAPI](https://github.com/Calladitya/Pulse_API_REACT)

------------------------------------------------------------------------

::: {align="center"}
**Built to learn, test, and understand APIs --- one request at a time.**
:::

