import Link from "next/link";
import { stackServerApp } from "@/stack";

export default async function Home() {
  const user = await stackServerApp.getUser();

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-4xl w-full">
        <div className="glass-card rounded-[48px] p-12 text-center">
          <div className="inline-flex items-center gap-3 rounded-full border-2 border-white/40 bg-white/60 px-6 py-2 text-sm font-bold uppercase tracking-wide text-indigo-700 shadow mb-8">
            AI-Powered Trade Education
          </div>

          <h1 className="text-6xl font-bold tracking-tight text-foreground mb-6">
            SkillForge
          </h1>

          <p className="text-xl text-muted max-w-2xl mx-auto mb-12">
            Transform electrical apprenticeship training with AI tutoring, real-time insights,
            and multilingual support. Built for modern trade schools.
          </p>

          {user ? (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/dashboard" className="btn-primary text-lg px-8 py-4">
                Go to Dashboard →
              </Link>
              <a href="/api/auth/signout" className="btn-secondary text-lg px-8 py-4">
                Sign Out
              </a>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/handler/sign-in" className="btn-primary text-lg px-8 py-4">
                Sign In
              </a>
              <a href="/handler/sign-up" className="btn-secondary text-lg px-8 py-4">
                Create Account
              </a>
            </div>
          )}

          <div className="mt-16 grid grid-cols-3 gap-6">
            <div className="glass-card rounded-3xl p-6">
              <div className="text-4xl font-bold text-indigo-600 mb-2">680K+</div>
              <div className="text-sm text-muted">Apprentices Supported</div>
            </div>
            <div className="glass-card rounded-3xl p-6">
              <div className="text-4xl font-bold text-indigo-600 mb-2">31%</div>
              <div className="text-sm text-muted">Dropout Reduction</div>
            </div>
            <div className="glass-card rounded-3xl p-6">
              <div className="text-4xl font-bold text-indigo-600 mb-2">3</div>
              <div className="text-sm text-muted">Languages Available</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
