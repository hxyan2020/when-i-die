import { NextResponse } from "next/server";
import { readStore } from "@/lib/storage";

export async function GET() {
  try {
    const store = await readStore();
    const published = store.wishes
      .filter((w) => w.published)
      .map((w) => ({
        id: w.id,
        citizenship: w.citizenship,
        countryOfDeath: w.countryOfDeath,
        giveUpCircumstances: w.giveUpCircumstances,
        afterDeathTreatment: w.afterDeathTreatment,
        belongingsDestination: w.belongingsDestination,
        moneyDestination: w.moneyDestination,
        legacyItems: w.legacyItems,
        publicProfile: w.publicProfile,
        createdAt: w.createdAt,
        updatedAt: w.updatedAt,
      }));

    return NextResponse.json(published);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch registry" },
      { status: 500 }
    );
  }
}
