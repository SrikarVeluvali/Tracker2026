import { LoginForm } from "@/components/auth/login-form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login | Habit Tracker 2026",
  description: "Sign in to your account",
};

export default function LoginPage() {
  return <LoginForm />;
}
