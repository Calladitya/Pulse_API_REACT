# PulseAPI

PulseAPI is a React-based API testing platform under incremental development.
The current milestone provides the request builder foundation and reusable
request execution lifecycle.

## Current Features

- HTTP method selection
- URL input and Enter-key submission
- Loading state
- HTTP status and status text
- Response time
- Approximate response size
- JSON response formatting
- Plain-text response display
- Empty-response state
- Network and timeout error state
- Request cancellation and replacement
- Query parameter configuration
- Custom header configuration
- JSON request-body editor and validation
- Bearer and Basic request authorization
- Response overview with status, URL, method, duration, and size
- Pretty/raw response body views with JSON token coloring
- Response headers and browser-safe cookie availability panel
- Dark developer workspace with responsive request controls

## Technology

- React
- Vite
- JavaScript JSX
- Tailwind CSS v4
- Browser Fetch API

## Run Locally

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite.

## Available Checks

```powershell
npm run lint
npm run build
```

## Milestone 1 Testing

Use publicly accessible endpoints:

1. JSON success: `https://jsonplaceholder.typicode.com/todos/1`
2. JSON 404: `https://jsonplaceholder.typicode.com/todos/999999`
3. Plain text: `https://httpstat.us/200`
4. Empty response: `https://httpstat.us/204`
5. Invalid URL: `not-a-url`

Expected behavior:

- JSON success is parsed and formatted.
- 404 remains a 404 response and displays its body.
- Plain text is displayed without JSON parsing.
- 204 shows an empty-response state.
- Invalid URLs show a validation error.
- HTTP status responses are not displayed as network failures.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Learning Notes](docs/LEARNING_NOTES.md)
- [Frontend API Documentation](docs/API_DOCUMENTATION.md)
- [Project Journey](docs/PROJECT_JOURNEY.md)
- [File-by-File Guide](docs/FILE_BY_FILE_GUIDE.md)
- [Component and Request Data Flow](docs/DATA_FLOW.md)
- [React Concepts in PulseAPI](docs/REACT_CONCEPTS_IN_PROJECT.md)
- [Debugging and Testing Record](docs/DEBUGGING_AND_TESTING.md)
- [Learning Roadmap](docs/LEARNING_ROADMAP.md)
