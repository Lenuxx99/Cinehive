import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Head from "next/head";
import Script from "next/script";
import "@/styles/output.css";
import Providers from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CineHive",
  description: "CineHive – Unlimited movies and TV shows in one place.",
  keywords: "movies, series, streaming, cinehive, watch online, hd films",
  metadataBase: new URL("https://cinehive.watch"),
  openGraph: {
    type: "website",
    title: "CineHive",
    description: "CineHive – Unlimited movies and TV shows in one place.",
    url: "https://cinehive.watch/",
    siteName: "CineHive",
    images: [
      {
        url: "https://cinehive.watch/cinehive-og.png",
        width: 1200,
        height: 630,
        alt: "CineHive – Unlimited Movies & TV Shows",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CineHive",
    description: "Stream unlimited movies and series on CineHive.",
    images: ["https://cinehive.watch/cinehive-og.png"],
  },
  alternates: {
    canonical: "https://cinehive.watch/",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Head>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>{children}</Providers>
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-ZL8BGQX61H"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-ZL8BGQX61H');
          `}
        </Script>
        {/* <Script
          src="//pl27769841.revenuecpmgate.com/d5/6c/dd/d56cdd6d1b19ca6d3058b34aca111e88.js"
          strategy="afterInteractive"
        /> */}
      </body>
    </html>
  );
}
