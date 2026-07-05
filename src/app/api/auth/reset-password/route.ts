import { NextRequest, NextResponse } from "next/server";
import { hashPassword, getUserFromRequest } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/storage";

export async function POST(request: NextRequest) {
  try {
    const { email, newPassword } = await request.json();

    if (!email || !newPassword) {
      return NextResponse.json(
        { error: "Email and new password are required" },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters" },
        { status: 400 }
      );
    }

    const store = await readStore();
    const userIndex = store.users.findIndex(
      (u) => u.email === email.toLowerCase()
    );

    if (userIndex === -1) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    store.users[userIndex].passwordHash = await hashPassword(newPassword);
    await writeStore(store);

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Password reset failed" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getUserFromRequest(request);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { newPassword } = await request.json();
    if (!newPassword || newPassword.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters" },
        { status: 400 }
      );
    }

    const store = await readStore();
    const userIndex = store.users.findIndex((u) => u.id === session.userId);
    if (userIndex === -1) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    store.users[userIndex].passwordHash = await hashPassword(newPassword);
    await writeStore(store);

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Password change failed" },
      { status: 500 }
    );
  }
}
