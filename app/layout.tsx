import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import "./globals.css";
import BackgroundGlow from "@/components/ui/BackgroundGlow";
import FloatingHireMe from "@/components/ui/FloatingHireMe";
import Footer from "@/components/ui/Footer";
import Header from "@/components/ui/Header";
import Script from "next/script";

const googleSans = Google_Sans({
  subsets: ["canadian-aboriginal"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://danishasim.com"),
  title: {
    default: "Danish Asim",
    template: "%s | Danish Asim",
  },
  description:
    "Personal portfolio of Danish Asim — software engineer building scalable systems and product experiences across web, cloud, and AI.",
  applicationName: "Danish Asim Portfolio",
  authors: [{ name: "Danish Asim" }],
  creator: "Danish Asim",
  category: "Technology",
  keywords: [
    "Danish Asim",
    "software engineer",
    "full-stack",
    "cloud",
    "distributed systems",
    "AI",
    "Next.js",
    "portfolio",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Danish Asim",
    description:
      "Personal portfolio of Danish Asim — software engineer building scalable systems and product experiences across web, cloud, and AI.",
    siteName: "Danish Asim",
  },
  twitter: {
    card: "summary_large_image",
    title: "Danish Asim",
    description:
      "Personal portfolio of Danish Asim — software engineer building scalable systems and product experiences across web, cloud, and AI.",
    creator: "@danitrical",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.webp" sizes="any" />
        <link rel="apple-touch-icon" href="/favicon.webp" sizes="any" />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
              page_path: window.location.pathname,
            });
          `}
        </Script>
      </head>
      <body className={`${googleSans.className} antialiased`}>
        <BackgroundGlow />
        <Header />
        {children}
        <Footer />
        <FloatingHireMe />
      </body>
    </html>
  );
}
