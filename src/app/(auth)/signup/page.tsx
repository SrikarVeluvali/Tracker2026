import { SignupForm } from "@/components/auth/signup-form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up | Habit Tracker 2026",
  description: "Create a new account",
};

export default function SignupPage() {
  return <SignupForm />;
}
