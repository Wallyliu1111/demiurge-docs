const sourceRepository = "Wallyliu1111/demiurge-docs";

// Every page, English or translated, is edited in this repository under docs/<rel>.
export function editSourceUrlForPage(page) {
  if (page?.hidden) return "";
  const rel = String(page?.rel || "").replaceAll("\\", "/").replace(/^\/+/, "");
  if (!rel || rel.startsWith(".") || rel.includes("..") || rel.includes("\0")) return "";
  return `https://github.com/${sourceRepository}/blob/main/docs/${rel.split("/").map(encodeURIComponent).join("/")}`;
}
