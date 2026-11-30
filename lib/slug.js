// "Pakistan Linguistic Memory Archive" -> "pakistan-linguistic-memory-archive".
// Used for in-page anchors on the Projects and Research pages.
export function slugify(text = "") {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
