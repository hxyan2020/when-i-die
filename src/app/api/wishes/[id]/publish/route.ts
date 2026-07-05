import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/storage";

export async function POST(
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

    store.wishes[index].published = true;
    store.wishes[index].publicProfile = {
      name: body.name,
      selfie: body.selfie,
      countryOfResidence: body.countryOfResidence,
      age: body.age ? Number(body.age) : undefined,
    };
    store.wishes[index].updatedAt = new Date().toISOString();

    await writeStore(store);
    return NextResponse.json(store.wishes[index]);
  } catch {
    return NextResponse.json(
      { error: "Failed to publish wish" },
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

    store.wishes[index].published = false;
    store.wishes[index].updatedAt = new Date().toISOString();

    await writeStore(store);
    return NextResponse.json(store.wishes[index]);
  } catch {
    return NextResponse.json(
      { error: "Failed to unpublish wish" },
      { status: 500 }
    );
  }
}
