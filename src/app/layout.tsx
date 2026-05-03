import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  themeColor: "#f5f2eb",
  colorScheme: "light",
};

export const metadata: Metadata = {
  title: "Fabian Riaños — Full-stack engineer",
  description:
    "Full-stack engineer at Financial Entity in Bogota: Java, Spring Boot, Angular, AWS. Background in pharmaceutical QC and chemistry. Bogotá, Colombia.",
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "Fabian Riaños — Full-stack engineer",
    description:
      "Banking platforms, cloud operations, and analytical rigor—from stability studies to production releases.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
