import type { Metadata } from "next";
import SignInForm from "./sign-in-form";

export const metadata: Metadata = {
  title: "Authentication POC",
  robots: { index: false, follow: false },
};

export default function SignInPage() {
  return <SignInForm />;
}
