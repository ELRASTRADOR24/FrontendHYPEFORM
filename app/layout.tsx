import "./globals.css";
import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  title: "HYPEFORM | Premium Streetwear Sneakers",
  description:
    "HYPEFORM - The ultimate destination for premium streetwear sneakers. Shop the latest drops with style and performance.",
  keywords: ["sneakers", "streetwear", "fashion", "hype", "shop"],
  authors: [{ name: "HYPEFORM Team" }],
  openGraph: {
    title: "HYPEFORM",
    description: "Premium streetwear sneakers shop",
    url: "https://hypeform.com",
    siteName: "HYPEFORM",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HYPEFORM",
    description: "Premium streetwear sneakers shop",
  },
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Header />

          <main className="container mx-auto px-4 min-h-[calc(100vh-200px)]">
            {children}
          </main>

          <footer className="mt-16 p-4 text-center text-sm text-gray-600">
            © 2026 HYPEFORM. All rights reserved.
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
