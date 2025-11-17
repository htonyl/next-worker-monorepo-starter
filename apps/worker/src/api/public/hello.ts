import { ApiContext } from "../api";

export const helloHandler = async (c: ApiContext) => {
  const users = c.env.Users.getByName("123");
  const message = await users.hello("World");
  return c.text(message);
};

