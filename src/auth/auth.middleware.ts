import { getSession } from "./session";

export function requireAuth() {
  const session = getSession();
  if (!session) {
    throw new Error("Unauthorized");
  }
  return session;
}
