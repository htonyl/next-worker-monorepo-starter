import { DurableObject } from "cloudflare:workers";
import { drizzle, DrizzleSqliteDODatabase } from "drizzle-orm/durable-sqlite";
import { migrate } from "drizzle-orm/durable-sqlite/migrator";

export const sqlBackedDurableObject = (migrations: Migration[]) => {
  return class SQLBackedDurableObject extends DurableObject {
    storage: DurableObjectStorage;
    db: DrizzleSqliteDODatabase<any>;

    // Make sure all migrations complete before accepting queries.
    // Otherwise you will need to run `this.migrate()` in any function
    // that accesses the Drizzle database `this.db`.
    constructor(ctx: DurableObjectState, env: Env) {
      super(ctx, env);
      this.storage = ctx.storage;
      this.db = drizzle(this.storage, { logger: true });
    }
  }
}