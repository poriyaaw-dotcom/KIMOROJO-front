import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { FavoritesProvider } from "@/context/FavoritesContext";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";

export const metadata: Metadata = {
  metadataBase: new URL('https://kimorojo.ir'),
  title: "KIMOROJO | Premium Jewelry",
  description: "Elegant gold and silver accessories.",
  openGraph: {
    title: "KIMOROJO | Premium Jewelry",
    description: "Elegant gold and silver accessories.",
    images: [{ url: '/images/hero-cover.jpg', alt: 'KIMOROJO Jewelry' }],
  },
  twitter: {
    card: "summary_large_image",
    title: "KIMOROJO | Premium Jewelry",
    description: "Elegant gold and silver accessories.",
    images: ['/images/hero-cover.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa">
      <body className="font-sans antialiased flex flex-col min-h-screen">
        <LanguageProvider>
          <FavoritesProvider>
            <CartProvider>
              <Header />
              <main className="flex-grow">
                {children}
              </main>
              <Footer />
              <MobileBottomNav />
            </CartProvider>
          </FavoritesProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
