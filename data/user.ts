import { db } from "@/lib/db";

export async function getUserById(id: string) {
  try {
    return await db.user.findUnique({
      where: { id },
    });
  } catch {
    return null;
  }
}
