// Routing: match a method and path to a handler.
import express from "express";

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(express.json()); // Parses JSON bodies into req.body

app.get("/products", (req, res) => {
  res.json([{ id: 1, name: "Tea", price: 50 }]);
});

// Route parameter: /users/7 -> req.params.id === "7" (always a string)
app.get("/users/:id", (req, res) => {
  res.json({ id: req.params.id });
});

// Query string: /search?q=tea -> req.query.q === "tea"
app.get("/search", (req, res) => {
  res.json({ query: req.query.q ?? null });
});

app.post("/orders", (req, res) => {
  res.status(201).json({ message: "Order created", order: req.body });
});

app.listen(PORT, (err) => {
  if (err) throw err; // e.g. the port is already in use
  console.log(`Server running at http://localhost:${PORT}`);
});
