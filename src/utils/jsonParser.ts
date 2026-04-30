// utils/jsonParser.ts
export function detectType(data: any) {
  if (Array.isArray(data)) return "table";
  if (typeof data === "object") return "form";
  return "unknown";
}