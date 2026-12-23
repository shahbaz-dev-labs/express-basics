// The smallest useful Express server.
import express from "express";

const app = express();
const PORT = process.env.PORT ?? 3000;

app.get("/", (req, res) => {
  res.send("Hello! The server is running.\n");
});

app.listen(PORT, (err) => {
  if (err) throw err; // e.g. the port is already in use
  console.log(`Server running at http://localhost:${PORT}`);
});
