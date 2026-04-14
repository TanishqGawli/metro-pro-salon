import type { Metadata } from "next";
import { Cinzel } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Metro Pro Salon",
  description: "Luxury Salon Experience",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* ✅ APPLY FONT DIRECTLY */}
      <body className={`${cinzel.className} min-h-full flex flex-col`}>
        {children}
      </body>
    </html>
  );
}