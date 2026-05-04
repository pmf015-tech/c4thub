export function formatHKD(cents: number): string {
  const value = cents / 100;
  return `HK$${value.toLocaleString("en-HK", {
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function generateOrderId(): string {
  return `C4T-${Date.now().toString(36).toUpperCase()}`;
}
