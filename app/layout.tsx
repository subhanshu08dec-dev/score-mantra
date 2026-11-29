import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppFloat } from "@/components/brand";
import { CartProvider } from "@/components/cart";
import { getCatalog } from "@/lib/data";
import { themeInitScript } from "@/components/ThemeToggle";
import MetaPixel from "@/components/MetaPixel";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://scoremantra.net"),
  title: {
    default: "Score Mantra by Disaster Classes — Premium E-Books & Sample Papers",
    template: "%s | Score Mantra",
  },
  description:
    "Premium educational e-books, sample papers and study resources by Disaster Classes. Learn • Prepare • Crack.",
};

export const viewport: Viewport = {
  themeColor: "#f6f5f1",
};

// Catalogue is cached and refreshed every 5 minutes (and instantly when the admin saves).
export const revalidate = 300;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const catalog = await getCatalog();
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning className={`${poppins.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <CartProvider catalog={catalog}>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <WhatsAppFloat />
          <MetaPixel />
        </CartProvider>
      </body>
    </html>
  );
}
