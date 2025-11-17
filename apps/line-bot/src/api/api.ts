import { Context, Hono } from "hono";
import type { CloudflareBindings } from "../../worker-configuration";
import { helloHandler } from "./public/hello";

export type ApiContext = Context<Env>;
type Env = { Bindings: CloudflareBindings };

const app = new Hono<Env>();

app.get("/hello", helloHandler);

export default app;