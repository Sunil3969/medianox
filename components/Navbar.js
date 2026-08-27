import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-extrabold text-lg tracking-tight">
          <span className="h-8 w-8 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#d946ef]" />
          MEDIANOX
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm text-white/80">
          <Link href="/" className="hover:text-white">Home</Link>
          <Link href="/reviews" className="hover:text-white">Reviews</Link>
          <Link href="/submit-review" className="hover:text-white">Submit Review</Link>
          <Link href="/about" className="hover:text-white">About</Link>
          <Link href="/contact" className="hover:text-white">Contact</Link>
        </nav>

        <Link
          href="/admin"
          className="text-sm border border-white/15 rounded-lg px-4 py-2 hover:border-white/30"
        >
          Admin Panel
        </Link>
      </div>
    </header>
  );
}
