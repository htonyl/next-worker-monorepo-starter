import { DurableObject } from "cloudflare:workers";
import { drizzle, DrizzleSqliteDODatabase } from "drizzle-orm/durable-sqlite";
import { migrate } from "drizzle-orm/durable-sqlite/migrator";
import { CloudflareBindings } from "../../../worker-configuration";

export const sqlBackedDurableObject = (migrations: any) => {
  return class SQLBackedDurableObject extends DurableObject {
    storage: DurableObjectStorage;
    db: DrizzleSqliteDODatabase<any>;

    // Make sure all migrations complete before accepting queries.
    // Otherwise you will need to run `this.migrate()` in any function
    // that accesses the Drizzle database `this.db`.
    constructor(ctx: any, env: CloudflareBindings) {
      super(ctx, env);
      this.storage = ctx.storage;
      this.db = drizzle(this.storage, { logger: true });
      ctx.blockConcurrencyWhile(async () => {
        await migrate(this.db, migrations);
      });
    }
  }
}
