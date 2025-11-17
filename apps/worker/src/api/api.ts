import { Context, Hono } from "hono";
import type { CloudflareBindings } from "../../worker-configuration";
import { helloHandler } from "./public/hello";
import { getUsers } from "./admin/getUsers";

export type ApiContext = Context<Env>;
type Env = { Bindings: CloudflareBindings };

const app = new Hono<Env>();

app.get("/hello", helloHandler);
app.get("/admin/users", getUsers);

export default app;