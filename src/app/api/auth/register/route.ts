import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { hashPassword, createToken } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/storage";

export async function POST(request: NextRequest) {
  try {
    const { email, password, language = "en" } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters" },
        { status: 400 }
      );
    }

    const store = await readStore();
    if (store.users.find((u) => u.email === email.toLowerCase())) {
      return NextResponse.json(
        { error: "Email already registered" },
        { status: 409 }
      );
    }

    const user = {
      id: uuidv4(),
      email: email.toLowerCase(),
      passwordHash: await hashPassword(password),
      language,
      createdAt: new Date().toISOString(),
    };

    store.users.push(user);
    await writeStore(store);

    const token = await createToken(user.id, user.email);

    return NextResponse.json({
      token,
      user: { id: user.id, email: user.email, language: user.language },
    });
  } catch {
    return NextResponse.json({ error: "Registration failed" }, { status: 500 });
  }
}
