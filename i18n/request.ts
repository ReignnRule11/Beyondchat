import { getRequestConfig } from "next-intl/server";
import { defaultLocale } from "@/lib/i18n/config";
import messages from "@/messages/en.json";

export default getRequestConfig(async () => ({
  locale: defaultLocale,
  messages,
}));
