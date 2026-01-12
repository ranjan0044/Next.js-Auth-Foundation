import { getSession } from "./session";

export async function requireAuth() {
  const session = await getSession();

  if (!session) {
    throw new Error("UNAUTHORIZED");
  }

  return session; // { userId, shopId }
}
