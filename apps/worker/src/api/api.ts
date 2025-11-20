import { Context, Hono } from "hono";
import { cors } from "hono/cors";
import type { CloudflareBindings } from "../../worker-configuration";
import { helloHandler } from "./public/hello";
import { getUsers } from "./admin/getUsers";

export type ApiContext = Context<Env>;
type Env = { Bindings: CloudflareBindings };

const app = new Hono<Env>();

// Enable CORS for all routes
app.use(
  "*",
  cors({
    origin: "*", // You may want to restrict this to your admin frontend URL
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
    credentials: true,
  })
);

// Public endpoints
app.get("/hello", helloHandler);
app.get("/admin/users", getUsers);

export default app;