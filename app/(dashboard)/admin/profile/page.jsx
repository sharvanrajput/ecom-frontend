"use client";

import { AdminContext } from "@/context/AdminAuthContext";
import { ADMIN_API_URL, getAdminAuthHeaders } from "@/lib/admin-api";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";

export default function AdminProfilePage() {
  const { adminToken } = useContext(AdminContext);
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!adminToken) return;

    const controller = new AbortController();
    const fetchProfile = async () => {
      try {
        const response = await fetch(`${ADMIN_API_URL}/api/user/admin/me`, {
          headers: getAdminAuthHeaders(adminToken),
          signal: controller.signal,
        });
        const result = await response.json();
        if (!response.ok || !result.success || !result.user) {
          throw new Error(result.message || "Could not load the admin profile.");
        }
        setUser(result.user);
      } catch (fetchError) {
        if (!controller.signal.aborted) {
          setError(fetchError.message || "Could not load the admin profile.");
        }
      }
    };

    fetchProfile();
    return () => controller.abort();
  }, [adminToken]);

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
        Admin account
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
            href="/admin/list-items"
            className="mt-6 inline-flex rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-orange-600"
          >
            Open admin panel
          </Link>
        </div>
      ) : (
        <p
          role={error ? "alert" : "status"}
          className={`mt-6 text-sm ${error ? "text-red-700" : "text-slate-500"}`}
        >
          {error || "Loading your admin profile..."}
        </p>
      )}
    </section>
  );
}
