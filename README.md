# Express Basics

Small Express 5 servers covering routing, middleware and the request lifecycle, ending with a Todo API and a minimal Express clone.

## Getting started

Requires Node.js 22 or newer.

```bash
npm install
npm run hello
```

Servers run at `http://localhost:3000` and restart when a file is saved. Run one at a time, or set `PORT` to use another port.

## Examples

| Command | File | Endpoints |
|---|---|---|
| `npm run hello` | `1-hello.js` | `GET /` |
| `npm run routing` | `2-routing.js` | `GET /products`, `GET /users/:id`, `GET /search?q=`, `POST /orders` |
| `npm run middleware` | `3-middleware.js` | `GET /public`, `GET /private` |
| `npm run lifecycle` | `4-lifecycle.js` | `GET /ok`, `GET /error` |
| `npm run todo` | `5-todo-api.js` | See below |
| `npm run mini` | `6-mini-express.js` | `GET /` |

`GET /private` needs the header `x-token: demo-token`. Set `API_TOKEN` to change the value.

## Todo API

| Method | Path | Body | Success |
|---|---|---|---|
| GET | `/todos` | | 200 |
| GET | `/todos/:id` | | 200 |
| POST | `/todos` | `{ "title": "Read the docs" }` | 201 |
| PATCH | `/todos/:id/done` | | 200 |
| DELETE | `/todos/:id` | | 204 |

Invalid input returns 400, and an unknown id returns 404.

## Request lifecycle

```
Request -> middleware -> route handler -> Response
                              |-- no match -> 404 handler
                              |-- error    -> error handler
```

Express runs handlers in the order they are registered: middleware first, then routes, the 404 handler, and the error handler last.
