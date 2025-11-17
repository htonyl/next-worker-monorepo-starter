import { ApiContext } from "../api";

export const getUsers = async (c: ApiContext) => {
  const usersDO = c.env.Users.getByName("123");
  const users = await usersDO.select();
  return c.json(users);
};
