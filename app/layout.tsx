import type { Metadata } from "next";
import { Google_Sans, Google_Sans_Code } from "next/font/google";
import "./globals.css";
import BackgroundGlow from "@/components/ui/BackgroundGlow";
import FloatingHireMe from "@/components/ui/FloatingHireMe";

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
      <body className={`${googleSans.className} antialiased`}>
        <BackgroundGlow />
        {children}
        <FloatingHireMe />
      </body>
    </html>
  );
}
