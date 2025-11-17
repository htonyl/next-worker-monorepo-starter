import { users } from "./schema/users";
import migrations from "./migrations/migrations.js";
import { sqlBackedDurableObject } from "../base/sqlBackedDurableObject";

export class Users extends sqlBackedDurableObject(migrations) {
  async hello(name: string) {
    return `Hello, ${name}!`;
  }

  async insert(_user: typeof users.$inferInsert) {
    await this.db.insert(users).values(_user);
  }

  async select() {
    return this.db.select().from(users);
  }
}
