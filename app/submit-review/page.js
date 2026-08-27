import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReviewForm from "./ReviewForm";
import { createClient } from "@/lib/supabase/server";

export default async function SubmitReviewPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <>
      <Navbar />
      <main className="max-w-xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-extrabold mb-2">Leave a Review</h1>
        <p className="text-white/60 mb-8">
          Sign in with your email to leave a verified review. We&apos;ll send you a magic
          link — no password needed.
        </p>
        <ReviewForm userEmail={user?.email ?? null} />
      </main>
      <Footer />
    </>
  );
}
