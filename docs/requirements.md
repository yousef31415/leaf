# Requirements

## Purpose
Serve a directory tree of Markdown files through a web interface for browsing and reading.

## Content source
- R1. The system reads a root directory that may contain nested subdirectories.
- R2. Only `.md` files are listed and served. Other files are ignored.
- R3. The directory tree is reflected as-is (folders and files keep their structure).
- R4. The content directory is set through a config file.

## Web interface
- R5. The left sidebar shows the navigable tree of available `.md` files, following the directory structure.
- R6. Selecting a file in the left sidebar renders its Markdown content in the main area.
- R7. The right sidebar shows the headings of the currently open file (a table of contents).
- R8. Selecting a heading in the right sidebar scrolls the main area to that heading.
- R9. The right sidebar updates when the current file changes.
- R13. Changes to files and directories in the content directory (added, edited, renamed, deleted) appear in the browser without a manual page reload.
- R14. Code blocks in Markdown files are syntax-highlighted.
- R15. Tables in Markdown files are rendered as tables.
- R16. Links to other `.md` files in the content directory open that file in the app.
- R17. Math rendering is out of scope.
- R18. The user can search the text of all `.md` files in the content directory and open a matching file from the results.

## Errors
- R21. If a file is missing or cannot be read, the document area shows a clear message and a link back to the first file in the tree. If the open file is deleted, the same message is shown.
- R22. If the content directory has no `.md` files, the app starts and shows a message saying so in the tree and document areas.

## State
- R19. The app remembers the last opened file and its scroll position between visits. This state is stored in the browser, not on the server.
- R20. Config is read from the config file.

## Access
- R10. The site is read-only: users can view files but cannot edit, create, or delete them.
- R11. The site has a single user, running locally.
- R12. The site is reachable through a web browser on the local machine only. Remote access is not supported.

## Technology
- T1. Frontend: React.
- T2. Backend: Express.
- T3. Language: TypeScript.

## Open questions
