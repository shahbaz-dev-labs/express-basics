// Middleware: functions that run between the request and the route handler.
// Each one must either call next() or send a response.
import express from "express";

const app = express();
const PORT = process.env.PORT ?? 3000;

// Demo value only. Real applications should not hard-code secrets.
const API_TOKEN = process.env.API_TOKEN ?? "demo-token";

function logger(req, res, next) {
  console.log(`${req.method} ${req.url}`);
  next();
}

function requireToken(req, res, next) {
  if (req.get("x-token") !== API_TOKEN) {
    return res.status(401).json({ error: "Invalid or missing token" });
  }
  req.user = { name: "Ali" }; // Available to later handlers
  next();
}

app.use(logger); // Runs for every request

app.get("/public", (req, res) => {
  res.json({ message: "Anyone can see this" });
});

// requireToken runs for this route only
app.get("/private", requireToken, (req, res) => {
  res.json({ message: `Hello ${req.user.name}` });
});

app.listen(PORT, (err) => {
  if (err) throw err; // e.g. the port is already in use
  console.log(`Server running at http://localhost:${PORT}`);
});
