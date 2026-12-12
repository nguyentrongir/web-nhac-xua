export function formatPlays(n: number): string {
  return new Intl.NumberFormat("vi-VN").format(n);
}

export function formatTime(total: number): string {
  const safe = Math.max(0, Math.floor(total));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}
