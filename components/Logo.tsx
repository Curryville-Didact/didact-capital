import Image from "next/image";

type LogoProps = {
  tone?: "default" | "light";
};

export function Logo({ tone = "default" }: LogoProps) {
  const onDark = tone === "light";

  return (
    <Image
      src={onDark ? "/didact-capital-logo-on-dark.png" : "/didact-capital-logo.png"}
      alt={onDark ? "Didact Capital" : ""}
      width={480}
      height={583}
      className="h-16 w-auto sm:h-20"
    />
  );
}
