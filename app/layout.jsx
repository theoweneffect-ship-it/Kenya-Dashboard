import "./globals.css";

export const metadata = {
  title: "Kenya 2026 — Journey Through Africa",
  description: "Logistics command center for the Kenya 2026 expedition",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-bg text-text-primary antialiased">{children}</body>
    </html>
  );
}
