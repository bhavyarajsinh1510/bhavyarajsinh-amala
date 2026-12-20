import type { Metadata, Viewport } from "next";
import {
  Anton,
  Caveat,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-script",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bhavyarajsinh — Co-Founder of Workivo · AI Builder · Writer & Speaker",
  description:
    "Portfolio of Bhavyarajsinh Amala — Co-Founder of Workivo, full-stack & AI builder, international award-winning writer, and speaker.",
  keywords: [
    "Bhavyarajsinh",
    "Bhavyarajsinh Amala",
    "Workivo",
    "Flomera",
    "Evalipie",
    "PATH",
    "GridGuard",
    "CIVORA",
  ],
  openGraph: {
    title: "Bhavyarajsinh — Co-Founder of Workivo · Builder · Writer & Speaker",
    description:
      "Co-Founder of Workivo. Shipping AI systems and civic infrastructure alongside international writing and diplomatic speaking.",
    type: "website",
    images: [
      {
        url: "/images/bhavyarajsinh-portrait.jpg",
        width: 975,
        height: 1024,
        alt: "Bhavyarajsinh Amala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhavyarajsinh — Co-Founder of Workivo · Builder · Writer & Speaker",
    description:
      "Co-Founder of Workivo. Shipping AI systems and civic infrastructure alongside international writing and diplomatic speaking.",
    images: ["/images/bhavyarajsinh-portrait.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#080707",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${caveat.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#080707] text-[#F5F3F0] antialiased">
        {children}
      </body>
    </html>
  );
}
