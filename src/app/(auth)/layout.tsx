import { ReactNode } from "react";
import Link from "next/link";
import { Target } from "lucide-react";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="p-4">
        <Link href="/" className="flex items-center gap-2 w-fit">
          <Target className="h-6 w-6 text-primary" />
          <span className="font-bold text-xl">Habit Tracker</span>
        </Link>
      </header>
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-card border rounded-xl shadow-sm p-6 sm:p-8">
            {children}
          </div>
        </div>
      </main>
      <footer className="p-4 text-center text-sm text-muted-foreground">
        Build better habits in 2026
      </footer>
    </div>
  );
}
