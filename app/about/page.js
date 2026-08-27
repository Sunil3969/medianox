import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const services = [
  {
    title: "Media Management",
    blurb: "Professional content and promotional management for your server.",
    items: ["Announcements", "Promotions", "Content planning", "Event & giveaway promotion"],
  },
  {
    title: "Discord Management",
    blurb: "Build a clean, organized, and engaging Discord community.",
    items: ["Server setup", "Channel organization", "Bot setup (no custom bots as of now)", "Community systems"],
  },
  {
    title: "Community Growth",
    blurb: "Strategies to increase engagement and attract new players.",
    items: ["Promotion strategies", "Campaign planning", "Community events", "Engagement strategies"],
  },
  {
    title: "Content Development",
    blurb: "Turn your server updates into engaging content.",
    items: ["Server ads", "Announcement writing", "Content ideas", "Short-form scripts"],
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-extrabold mb-6">About MediaNox</h1>
        <p className="text-white/70 leading-relaxed mb-4">
          MediaNox is a Minecraft-focused media and community management agency built to help
          servers look more professional, stay active, and grow their communities.
        </p>
        <p className="text-white/70 leading-relaxed mb-4">
          We handle the behind-the-scenes work — from announcements and promotions to Discord
          management and content planning — so server owners can focus on running their server.
        </p>
        <p className="text-white/70 leading-relaxed mb-14">
          We&apos;re starting small, working closely with each client, and aiming to build
          long-term partnerships rather than just one-time projects.
        </p>

        <h2 className="text-2xl font-bold mb-6">Our Services</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <div key={s.title} className="rounded-xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold text-lg mb-1">{s.title}</h3>
              <p className="text-white/60 text-sm mb-4">{s.blurb}</p>
              <ul className="space-y-1 text-sm text-white/70 list-disc list-inside">
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-white/10 bg-white/5 p-6">
          <h3 className="font-semibold text-lg mb-1">Custom Services</h3>
          <p className="text-white/60 text-sm">
            Need something specific? Contact us and we&apos;ll create a package around your
            needs.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
