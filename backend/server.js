import http from "node:http";
import { mockTasks, mockUsers } from "./data/mockTasks.ts";

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  console.log(`Запрос: ${req.method} ${req.url}`);
  const mock = mockTasks;
  try {
    if (req.method === "GET" && req.url === "/tasks") {
      res.writeHead(200);
      res.end(JSON.stringify(mockTasks));
      return;
    }

    if (req.method === "GET" && req.url === "/users") {
      res.writeHead(200);
      res.end(JSON.stringify(mockUsers));
      return;
    }
  } catch (err) {
    console.log(err);
    res.writeHead(500);
    return;
  }
  res.writeHead(404);
  res.end(JSON.stringify({ message: "Error: Not Found" }));
});

server.listen(PORT, () => console.log(`Сервер запущен на порту ${PORT}!`));
