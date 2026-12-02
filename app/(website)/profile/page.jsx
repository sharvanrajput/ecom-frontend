"use client";

import { ShopContext } from "@/context/ShopContext";
import { ADMIN_API_URL } from "@/lib/admin-api";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useContext, useEffect, useState } from "react";

export default function ProfilePage() {
  const { token, tokenHydrated, handleUnauthorized } = useContext(ShopContext);
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!tokenHydrated) return;
    if (!token) {
      router.replace("/login");
      return;
    }

    const controller = new AbortController();
    const fetchProfile = async () => {
      try {
        const response = await fetch(`${ADMIN_API_URL}/api/user/me`, {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        });
        if (response.status === 401) {
          handleUnauthorized();
          return;
        }
        const result = await response.json();
        if (!response.ok || !result.success || !result.user) {
          throw new Error(result.message || "Could not load your profile.");
        }
        setUser(result.user);
      } catch (fetchError) {
        if (!controller.signal.aborted) {
          setError(fetchError.message || "Could not load your profile.");
        }
      }
    };

    fetchProfile();
    return () => controller.abort();
  }, [handleUnauthorized, router, token, tokenHydrated]);

  return (
    <section className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
        Your account
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
        Profile
      </h1>
      {user ? (
        <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-6">
          <dl className="space-y-5">
            <div>
              <dt className="text-sm text-slate-500">Name</dt>
              <dd className="mt-1 font-medium text-slate-950">{user.name}</dd>
            </div>
            <div>
              <dt className="text-sm text-slate-500">Email</dt>
              <dd className="mt-1 font-medium text-slate-950">{user.email}</dd>
            </div>
          </dl>
          <Link
            href="/orders"
            className="mt-6 inline-flex rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-orange-600"
          >
            View orders
          </Link>
        </div>
      ) : (
        <p
          role={error ? "alert" : "status"}
          className={`mt-6 text-sm ${error ? "text-red-700" : "text-slate-500"}`}
        >
          {error || "Loading your profile..."}
        </p>
      )}
    </section>
  );
}
