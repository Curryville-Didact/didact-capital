const SOURCE_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MAX_SOURCE_LENGTH = 64;

export function sanitizeSource(value: unknown) {
  if (typeof value !== "string") return "organic";
  const source = value.trim().toLowerCase();
  if (!source || source.length > MAX_SOURCE_LENGTH || !SOURCE_PATTERN.test(source)) {
    return "organic";
  }
  return source;
}
