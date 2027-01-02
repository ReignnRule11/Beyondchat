import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import SignInForm from "./sign-in-form";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Auth");

  return {
    title: t("title"),
    robots: { index: false, follow: false },
  };
}

export default function SignInPage() {
  return <SignInForm />;
}
