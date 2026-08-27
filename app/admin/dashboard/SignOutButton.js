"use client";

import { useRouter } from "next/navigation";
import { signOutAdmin } from "./actions";

export default function SignOutButton() {
  const router = useRouter();

  async function handleSignOut() {
    await signOutAdmin();
    router.push("/admin");
    router.refresh();
  }

  return (
    <button
      onClick={handleSignOut}
      className="text-sm border border-white/15 rounded-lg px-4 py-2 hover:border-white/30"
    >
      Sign out
    </button>
  );
}
