// Cookie wins. Otherwise the highest-q Accept-Language tag we support
// decides (pt-BR counts as pt), same order as better-intl.
export function wantsPortuguese(
  cookie: string | undefined,
  acceptLanguage: string | null,
): boolean {
  if (cookie === "en" || cookie === "pt") return cookie === "pt";
  let best = "";
  let bestQ = -1;
  for (const part of acceptLanguage?.split(",") ?? []) {
    const [raw, ...params] = part.trim().split(";");
    const primary = raw?.trim().toLowerCase().split("-")[0];
    if (primary !== "en" && primary !== "pt") continue;
    const q = params
      .map((param) => /^q=([\d.]+)$/.exec(param.trim()))
      .find((match) => match !== null);
    const weight = q ? Number(q[1]) : 1;
    if (weight > bestQ) {
      bestQ = weight;
      best = primary;
    }
  }
  return best === "pt";
}
