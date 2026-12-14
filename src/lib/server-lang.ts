import { cookies } from "next/headers";
import { LOCALE_COOKIE, type Locale } from "./site";

/** Read the language cookie on the server (default: Arabic). */
export async function getServerLang(): Promise<Locale> {
  const store = await cookies();
  return store.get(LOCALE_COOKIE)?.value === "en" ? "en" : "ar";
}
