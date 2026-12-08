"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { intlConfig, type Locale, updateLocale } from "@/i18n/generated";

// Set from a Server Action, the cookie re-renders the page in the same round
// trip, and every route the client cached in the old language is dropped.
// Portuguese lives at /pt (src/proxy.ts): choosing it from a bare address goes
// there, and leaving it returns to the same page without /pt.
export async function changeLocale(locale: Locale) {
  if (!intlConfig.locales.includes(locale)) return;
  await updateLocale(locale);
  const from = (await headers()).get("referer");
  const path = from ? new URL(from).pathname : "";
  const onPt = path === "/pt" || path.startsWith("/pt/");
  if (locale === "pt" && path && !onPt) {
    redirect(`/pt${path === "/" ? "" : path}`);
  }
  if (locale !== "pt" && onPt) {
    redirect(path.slice(3) || "/");
  }
}
