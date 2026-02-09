import { cookies } from "next/headers";
import { createT, type Messages } from "./i18n-shared";
import en from "@/app/en.json";
import ua from "@/app/ua.json";

export type Locale = "en" | "ua";

const LOCALE_COOKIE = "NEXT_LOCALE";

function getLocaleFromCookie(value?: string | null): Locale {
  return value?.toLowerCase() === "ua" ? "ua" : "en";
}

export async function getI18n() {
  const cookieStore = await cookies();
  const locale = getLocaleFromCookie(cookieStore.get(LOCALE_COOKIE)?.value);
  const messages: Messages = locale === "ua" ? ua : en;
  return { locale, messages, t: createT(messages) };
}
