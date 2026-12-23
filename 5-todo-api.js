// A small Todo API. Data is kept in memory and is lost when the server stops.
import express from "express";

const app = express();
const PORT = process.env.PORT ?? 3000;

let todos = [{ id: 1, title: "Learn Express", done: false }];
let nextId = 2;

app.use(express.json());

// Groups the todo routes; mounted at /todos below.
const router = express.Router();

// Loads the todo for every route that contains :id.
router.param("id", (req, res, next, id) => {
  req.todo = todos.find((t) => t.id === Number(id));
  if (!req.todo) return res.status(404).json({ error: "Todo not found" });
  next();
});

router.get("/", (req, res) => {
  res.json(todos);
});

router.get("/:id", (req, res) => {
  res.json(req.todo);
});

router.post("/", (req, res) => {
  const title = req.body?.title;
  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "title is required" });
  }
  const todo = { id: nextId++, title: title.trim(), done: false };
  todos.push(todo);
  res.status(201).json(todo);
});

router.patch("/:id/done", (req, res) => {
  req.todo.done = true;
  res.json(req.todo);
});

router.delete("/:id", (req, res) => {
  todos = todos.filter((t) => t !== req.todo);
  res.status(204).end();
});

app.use("/todos", router);

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use((err, req, res, next) => {
  const status = err.status ?? 500; // express.json() sets 400 for invalid JSON
  if (status >= 500) console.error(err);
  res.status(status).json({ error: status < 500 ? "Bad request" : "Internal server error" });
});

app.listen(PORT, (err) => {
  if (err) throw err;
  console.log(`Server running at http://localhost:${PORT}`);
});
