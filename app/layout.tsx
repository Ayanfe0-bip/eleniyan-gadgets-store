import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Eleniyan Gadgets Store | Premium Technology",
    template: "%s | Eleniyan Gadgets Store"
  },
  description:
    "Discover premium smartphones, iPhones, MacBooks, iPads and accessories at Eleniyan Gadgets Store, Ibadan, Nigeria.",
  applicationName: "Eleniyan Gadgets Store",
  keywords: [
    "Eleniyan Gadgets Store",
    "Gadgets in Ibadan",
    "iPhones Nigeria",
    "MacBooks Nigeria",
    "Samsung phones",
    "iPads",
    "Premium electronics"
  ],
  openGraph: {
    title: "Eleniyan Gadgets Store",
    description:
      "Technology. Elegance. Excellence. Discover premium gadgets in Ibadan.",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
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
      <body>{children}</body>
    </html>
  );
}
