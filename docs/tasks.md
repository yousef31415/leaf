# Tasks

## 1. Project setup
- [*] Create `app/` with `client/` and `server/` folders
- [*] Add `.gitignore` for `node_modules/` and `dist/` (keep `package-lock.json` tracked)
- [*] Set up TypeScript for both packages
- [*] Set up Vitest for both packages
- [*] Set up oxlint with the React plugin enabled (rules-of-hooks and exhaustive-deps)
- [*] Set up Prettier for formatting, with `lint` and `format` scripts in the root workspace
- [*] Set up the Vite dev server with a proxy to the Express server (D4)

## 2. Server core
- [ ] Config loader: read the JSON config from the CLI argument, or from `~/.config/leaf/config.json` as fallback (D2, R4, R20)
- [ ] Test config loader: argument wins, fallback works, missing or invalid config fails clearly
- [ ] Content scanner: build the nested `.md` tree, ignoring other files (R1, R2, R3)
- [ ] Test content scanner with nested folders and non-`.md` files
- [ ] Search index: store plain text per `.md` file and search it (D3, R18)
- [ ] Test search index: matching, no match, and Markdown syntax stripped
- [ ] File watcher: detect add, change, rename, and delete events (R13)
- [ ] Test file watcher: each event type updates the tree and index
- [ ] Change notifier: send change events over Server-Sent Events (R13)
- [ ] Test change notifier: connected clients receive events

## 3. Server API
- [ ] Content API: GET endpoints for the tree, raw file content, and search (R5, R6, R18)
- [ ] Read-only enforcement: no write routes exist (D6, R10)
- [ ] Local binding: listen on localhost only (D7, R11, R12)
- [ ] Test API endpoints and that non-GET methods are rejected
- [ ] Production serving: Express serves the built frontend on the same port (D8)

## 4. Browser core
- [ ] App shell: three-column layout (tree, document, table of contents) and React Router routes where the URL holds the file path (R16, R19)
- [ ] Test app shell: route opens the file from the URL, and the layout renders all three columns
- [ ] Missing or unreadable file: show a message and a link to the first file, including when the open file is deleted (R21)
- [ ] Test missing-file handling in the browser and 404 responses from the Content API
- [ ] Empty content directory: show a message in the tree and document areas (R22)
- [ ] Test empty-directory handling
- [ ] Browser API client: wrapper for the server endpoints and SSE stream
- [ ] Test API client against mocked responses
- [ ] Browser state store: save and restore last file and scroll position in localStorage (D5, R19)
- [ ] Test browser state store

## 5. Browser components
- [ ] Markdown renderer: code highlighting, tables, links to other `.md` files opened in the app (D1, R14, R15, R16)
- [ ] Test renderer: code blocks, tables, and `.md` link handling
- [ ] Tree sidebar: navigable tree of `.md` files (R5)
- [ ] Test tree sidebar
- [ ] Document view: render the open file, scroll to a heading (R6, R8)
- [ ] Test document view and heading scroll
- [ ] Table of contents sidebar: headings of the open file, updated on change (R7, R9)
- [ ] Test table of contents
- [ ] Search UI: search box and results that open the chosen file (R18)
- [ ] Test search UI
- [ ] Live-update client: refresh tree and open document on change events (R13)
- [ ] Test live-update client

## 6. Vertical slices
- [ ] Slice 1: open the app, see the tree, open a file, see its content
- [ ] Slice 2: headings in the right sidebar, click to scroll, remembered position after reload
- [ ] Slice 3: search across files and open a result
- [ ] Slice 4: edit a file on disk and see the change without reloading
- [ ] Slice 5: production run with one command (D8)
