import { DurableObject } from "cloudflare:workers";

export class Users extends DurableObject {
  async hello(name: string) {
    return `Hello, ${name}!`;
  }
}