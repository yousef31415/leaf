import express from "express";

const port = Number(process.env.PORT ?? 3000);
const app = express();

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.listen(port, "127.0.0.1", () => {
  console.log(`Leaf server listening on http://127.0.0.1:${port}`);
});
