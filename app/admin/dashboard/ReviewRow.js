"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { setReviewStatus } from "./actions";

export default function ReviewRow({ review }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function updateStatus(status) {
    startTransition(async () => {
      await setReviewStatus(review.id, status);
      router.refresh();
    });
  }

  return (
    <div className="rounded-lg border border-white/10 bg-white/5 p-5">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold">{review.server_name}</h3>
        <span className="text-yellow-400">
          {"★".repeat(review.rating)}
          {"☆".repeat(5 - review.rating)}
        </span>
      </div>

      <p className="text-white/50 text-sm mb-2">{review.reviewer_email}</p>
      <p className="text-white/80 mb-4">{review.review_text}</p>

      <div className="flex items-center gap-2">
        {review.status !== "approved" && (
          <button
            disabled={isPending}
            onClick={() => updateStatus("approved")}
            className="px-3 py-1.5 rounded bg-green-500/20 text-green-300 border border-green-500/40 text-sm disabled:opacity-50"
          >
            Approve
          </button>
        )}
        {review.status !== "rejected" && (
          <button
            disabled={isPending}
            onClick={() => updateStatus("rejected")}
            className="px-3 py-1.5 rounded bg-red-500/20 text-red-300 border border-red-500/40 text-sm disabled:opacity-50"
          >
            Reject
          </button>
        )}
        <span className="ml-auto text-xs uppercase tracking-wide text-white/40">
          {review.status}
        </span>
      </div>
    </div>
  );
}
