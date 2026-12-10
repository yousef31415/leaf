# Architecture

Derived from `requirements.md`. Requirement IDs are shown in parentheses.

## Project layout
- `app/client/`: React + TypeScript frontend (Vite dev server).
- `app/server/`: Express + TypeScript backend.

## Decisions
- **D1. Markdown is rendered in the browser** with React. The server returns raw `.md` text. (R6, R14, R15, R16)
- **D2. Config is a JSON file.** Its path comes from a command-line argument. If no argument is given, the app uses `~/.config/leaf/config.json`. The argument wins when both are present. (R4, R20)
- **D3. Search uses an in-memory index** that the file watcher keeps up to date. The index stores plain text extracted from each `.md` file. (R18, R13)
- **D4. Development runs two servers.** The Vite dev server serves the frontend and proxies API calls to the Express server. (T1, T2)
- **D5. Browser state is stored in localStorage.** It holds the last opened file and its scroll position. (R19)
- **D6. The server is read-only.** It exposes GET endpoints only. (R10)
- **D7. The server listens on localhost only.** (R11, R12)
- **D8. Production runs as one process.** Express serves the built React app and the API on one port. Development keeps the separate Vite server (D4). (R11, R12)

## Server components (`app/server/`)
- **Config loader**: reads the JSON config from the CLI argument or the default path, and provides the content directory. (R4, R20)
- **Content scanner**: walks the content directory and builds the tree of `.md` files, keeping nested folders as they are. Ignores non-`.md` files. (R1, R2, R3)
- **File watcher**: detects added, changed, renamed, and deleted files and directories. Updates the content tree and the search index. (R13)
- **Change notifier**: pushes change events to open browser pages, using Server-Sent Events. (R13)
- **Search index**: in-memory store of plain text per `.md` file, with search over it. (R18)
- **Content API**: read-only endpoints for the tree, raw file content, and search results. (R5, R6, R10, R18)
- **Local binding**: listens on localhost only. (R11, R12)

## Browser components (`app/client/`)
- **Tree sidebar**: shows the navigable tree of `.md` files on the left. (R5)
- **Document view**: renders the selected Markdown file, with code highlighting, tables, and links to other `.md` files opened in the app. Scrolls to headings on request. (R6, R8, R14, R15, R16)
- **Table of contents sidebar**: lists the headings of the open file on the right and updates when the file changes. (R7, R9)
- **Search UI**: search box and results list; selecting a result opens that file. (R18)
- **Live-update client**: listens for change events and refreshes the tree and the open document. (R13)
- **Browser state store**: saves and restores the last opened file and scroll position. (R19)

## Data flow
1. On startup, the server loads the config, scans the content directory, and builds the search index.
2. The browser requests the tree and renders the tree sidebar.
3. When a file is selected, the browser requests its raw text, renders it, and builds the table of contents from its headings.
4. The watcher detects a change, updates the tree and search index, and sends an event over SSE. The browser refreshes the tree and the open document.

## Open items
- None.
