export function capitalise(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}
export function truncate(str, length = 10) {
  return str.length > length ? str.slice(0, length) + "..." : str;
}

export function slugify(str) {
  return str.toLowerCase().replace(/\s+/g, "-");
}
export function countWords(str) {
  return str.trim().split(/\s+/).length;
}