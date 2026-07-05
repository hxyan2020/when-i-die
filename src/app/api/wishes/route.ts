import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { getUserFromRequest } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/storage";
import type { DeathWish } from "@/lib/types";

export async function GET(request: NextRequest) {
  try {
    const session = await getUserFromRequest(request);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const store = await readStore();
    const wishes = store.wishes.filter((w) => w.userId === session.userId);
    return NextResponse.json(wishes);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch wishes" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getUserFromRequest(request);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const now = new Date().toISOString();

    const wish: DeathWish = {
      id: uuidv4(),
      userId: session.userId,
      citizenship: body.citizenship,
      countryOfDeath: body.countryOfDeath,
      giveUpCircumstances: body.giveUpCircumstances || [],
      afterDeathTreatment: body.afterDeathTreatment || [],
      belongingsDestination: body.belongingsDestination || [],
      moneyDestination: body.moneyDestination || [],
      legacyItems: body.legacyItems || [],
      published: false,
      createdAt: now,
      updatedAt: now,
    };

    const store = await readStore();
    store.wishes.push(wish);
    await writeStore(store);

    return NextResponse.json(wish, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create wish" },
      { status: 500 }
    );
  }
}
