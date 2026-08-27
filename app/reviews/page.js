import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReviewCard from "@/components/ReviewCard";
import { createClient } from "@/lib/supabase/server";

export const revalidate = 0;

export default async function ReviewsPage() {
  const supabase = createClient();
  const { data: reviews } = await supabase
    .from("reviews")
    .select("*")
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-extrabold mb-2">All Reviews</h1>
        <p className="text-white/60 mb-10">
          {reviews?.length ?? 0} verified review{reviews?.length === 1 ? "" : "s"} from server
          owners.
        </p>

        {(!reviews || reviews.length === 0) && (
          <p className="text-white/50">No reviews yet — be the first to leave one.</p>
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews?.map((r) => (
            <ReviewCard key={r.id} review={r} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
