import type { Metadata } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bebas-neue",
});

export const metadata: Metadata = {
  title: "NIRVANA | Prestige Performance",
  description:
    "The apex of high-end performance. Elevate your physical and mental state in our ultra-luxury fitness ecosystem. Join NIRVANA today.",
  keywords: [
    "luxury fitness",
    "elite training",
    "performance",
    "gym",
    "NIRVANA",
    "prestige",
  ],
  openGraph: {
    title: "NIRVANA | Prestige Performance",
    description:
      "The apex of high-end performance. Elevate your physical and mental state in our ultra-luxury fitness ecosystem.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bebasNeue.variable} antialiased`}
    >
      <head>
        {/* Material Symbols for icons */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface text-on-surface min-h-screen">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
