import { getDrizzleConfig } from '../drizzle.config.base';

export default getDrizzleConfig(
  "./src/durable/Users/schema/index.ts",
  "./src/durable/Users/migrations"
);