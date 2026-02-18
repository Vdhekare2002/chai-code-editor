"use server";

import { auth } from "@/auth";
import { db } from "@/lib/db";

// ✅ Get user by ID
export const getUserById = async (id: string) => {
  try {
    const user = await db.user.findUnique({
      where: { id },
      include: {
        accounts: true,
      },
    });

    return user;
  } catch (error) {
    console.log(error);
    return null;
  }
};

// ✅ Get account by userId
export const getAccountByUserId = async (userId: string) => {
  try {
    const account = await db.account.findFirst({
      where: {
        userId,
      },
    });

    return account;
  } catch (error) {
    console.log(error);
    return null;
  }
};

// ✅ Get current logged-in user
export const currentUser = async () => {
  const session = await auth();
  return session?.user;
};
