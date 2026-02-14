"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Image from "next/image";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-black">
        <div className="text-lg text-slate-600 dark:text-slate-400">
          Loading...
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800 p-4">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-lg dark:bg-slate-800">
        <h1 className="mb-8 text-center text-3xl font-bold text-slate-900 dark:text-white">
          User Profile
        </h1>

        <div className="space-y-6">
          {/* Profile Image */}
          {session.user?.image && (
            <div className="flex justify-center">
              <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-indigo-500">
                <Image
                  src={session.user.image}
                  alt={session.user.name || "User"}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          )}

          {/* User Information */}
          <div className="space-y-4 rounded-lg bg-slate-50 p-4 dark:bg-slate-700">
            <div className="border-b border-slate-200 pb-3 dark:border-slate-600">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Full Name
              </p>
              <p className="text-lg font-semibold text-slate-900 dark:text-white">
                {session.user?.name || "N/A"}
              </p>
            </div>

            <div className="border-b border-slate-200 pb-3 dark:border-slate-600">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Email
              </p>
              <p className="text-lg font-semibold text-slate-900 dark:text-white break-all">
                {session.user?.email || "N/A"}
              </p>
            </div>

            {(session.user as any)?.provider && (
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Login Provider
                </p>
                <p className="text-lg font-semibold text-slate-900 dark:text-white capitalize">
                  {(session.user as any).provider}
                </p>
              </div>
            )}
          </div>

          {/* Logout Button */}
          <button
            onClick={() => signOut({ redirectTo: "/login" })}
            className="w-full rounded-lg bg-red-500 px-4 py-3 font-semibold text-white transition-all hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700"
          >
            Sign Out
          </button>

          {/* Back to Home */}
          <button
            onClick={() => router.push("/")}
            className="w-full rounded-lg border-2 border-indigo-500 px-4 py-3 font-semibold text-indigo-600 transition-all hover:bg-indigo-50 dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-slate-700"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
