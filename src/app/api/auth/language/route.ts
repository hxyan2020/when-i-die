import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/storage";

export async function PUT(request: NextRequest) {
  try {
    const session = await getUserFromRequest(request);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { language } = await request.json();
    if (!language) {
      return NextResponse.json(
        { error: "Language is required" },
        { status: 400 }
      );
    }

    const store = await readStore();
    const userIndex = store.users.findIndex((u) => u.id === session.userId);
    if (userIndex === -1) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    store.users[userIndex].language = language;
    await writeStore(store);

    return NextResponse.json({ success: true, language });
  } catch {
    return NextResponse.json(
      { error: "Failed to update language" },
      { status: 500 }
    );
  }
}
