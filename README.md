# node-api-demo

A minimal REST API demo built with Node.js and Express.

## Requirements

- Node.js 18+
- npm

## Run locally

```bash
npm install
npm start
```

The server starts at `http://localhost:3000` by default. Set `PORT` to use another port.

For development with Node's built-in watcher:

```bash
npm run dev
```

## Endpoints

- `GET /` — API welcome message
- `GET /health` — health check
- `GET /api/v1/greeting?name=Alex` — personalized greeting
- `POST /api/v1/echo` — returns the JSON body sent in the request

Example requests:

```bash
curl http://localhost:3000/health
curl "http://localhost:3000/api/v1/greeting?name=Alex"
curl -X POST http://localhost:3000/api/v1/echo \
  -H "Content-Type: application/json" \
  -d '{"hello":"world"}'
```

## License

MIT
