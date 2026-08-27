import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// TODO: replace with your real contact details.
const CONTACT_EMAIL = "sunil3969.contact@gmail.com"
const DISCORD_INVITE = "https://discord.gg/szM63J4u26";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-extrabold mb-4">Contact</h1>
        <p className="text-white/70 mb-10">
          Have a server that needs a media boost, or a custom request? Reach out — we usually
          reply within a day.
        </p>

        <div className="space-y-4">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="block rounded-xl border border-white/10 bg-white/5 p-6 hover:border-white/20"
          >
            <p className="text-sm text-white/50 mb-1">Email</p>
            <p className="font-semibold">{CONTACT_EMAIL}</p>
          </a>

          <a
            href={DISCORD_INVITE}
            target="_blank"
            rel="noreferrer"
            className="block rounded-xl border border-white/10 bg-white/5 p-6 hover:border-white/20"
          >
            <p className="text-sm text-white/50 mb-1">Discord</p>
            <p className="font-semibold">Join our server</p>
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
