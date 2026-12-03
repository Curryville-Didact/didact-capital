import type { BlogBlock } from "@/lib/blog";

export function BlogPostBody({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === "h2") {
          return (
            <h2 key={index} className="mt-8 font-serif text-xl font-semibold text-navy-900 sm:text-2xl">
              {block.text}
            </h2>
          );
        }
        if (block.type === "ul") {
          return (
            <ul key={index} className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-ink">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={index} className="mt-4 text-base leading-relaxed text-ink">
            {block.text}
          </p>
        );
      })}
    </>
  );
}
