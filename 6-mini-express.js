// A minimal version of Express built on the Node http module.
// It keeps an ordered list of functions, and next() runs the following one.
import http from "node:http";

function miniExpress() {
  const layers = []; // Middleware and routes, in registration order

  return {
    use(fn) {
      layers.push({ fn });
    },
    get(path, fn) {
      layers.push({ method: "GET", path, fn });
    },
    listen(port, callback) {
      http
        .createServer((req, res) => {
          let i = 0;

          function next() {
            const layer = layers[i++];
            if (!layer) {
              res.statusCode = 404;
              return res.end("Not found\n");
            }
            const isMiddleware = !layer.path;
            const isMatch = layer.method === req.method && layer.path === req.url;
            if (isMiddleware || isMatch) layer.fn(req, res, next);
            else next(); // No match, try the next layer
          }

          next();
        })
        .listen(port, callback);
    },
  };
}

const app = miniExpress();
const PORT = process.env.PORT ?? 3000;

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  res.end("Hello from mini Express!\n");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
