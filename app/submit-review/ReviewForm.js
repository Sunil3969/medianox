"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { submitReview } from "./actions";

export default function ReviewForm({ userEmail }) {
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [linkSent, setLinkSent] = useState(false);
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  async function handleSendLink(e) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback?next=/submit-review`,
      },
    });

    setLoading(false);
    if (error) {
      setStatus({ error: error.message });
    } else {
      setLinkSent(true);
    }
  }

  async function handleReviewSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const formData = new FormData(e.target);
    formData.set("rating", String(rating));

    const result = await submitReview(formData);
    setLoading(false);
    setStatus(result);
  }

  // Not signed in yet — collect email and send a magic link.
  if (!userEmail) {
    if (linkSent) {
      return (
        <p className="text-white/80">
          Check <span className="font-semibold">{email}</span> for a sign-in link, then open it
          on this device to continue.
        </p>
      );
    }

    return (
      <form onSubmit={handleSendLink} className="space-y-4">
        <input
          type="email"
          required
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-[#7c5cff]"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-gradient-to-r from-[#3b82f6] to-[#d946ef] px-4 py-3 font-semibold disabled:opacity-50"
        >
          {loading ? "Sending link…" : "Send magic link"}
        </button>
        {status?.error && <p className="text-red-400 text-sm">{status.error}</p>}
      </form>
    );
  }

  // Signed in and already submitted.
  if (status?.success) {
    return (
      <p className="text-white/80">
        Thanks! Your review is in for approval — it&apos;ll show up on the Reviews page once
        we&apos;ve verified it.
      </p>
    );
  }

  // Signed in — show the review form.
  return (
    <form onSubmit={handleReviewSubmit} className="space-y-4">
      <p className="text-sm text-white/50">
        Signed in as <span className="text-white/80">{userEmail}</span>
      </p>

      <input
        name="server_name"
        required
        placeholder="Your server name"
        className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-[#7c5cff]"
      />

      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            type="button"
            key={n}
            onClick={() => setRating(n)}
            className={`text-2xl leading-none ${n <= rating ? "text-yellow-400" : "text-white/20"}`}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
          >
            ★
          </button>
        ))}
      </div>

      <textarea
        name="review_text"
        required
        rows={5}
        placeholder="Tell us about your experience…"
        className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-[#7c5cff]"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-gradient-to-r from-[#3b82f6] to-[#d946ef] px-4 py-3 font-semibold disabled:opacity-50"
      >
        {loading ? "Submitting…" : "Submit review"}
      </button>

      {status?.error && <p className="text-red-400 text-sm">{status.error}</p>}
    </form>
  );
}
