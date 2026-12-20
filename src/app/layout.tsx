import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bhavyarajsinh — Co-Founder of Workivo, Builder, Writer & Speaker",
  description:
    "Portfolio of Bhavyarajsinh Amala — Co-Founder of Workivo, software builder across AI systems and civic infrastructure, international award-winning writer, and speaker.",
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
    title: "Bhavyarajsinh — Co-Founder of Workivo, Builder & Writer",
    description:
      "Co-Founder of Workivo. Building AI systems and civic infrastructure alongside international writing and diplomatic speaking.",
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
    title: "Bhavyarajsinh — Co-Founder of Workivo, Builder & Writer",
    description:
      "Co-Founder of Workivo. Building AI systems and civic infrastructure alongside international writing and diplomatic speaking.",
    images: ["/images/bhavyarajsinh-portrait.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0B0A09" },
    { media: "(prefers-color-scheme: light)", color: "#F5F2EB" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `
(function(){
  try {
    var stored = localStorage.getItem('bhavya-theme');
    if (stored === 'light') {
      document.documentElement.classList.add('light');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
