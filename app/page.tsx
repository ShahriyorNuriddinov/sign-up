"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";

export default function Home() {
  const { data: session, status } = useSession();

  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-white to-gray-50 dark:from-black dark:to-slate-900 font-sans">
      <main className="flex w-full max-w-2xl flex-col items-center justify-center gap-8 rounded-lg bg-white p-8 shadow-xl dark:bg-slate-800 sm:p-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
            Welcome
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            {status === "loading"
              ? "Loading..."
              : session
                ? `Hi, ${session.user?.name}! 👋`
                : "Sign in with GitHub or Google"}
          </p>
        </div>

        {status === "loading" ? (
          <div className="text-slate-600 dark:text-slate-400">
            Loading session...
          </div>
        ) : session ? (
          <div className="w-full space-y-4 text-center">
            <div className="rounded-lg bg-linear-to-r from-indigo-100 to-purple-100 p-6 dark:from-indigo-900 dark:to-purple-900">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Logged in as
              </p>
              <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">
                {session.user?.email}
              </p>
            </div>

            <Link
              href="/dashboard"
              className="inline-block w-full rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition-all hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
            >
              Go to Dashboard
            </Link>
          </div>
        ) : (
          <Link
            href="/login"
            className="inline-block w-full rounded-lg bg-indigo-600 px-6 py-3 text-center font-semibold text-white transition-all hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 sm:w-auto"
          >
            Sign In
          </Link>
        )}

        <div className="mt-8 border-t border-slate-200 pt-8 dark:border-slate-700">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
            Features:
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li>✓ GitHub OAuth</li>
            <li>✓ Google OAuth</li>
            <li>✓ User Profile Display</li>
            <li>✓ Secure Sessions</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
