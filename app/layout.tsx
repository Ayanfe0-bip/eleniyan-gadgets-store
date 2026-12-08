
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";
import FloatingCart from "@/components/floating-cart";

export const metadata: Metadata = {
  title: {
    default: "Eleniyan Gadgets Store | Buy, Sell & Swap",
    template: "%s | Eleniyan Gadgets Store"
  },
  description:
    "Discover premium iPhones, Android phones, MacBooks, iPads and accessories at Eleniyan Gadgets Store in Ibadan, Nigeria. Buy, sell and swap gadgets.",
  applicationName: "Eleniyan Gadgets Store",
  keywords: [
    "Eleniyan Gadgets Store",
    "iPhones in Ibadan",
    "Android phones Nigeria",
    "MacBooks Nigeria",
    "iPad Nigeria",
    "Buy sell swap gadgets",
    "Phone accessories Ibadan"
  ],
  openGraph: {
    title: "Eleniyan Gadgets Store",
    description: "Premium gadgets. Buy, sell and swap.",
    type: "website",
    locale: "en_NG"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080808"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          {children}
          <FloatingCart />
        </CartProvider>
      </body>
    </html>
  );
}
