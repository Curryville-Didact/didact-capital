import { readdirSync, readFileSync } from "fs";
import path from "path";

export type BlogBlock =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  blocks: BlogBlock[];
};

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export function getBlogPosts(): BlogPost[] {
  let files: string[] = [];
  try {
    files = readdirSync(BLOG_DIR);
  } catch {
    return [];
  }

  return files
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
    .map((file) => readBlogFile(file))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return getBlogPosts().find((post) => post.slug === slug);
}

function readBlogFile(file: string): BlogPost {
  const source = readFileSync(path.join(BLOG_DIR, file), "utf8");
  const { frontmatter, body } = splitFrontmatter(source);
  const slug = file.replace(/\.mdx?$/, "");
  const title = requiredField(frontmatter, "title", slug);
  const date = requiredField(frontmatter, "date", slug);
  const excerpt = requiredField(frontmatter, "excerpt", slug);
  const tags = (frontmatter.tags ?? "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

  return { slug, title, date, excerpt, tags, blocks: parseMarkdown(body) };
}

function requiredField(frontmatter: Record<string, string>, key: string, slug: string) {
  const value = frontmatter[key]?.trim();
  if (!value) throw new Error(`Blog post ${slug} is missing frontmatter field "${key}".`);
  return value;
}

function splitFrontmatter(source: string) {
  const normalized = source.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { frontmatter: {} as Record<string, string>, body: normalized };
  }
  const end = normalized.indexOf("\n---\n", 4);
  if (end === -1) {
    return { frontmatter: {} as Record<string, string>, body: normalized };
  }
  const raw = normalized.slice(4, end);
  const frontmatter: Record<string, string> = {};
  for (const line of raw.split("\n")) {
    const separator = line.indexOf(":");
    if (separator === -1) continue;
    const key = line.slice(0, separator).trim();
    const value = line.slice(separator + 1).trim().replace(/^["']|["']$/g, "");
    if (key) frontmatter[key] = value;
  }
  return { frontmatter, body: normalized.slice(end + 5) };
}

function parseMarkdown(source: string): BlogBlock[] {
  const blocks: BlogBlock[] = [];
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

  for (const line of source.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) {
      flushParagraph();
      flushList();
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

export function formatBlogDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}
