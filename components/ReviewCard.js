export default function ReviewCard({ review }) {
  const date = new Date(review.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-6 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold">{review.server_name}</h3>
          <p className="text-xs text-white/40">Minecraft Server</p>
        </div>
        <span className="text-yellow-400 text-sm">
          {"★".repeat(review.rating)}
          {"☆".repeat(5 - review.rating)}
        </span>
      </div>

      <p className="text-white/80 text-sm leading-relaxed">&ldquo;{review.review_text}&rdquo;</p>

      <div className="flex items-center justify-between mt-auto pt-2">
        <span className="text-xs text-white/40">{date}</span>
        <span className="text-xs border border-[#7c5cff]/40 text-[#b9a6ff] rounded-full px-2 py-0.5">
          Verified
        </span>
      </div>
    </div>
  );
}
