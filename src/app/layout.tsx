import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Space_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/motion/SmoothScrollProvider";
import CustomCursor from "@/components/navigation/CustomCursor";
import Header from "@/components/navigation/Header";
import ScrollProgress from "@/components/motion/ScrollProgress";
import Preloader from "@/components/motion/Preloader";
import { BroadcastProvider } from "@/context/BroadcastContext";
import { PlaybackProvider } from "@/context/PlaybackContext";
import PersistentBroadcastBar from "@/components/broadcast/PersistentBroadcastBar";
import { AuthProvider } from "@/lib/auth/AuthContext";
import { AuthIntentProvider } from "@/lib/auth/AuthIntentProvider";
import { CartProvider } from "@/lib/commerce/CartContext";
import CartDrawer from "@/components/shop/CartDrawer";
import { getProducts } from "@/services/commerce";
import { getCurrentBroadcast } from "@/services/content";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "INDIA, IN THE MIX",
  description: "A live window into India's underground sound.",
};

export const viewport: Viewport = {
  themeColor: "#050505",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const products = await getProducts();
  const initialBroadcast = await getCurrentBroadcast();

  return (
    <html lang="en" className={`${instrumentSans.variable} ${spaceMono.variable}`}>
      <head>
        <link href="https://api.fontshare.com/v2/css?f[]=clash-display@200,300,400,500,600,700&display=swap" rel="stylesheet" />
        <style>{`
          :root {
            --font-clash: 'Clash Display', sans-serif;
          }
        `}</style>
      </head>
      <body className="antialiased bg-grain bg-background text-foreground overflow-x-hidden">
        <AuthProvider>
          <AuthIntentProvider>
            <CartProvider initialProducts={products}>
              <BroadcastProvider initialBroadcast={initialBroadcast}>
                <PlaybackProvider>
                  <SmoothScrollProvider>
                    <Preloader />
                    <CustomCursor />
                    <ScrollProgress />
                    <Header />
                    <main className="relative z-10 w-full min-h-screen">
                      {children}
                    </main>
                    <CartDrawer />
                    <PersistentBroadcastBar />
                  </SmoothScrollProvider>
                </PlaybackProvider>
              </BroadcastProvider>
            </CartProvider>
          </AuthIntentProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
