/** t > 0 lightens towards white, t < 0 darkens towards black. */
export function mix(hex: string, t: number) {
  const n = parseInt(hex.slice(1), 16);
  const ch = [n >> 16, (n >> 8) & 255, n & 255].map((v) =>
    Math.round(t >= 0 ? v + (255 - v) * t : v * (1 + t)),
  );
  return `rgb(${ch.join(",")})`;
}
