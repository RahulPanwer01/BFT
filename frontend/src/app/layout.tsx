import type { Metadata } from "next";
import { CartProvider } from "../components/cart-context";
import { Footer } from "../components/footer";
import { Navbar } from "../components/navbar";
import { buildTitle, siteName, siteUrl } from "../lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: buildTitle(),
  description: "Butterfly Fashion Trading is a wholesale ecommerce platform with dense category navigation, general merchandise, batteries, beauty, kitchen supplies, and clearance products.",
  openGraph: {
    title: siteName,
    description: "Butterfly Fashion Trading is a wholesale ecommerce platform with dense category navigation, general merchandise, batteries, beauty, kitchen supplies, and clearance products.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
