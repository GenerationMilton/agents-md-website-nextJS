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
  themeColor: "#070708",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: "Fabian R. — Full-stack engineer",
  description:
    "Full-stack developer with enterprise banking experience and a chemistry & quality laboratory background. Bogotá, Colombia.",
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "Fabian R. — Full-stack engineer",
    description:
      "Enterprise delivery, cloud-native services, and analytical rigor from lab to production.",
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
