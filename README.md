# URL Shortener (React + TypeScript + Material UI)

A URL Shortener web app built with React (TypeScript), React Router, and Material UI. Includes a reusable logging middleware that posts logs to the evaluation service, supports up to 5 URLs per submission, optional custom shortcodes, expiry handling, and a statistics page backed by localStorage.

## Quick Start

```bash
npm install
npm start
```

App will be available at http://localhost:3000

If you see an AJV startup error, run:

```bash
npm install -D ajv@6.12.6 ajv-keywords@3.5.2
npm start
```

If npm tries to spawn Java (PATH issue), set npm shell to PowerShell:

```powershell
npm config set shell "C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe"
npm config set script-shell "C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe"
```

## Features

- Up to 5 URLs per submission
- Default validity: 30 minutes (if not provided)
- Optional custom shortcode (unique, alphanumeric, ≤ 24 chars)
- Auto-generated shortcode if not provided
- Client-side validation
- Persistence via localStorage
- Statistics page lists all links with Active/Expired status
- Redirect route `/:shortcode` handles valid, expired, invalid
- Material UI components and responsive layout
- Logging middleware posts to evaluation service

## Routes

- `/` Shortener page (form, confirmations)
- `/stats` Statistics page (table listing)
- `/:shortcode` Redirect page

## Logging Middleware

File: `src/utils/logger.ts`

```ts
export async function Log(
  stack: "frontend" | "backend",
  level: "info" | "error" | "debug",
  pkg: "component" | "handler" | "route",
  message: string
): Promise<void>;
```

Destination: POST `http://20.244.56.144/evaluation-service/logs`

Body:

```json
{ "stack": "frontend", "level": "info", "package": "component", "message": "..." }
```

## Data Model (localStorage)

Key: `short-links`

```ts
{
  shortcode: string;
  longUrl: string;
  expiry: number;     // epoch ms
  createdAt: number;  // epoch ms
}
```

Expired links remain visible in stats (status = Expired) and do not redirect.

## Project Structure

```
src/
  components/
    UrlForm.tsx
    UrlTable.tsx
  pages/
    Shortener.tsx
    Stats.tsx
    Redirect.tsx
  utils/
    logger.ts
    storage.ts
  App.tsx
  index.tsx
public/
  index.html
```

## Validation Rules

- URL must be valid (http/https)
- Validity must be a positive integer (minutes). Defaults to 30 if empty
- Shortcode: alphanumeric, ≤ 24 chars, must be unique

## Scripts

```json
{
  "start": "react-scripts start",
  "build": "react-scripts build",
  "test": "react-scripts test",
  "eject": "react-scripts eject"
}
```

## Troubleshooting

- AJV error (`Cannot find module 'ajv/dist/compile/codegen'`):
  - `npm install -D ajv@6.12.6 ajv-keywords@3.5.2`
- npm spawns Java binary (`spawn ... Java ... ENOENT`):
  - `npm config set shell "C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe"`
  - `npm config set script-shell "C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe"`
- Port 3000 not responding:
  - Ensure `npm start` is running; check firewall/proxy

## Notes

- Authentication is assumed; no login/signup
- All `console.log` calls are replaced by the `Log()` middleware
- The app runs at `http://localhost:3000`
