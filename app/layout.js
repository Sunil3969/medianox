import "./globals.css";

export const metadata = {
  title: "MediaNox — Real Reviews. Real Results.",
  description:
    "MediaNox helps Minecraft servers grow with powerful media management and proven strategies.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-ink text-white antialiased">{children}</body>
    </html>
  );
}
