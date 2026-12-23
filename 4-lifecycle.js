// Request lifecycle: logs each step from request to response.
import express from "express";

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use((req, res, next) => {
  console.log(`\n--- ${req.method} ${req.url} ---`);
  console.log("1. middleware A: before next()");
  res.on("finish", () => console.log(`5. response sent with status ${res.statusCode}`));
  next();
  console.log("4. middleware A: after next()");
});

app.use((req, res, next) => {
  console.log("2. middleware B");
  next();
});

app.get("/ok", (req, res) => {
  console.log("3. route handler");
  res.json({ message: "OK" });
});

app.get("/error", (req, res) => {
  console.log("3. route handler throws");
  throw new Error("Something failed");
});

// Reached only when no route matched, so it must come after the routes.
app.use((req, res) => {
  console.log("3. no matching route");
  res.status(404).json({ error: "Not found" });
});

// Express recognises an error handler by its four parameters.
app.use((err, req, res, next) => {
  console.log(`   error handler: ${err.message}`);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, (err) => {
  if (err) throw err; // e.g. the port is already in use
  console.log(`Server running at http://localhost:${PORT}`);
});
