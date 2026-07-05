import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/storage";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const store = await readStore();
    const wish = store.wishes.find((w) => w.id === id);

    if (!wish) {
      return NextResponse.json({ error: "Wish not found" }, { status: 404 });
    }

    if (!wish.published) {
      const session = await getUserFromRequest(request);
      if (!session || session.userId !== wish.userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }

    return NextResponse.json(wish);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch wish" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getUserFromRequest(request);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const store = await readStore();
    const index = store.wishes.findIndex((w) => w.id === id);

    if (index === -1) {
      return NextResponse.json({ error: "Wish not found" }, { status: 404 });
    }

    if (store.wishes[index].userId !== session.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    store.wishes[index] = {
      ...store.wishes[index],
      ...body,
      id,
      userId: session.userId,
      updatedAt: new Date().toISOString(),
    };

    await writeStore(store);
    return NextResponse.json(store.wishes[index]);
  } catch {
    return NextResponse.json(
      { error: "Failed to update wish" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getUserFromRequest(request);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const store = await readStore();
    const index = store.wishes.findIndex((w) => w.id === id);

    if (index === -1) {
      return NextResponse.json({ error: "Wish not found" }, { status: 404 });
    }

    if (store.wishes[index].userId !== session.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    store.wishes.splice(index, 1);
    await writeStore(store);

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete wish" },
      { status: 500 }
    );
  }
}
