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
  title: "استكشف الكون | رحلة عبر الفضاء",
  description: "اكتشف أسرار الكون والمجرات والنجوم. رحلة تفاعلية لاستكشاف عناقيد المجرات والفضاء الشاسع.",
  keywords: ["الكون", "المجرات", "الفضاء", "النجوم", "عناقيد المجرات", "استكشاف"],
  authors: [{ name: "المعتصم بالله أسامة حلمي" }],
  creator: "المعتصم بالله أسامة حلمي",
  publisher: "company",
  
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
 
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#1e3a8a" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://universeprep3.netlify.app" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}