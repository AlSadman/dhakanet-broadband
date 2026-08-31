import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { TrustBar } from "@/components/layout/trust-bar";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "DhakaNet Broadband | Fast Internet. Better Connections.",
  description:
    "12 Years of Trusted Connectivity. Ultra-fast optical fiber broadband in Dhaka and Chattogram. 20 Mbps to 100 Mbps symmetric internet for home, gaming and business.",
  keywords: [
    "DhakaNet",
    "Broadband ISP",
    "Dhaka Internet",
    "Chattogram Internet",
    "Fiber optic broadband",
    "High speed internet Bangladesh",
    "Gaming internet",
    "BDIX connectivity",
  ],
  authors: [{ name: "DhakaNet Broadband" }],
  openGraph: {
    title: "DhakaNet Broadband | Fast Internet. Better Connections.",
    description: "12 Years of Trusted Connectivity. Ultra-fast optical fiber broadband.",
    url: "https://dhakanet.demo",
    siteName: "DhakaNet Broadband",
    locale: "en_BD",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-brand-navy selection:bg-brand-sky/40 font-body antialiased">
        <SmoothScrollProvider>
          <TrustBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
