import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/auth/password";
import { createSession } from "@/auth/session";

export async function POST(req: Request) {
  const body = await req.json();
  const { shopName, email, password } = body;

  if (!shopName || !email || !password) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 }
    );
  }

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    return NextResponse.json(
      { error: "Email already registered" },
      { status: 409 }
    );
  }

  const hashedPassword = await hashPassword(password);

  const shop = await prisma.shop.create({
    data: {
      name: shopName,
      users: {
        create: {
          email,
          password: hashedPassword,
          role: "OWNER",
        },
      },
    },
    include: { users: true },
  });

  const user = shop.users[0];

  await createSession({
    userId: user.id,
    shopId: shop.id,
  });

  return NextResponse.json({
    success: true,
    shopId: shop.id,
    userId: user.id,
  });
}
