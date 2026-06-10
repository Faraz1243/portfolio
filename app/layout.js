import "./globals.css";
import { profile } from "@/lib/data";

export const metadata = {
  title: `${profile.name} — ${profile.title}`,
  description: profile.tagline,
  openGraph: {
    title: `${profile.name} — Portfolio`,
    description: profile.tagline,
    type: "website",
  },
};

export const viewport = {
  themeColor: "#0a0e1a",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-mesh">{children}</body>
    </html>
  );
}
