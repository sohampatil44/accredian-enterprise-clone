import "./globals.css";

export const metadata = {
  title: "Accredian Enterprise (Clone) — Upskilling for Teams",
  description:
    "A partial clone of the Accredian Enterprise landing page, built with Next.js and Tailwind CSS as a learning/assignment project.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
