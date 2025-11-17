import { defineConfig } from 'drizzle-kit';

export const getDrizzleConfig = (schemaPath: string, outPath: string) => {
  return defineConfig({
    dialect: 'sqlite',
    driver: 'durable-sqlite',
    schema: schemaPath,
    out: outPath,
  });
};