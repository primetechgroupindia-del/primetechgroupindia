/** null when the ISBN looks right, otherwise what is wrong with it. */
export function isbnProblem(value: string): string | null {
  const s = value.replace(/[^0-9Xx]/g, "");
  if (!s) return "ISBN is missing";
  if (s.length !== 13) return `ISBN has ${s.length} digits, it needs 13`;
  const sum = [...s.slice(0, 12)].reduce((n, d, i) => n + Number(d) * (i % 2 ? 3 : 1), 0);
  return (10 - (sum % 10)) % 10 === Number(s[12]) ? null : "ISBN check digit does not match, please compare it with the certificate";
}
