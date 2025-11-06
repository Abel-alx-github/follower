import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Property Mentor — Social Hub",
  description: "All my social profiles in one vibrant place. Follow The Property Mentor on TikTok, Instagram, YouTube and more.",
  openGraph: {
    title: "The Property Mentor — Social Hub",
    description:
      "All my social profiles in one vibrant place. Follow The Property Mentor on TikTok, Instagram, YouTube and more.",
    url: "https://followers.vercel.app/",
    siteName: "The Property Mentor",
    images: [
      {
        url: "/thepropertymentor.png",
        width: 1200,
        height: 630,
        alt: "The Property Mentor",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Property Mentor — Social Hub",
    description:
      "All my social profiles in one vibrant place. Follow The Property Mentor on TikTok, Instagram, YouTube and more.",
    images: ["/thepropertymentor.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
