import { readFileSync } from "fs";
import path from "path";

export type LegalSection = "privacy" | "terms";

export type LegalBlock =
  | { type: "h1"; text: string }
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

const TERMS_HEADING = "# Didact Capital — Terms of Service";

export function readLegalSection(section: LegalSection): LegalBlock[] {
  const source = readFileSync(path.join(process.cwd(), "didact_capital_privacy_terms.md"), "utf8");
  const splitAt = source.indexOf(TERMS_HEADING);
  if (splitAt === -1) {
    throw new Error("Terms of Service heading is missing from didact_capital_privacy_terms.md");
  }
  const markdown = section === "privacy" ? source.slice(0, splitAt) : source.slice(splitAt);
  return parseLegalMarkdown(markdown);
}

function parseLegalMarkdown(source: string): LegalBlock[] {
  const blocks: LegalBlock[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];

  const flushParagraph = () => {
    if (!paragraph.length) return;
    blocks.push({ type: "p", text: paragraph.join(" ") });
    paragraph = [];
  };

  const flushList = () => {
    if (!list.length) return;
    blocks.push({ type: "ul", items: list });
    list = [];
  };

  for (const line of source.replace(/\r\n/g, "\n").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) {
      flushParagraph();
      flushList();
      continue;
    }
    if (trimmed.startsWith("# ")) {
      flushParagraph();
      flushList();
      blocks.push({ type: "h1", text: trimmed.slice(2) });
      continue;
    }
    if (trimmed.startsWith("## ")) {
      flushParagraph();
      flushList();
      blocks.push({ type: "h2", text: trimmed.slice(3) });
      continue;
    }
    if (trimmed.startsWith("- ")) {
      flushParagraph();
      list.push(trimmed.slice(2));
      continue;
    }
    flushList();
    paragraph.push(trimmed);
  }

  flushParagraph();
  flushList();
  return blocks;
}
