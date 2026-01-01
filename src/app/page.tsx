import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Target,
  CheckCircle2,
  TrendingUp,
  Calendar,
  Flame,
  ArrowRight,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Target className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl">Habit Tracker</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-20 px-4">
          <div className="container mx-auto text-center max-w-3xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
              Build Better Habits in{" "}
              <span className="text-primary">2026</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Track your daily habits, build streaks, and visualize your
              progress with beautiful analytics. Start your journey to a better
              you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup">
                <Button size="lg" className="w-full sm:w-auto">
                  Start Tracking Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  I have an account
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20 px-4 bg-muted/50">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              Everything you need to succeed
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-card p-6 rounded-xl border">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Daily Check-offs</h3>
                <p className="text-muted-foreground">
                  Simple one-tap check-off for your daily habits. Add notes and
                  track your mood.
                </p>
              </div>

              <div className="bg-card p-6 rounded-xl border">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Flame className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Streak Tracking</h3>
                <p className="text-muted-foreground">
                  Build momentum with streak tracking. See your current and best
                  streaks at a glance.
                </p>
              </div>

              <div className="bg-card p-6 rounded-xl border">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Full Analytics</h3>
                <p className="text-muted-foreground">
                  Beautiful charts and heatmaps. Track completion rates and
                  identify patterns.
                </p>
              </div>

              <div className="bg-card p-6 rounded-xl border">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Calendar View</h3>
                <p className="text-muted-foreground">
                  See your habit history in a calendar view. Never lose track of
                  your progress.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 px-4">
          <div className="container mx-auto text-center max-w-2xl">
            <h2 className="text-3xl font-bold mb-4">
              Start your 2026 journey today
            </h2>
            <p className="text-muted-foreground mb-8">
              Join thousands of people building better habits every day. Free to
              use, no credit card required.
            </p>
            <Link href="/signup">
              <Button size="lg">
                Create Free Account
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t py-8 px-4">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p>2026 Habit Tracker. Built with Next.js and MongoDB.</p>
        </div>
      </footer>
    </div>
  );
}
