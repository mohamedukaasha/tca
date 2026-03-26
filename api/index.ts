import { Hono } from "hono";
import { handle } from "hono/vercel";

const app = new Hono().basePath("/api");

// You can add your API routes here or import them from src/worker
app.get("/hello", (c) => {
  return c.json({
    message: "Hello from RivoDrive API (Vercel)!",
  });
});

export const GET = handle(app);
export const POST = handle(app);
export const PUT = handle(app);
export const DELETE = handle(app);
export const PATCH = handle(app);
