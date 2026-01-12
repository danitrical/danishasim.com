import type { Metadata } from "next";
import { Google_Sans, Google_Sans_Code } from "next/font/google";
import "./globals.css";
import BackgroundGlow from "@/components/ui/BackgroundGlow";
import FloatingHireMe from "@/components/ui/FloatingHireMe";
import Script from "next/script";

const googleSans = Google_Sans({
  subsets: ["canadian-aboriginal"],
});

export const metadata: Metadata = {
  title: "Danish Asim",
  description: "Whassup Amigos!",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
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
        {children}
        <FloatingHireMe />
      </body>
    </html>
  );
}
