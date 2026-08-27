import { createClient } from "@/lib/supabase/server";
import ReviewRow from "./ReviewRow";
import SignOutButton from "./SignOutButton";

export const revalidate = 0;

export default async function AdminDashboard() {
  const supabase = createClient();
  const { data: reviews } = await supabase
    .from("reviews")
    .select("*")
    .order("created_at", { ascending: false });

  const pending = reviews?.filter((r) => r.status === "pending") ?? [];
  const others = reviews?.filter((r) => r.status !== "pending") ?? [];

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-3xl font-bold">Admin — Reviews</h1>
        <SignOutButton />
      </div>

      <h2 className="text-xl font-semibold mb-4">Pending ({pending.length})</h2>
      <div className="grid gap-4 mb-12">
        {pending.length === 0 && (
          <p className="text-white/50">Nothing waiting on you right now.</p>
        )}
        {pending.map((r) => (
          <ReviewRow key={r.id} review={r} />
        ))}
      </div>

      <h2 className="text-xl font-semibold mb-4">History</h2>
      <div className="grid gap-4">
        {others.length === 0 && <p className="text-white/50">No decided reviews yet.</p>}
        {others.map((r) => (
          <ReviewRow key={r.id} review={r} />
        ))}
      </div>
    </main>
  );
}
