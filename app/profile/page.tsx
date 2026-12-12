"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

interface UserProfile {
  email: string;
  role: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      if (!data.session) {
        router.replace("/login");
        return;
      }

      const user = data.session.user;
      const rawRole =
        typeof user.user_metadata?.role === "string"
          ? user.user_metadata.role
          : "farmer";

      setProfile({
        email: user.email ?? "Unknown",
        role: rawRole.charAt(0).toUpperCase() + rawRole.slice(1),
      });
    });

    return () => {
      mounted = false;
    };
  }, [router]);

  async function handleLogout() {
    setIsLoggingOut(true);
    await supabase.auth.signOut();
    router.replace("/login");
  }

  if (!profile) {
    return (
      <p className="rounded-2xl border border-border bg-cream px-4 py-6 text-center text-sm font-medium text-bistre/80">
        Loading profile...
      </p>
    );
  }

  return (
    <div className="flex flex-col">
      <div>
        <h1 className="text-xl font-bold text-moss">Profile</h1>
        <p className="text-xs font-semibold text-bistre/85">
          Your Mandi Mitra account
        </p>
      </div>

      <div className="mt-4 space-y-3 rounded-2xl border border-border bg-cream p-4">
        <div>
          <p className="text-xs font-semibold text-bistre/75">Email</p>
          <p className="text-sm font-bold text-bistre">{profile.email}</p>
        </div>

        <div className="border-t border-border/60 pt-3">
          <p className="text-xs font-semibold text-bistre/75">Role</p>
          <p className="text-sm font-bold text-moss">{profile.role}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={handleLogout}
        disabled={isLoggingOut}
        className="mt-4 w-full rounded-full bg-danger py-3.5 text-center text-sm font-bold text-white transition-opacity hover:opacity-95 disabled:opacity-60"
      >
        {isLoggingOut ? "Logging out..." : "Log out"}
      </button>
    </div>
  );
}
