import type { Metadata } from "next";
import { Poppins } from "next/font/google"; // Changed from Geist
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "900"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Nudge Innovation Hub",
  description: "De-risking innovation, building ventures, and empowering creators.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-sans flex min-h-screen flex-col bg-white text-zinc-900 antialiased selection:bg-brand-blue/30 selection:text-brand-black`}>
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
