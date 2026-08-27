export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-white/40 flex flex-col md:flex-row items-center justify-between gap-2">
        <span>&copy; {new Date().getFullYear()} MediaNox. All rights reserved.</span>
        <span>Media management for Minecraft servers.</span>
      </div>
    </footer>
  );
}
