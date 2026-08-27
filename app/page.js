import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReviewCard from "@/components/ReviewCard";
import { createClient } from "@/lib/supabase/server";

export const revalidate = 0;

export default async function HomePage() {
  const supabase = createClient();
  const { data: reviews } = await supabase
    .from("reviews")
    .select("*")
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  const list = reviews ?? [];
  const count = list.length;
  const avgRating = count
    ? (list.reduce((sum, r) => sum + r.rating, 0) / count).toFixed(1)
    : "—";
  const featured = list.slice(0, 3);

  return (
    <>
      <Navbar />

      <main>
        <section className="max-w-6xl mx-auto px-6 pt-20 pb-16">
          <span className="inline-block text-xs tracking-wide border border-white/15 rounded-full px-3 py-1 text-white/70 mb-6">
            TRUSTED BY SERVER OWNERS
          </span>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Real Reviews.
            <br />
            Real{" "}
            <span className="bg-gradient-to-r from-[#3b82f6] to-[#d946ef] bg-clip-text text-transparent">
              Results.
            </span>
          </h1>

          <p className="text-white/60 max-w-xl mb-8">
            MediaNox helps Minecraft servers grow with powerful media management and proven
            strategies.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/reviews"
              className="rounded-lg bg-gradient-to-r from-[#3b82f6] to-[#d946ef] px-6 py-3 font-semibold"
            >
              View Reviews
            </Link>
            <Link
              href="/submit-review"
              className="rounded-lg border border-white/15 px-6 py-3 font-semibold hover:border-white/30"
            >
              Leave a Review
            </Link>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 pb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border border-white/10 rounded-xl p-8">
            <Stat label="Reviews Verified" value={`${count}+`} />
            <Stat label="Average Rating" value={`${avgRating}/5`} />
            <Stat label="Trusted & Verified" value="100%" />
            <Stat label="Happy Clients" value="50+" />
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 pb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Featured Reviews</h2>
            <Link href="/reviews" className="text-sm text-[#8fb4ff] hover:underline">
              View all reviews →
            </Link>
          </div>

          {featured.length === 0 ? (
            <p className="text-white/50">No reviews yet — be the first to leave one.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {featured.map((r) => (
                <ReviewCard key={r.id} review={r} />
              ))}
            </div>
          )}
        </section>

        <section className="max-w-6xl mx-auto px-6 pb-24">
          <div className="rounded-xl border border-white/10 bg-white/5 px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold mb-1">Have an experience with MediaNox?</h3>
              <p className="text-white/60 text-sm">Share your feedback and let others know!</p>
            </div>
            <Link
              href="/submit-review"
              className="rounded-lg bg-gradient-to-r from-[#3b82f6] to-[#d946ef] px-6 py-3 font-semibold whitespace-nowrap"
            >
              Leave a Review
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <p className="text-3xl font-extrabold">{value}</p>
      <p className="text-white/50 text-sm">{label}</p>
    </div>
  );
}
