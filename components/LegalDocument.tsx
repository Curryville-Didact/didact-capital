import { readLegalSection, type LegalSection } from "@/lib/legal-document";

export function LegalDocument({ section }: { section: LegalSection }) {
  const blocks = readLegalSection(section);

  return (
    <article className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
      {blocks.map((block, index) => {
        if (block.type === "h1") {
          return (
            <h1 key={index} className="font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
              {block.text}
            </h1>
          );
        }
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
          <p key={index} className="mt-3 text-base leading-relaxed text-ink">
            {block.text}
          </p>
        );
      })}
    </article>
  );
}
