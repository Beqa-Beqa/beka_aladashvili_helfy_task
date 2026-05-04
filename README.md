# Helfy

Task manager: Express backend + React (Vite) frontend.

## Setup

```bash
git clone <repo>
cd helfy-project
cd backend && npm install
cd ../frontend && npm install
```

Optional `backend/.env`:
```
PORT=4000
```

## Run

In two terminals:

```bash
# Terminal 1 — backend (http://127.0.0.1:4000)
cd backend
npm start

# Terminal 2 — frontend (http://localhost:3000)
cd frontend
npm start
```

## API

Base URL: `http://127.0.0.1:4000`

Task shape:
```json
{
  "id": 123,
  "title": "string",
  "description": "string",
  "completed": false,
  "createdAt": "2026-05-04T18:23:11.482Z",
  "priority": "low | medium | high"
}
```

| Method | Path | Body | Response |
|---|---|---|---|
| GET | `/api/tasks` | — | `200` array of tasks |
| POST | `/api/tasks` | `{ id, title, description, completed, priority }` | `201` new task (server sets `createdAt`) |
| PUT | `/api/tasks/:id` | `{ title, description, completed, priority }` | `200` updated task |
| PATCH | `/api/tasks/:id/toggle` | — | `200` task with flipped `completed` |
| DELETE | `/api/tasks/:id` | — | `204` no content |

Errors return `400` (validation/duplicate id), `404` (not found), or `500` (server error) with `{ "message": "..." }`.