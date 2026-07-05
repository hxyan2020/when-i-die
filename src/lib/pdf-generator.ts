"use client";

import { jsPDF } from "jspdf";
import type { DeathWish } from "@/lib/types";
import { getCountryName } from "@/lib/countries";

function resolveLabel(
  dict: Record<string, unknown>,
  key: string
): string {
  const keys = key.split(".");
  let value: unknown = dict;
  for (const k of keys) {
    if (value && typeof value === "object" && k in (value as object)) {
      value = (value as Record<string, unknown>)[k];
    } else {
      return key;
    }
  }
  return typeof value === "string" ? value : key;
}

function formatOptions(
  options: { id: string; customText?: string }[],
  dict: Record<string, unknown>,
  prefix: string
): string {
  return options
    .map((opt) => {
      if (opt.id === "other" && opt.customText) return opt.customText;
      const labelKey = `${prefix}.${opt.id.replace(/_([a-z])/g, (_, c) => c.toUpperCase()).replace(/_/g, "")}`;
      const altKey = `${prefix}.${opt.id}`;
      return resolveLabel(dict, `options.${altKey}`) !== `options.${altKey}`
        ? resolveLabel(dict, `options.${altKey}`)
        : opt.id;
    })
    .join("; ");
}

export function generateWishPDF(
  wish: DeathWish,
  dict: Record<string, unknown>
): void {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 20;

  const addTitle = (text: string) => {
    if (y > 260) {
      doc.addPage();
      y = 20;
    }
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text(text, 20, y);
    y += 8;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
  };

  const addText = (text: string) => {
    const lines = doc.splitTextToSize(text, pageWidth - 40);
    if (y + lines.length * 5 > 280) {
      doc.addPage();
      y = 20;
    }
    doc.text(lines, 20, y);
    y += lines.length * 5 + 4;
  };

  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.text(resolveLabel(dict, "pdf.title"), pageWidth / 2, y, { align: "center" });
  y += 12;

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(
    resolveLabel(dict, "pdf.date").replace("{date}", new Date().toLocaleDateString()),
    pageWidth / 2,
    y,
    { align: "center" }
  );
  y += 15;

  addTitle(`${resolveLabel(dict, "wish.citizenship")}: ${getCountryName(wish.citizenship)}`);
  addTitle(`${resolveLabel(dict, "wish.countryOfDeath")}: ${getCountryName(wish.countryOfDeath)}`);
  y += 4;

  addTitle(resolveLabel(dict, "create.sections.giveUp.title"));
  addText(formatOptions(wish.giveUpCircumstances, dict, "giveUp") || "—");

  addTitle(resolveLabel(dict, "create.sections.afterDeath.title"));
  addText(formatOptions(wish.afterDeathTreatment, dict, "afterDeath") || "—");

  addTitle(resolveLabel(dict, "create.sections.belongings.title"));
  addText(formatOptions(wish.belongingsDestination, dict, "belongings") || "—");

  addTitle(resolveLabel(dict, "create.sections.money.title"));
  addText(formatOptions(wish.moneyDestination, dict, "money") || "—");

  addTitle(resolveLabel(dict, "create.sections.legacy.title"));
  addText(formatOptions(wish.legacyItems, dict, "legacy") || "—");

  y += 10;
  doc.setFontSize(8);
  doc.setTextColor(128);
  doc.text(resolveLabel(dict, "pdf.generatedBy"), pageWidth / 2, y, { align: "center" });

  doc.save(`death-wish-${wish.id.slice(0, 8)}.pdf`);
}

export function generateBlankPDF(dict: Record<string, unknown>): void {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 20;

  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.text(resolveLabel(dict, "pdf.blankTitle"), pageWidth / 2, y, { align: "center" });
  y += 15;

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  const instructions = resolveLabel(dict, "pdf.instructions");
  const instrLines = doc.splitTextToSize(instructions, pageWidth - 40);
  doc.text(instrLines, 20, y);
  y += instrLines.length * 5 + 15;

  const sections = [
    "create.sections.giveUp",
    "create.sections.afterDeath",
    "create.sections.belongings",
    "create.sections.money",
    "create.sections.legacy",
  ];

  for (const section of sections) {
    if (y > 240) {
      doc.addPage();
      y = 20;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text(resolveLabel(dict, `${section}.title`), 20, y);
    y += 8;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(resolveLabel(dict, `${section}.desc`), 20, y);
    y += 10;

    doc.setDrawColor(200);
    for (let i = 0; i < 4; i++) {
      doc.line(20, y, pageWidth - 20, y);
      y += 10;
    }
    y += 10;
  }

  doc.setFontSize(8);
  doc.setTextColor(128);
  doc.text(resolveLabel(dict, "pdf.generatedBy"), pageWidth / 2, 280, { align: "center" });

  doc.save("blank-death-wish-form.pdf");
}
