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
  title: "Accredian Enterprise | Upskill Your Tech & Executive Teams",
  description:
    "Transform your enterprise workforce with precision learning in Generative AI, Data Science, Product Management, and Executive Tech Leadership. Partnered with premier institutes like IITs, IIMs, XLRI, and SP Jain.",
  keywords: [
    "Accredian Enterprise",
    "Corporate Training",
    "Executive Education",
    "Generative AI Training",
    "Data Science Enterprise",
    "Workforce Upskilling",
  ],
  authors: [{ name: "Accredian Enterprise" }],
  openGraph: {
    title: "Accredian Enterprise | Executive Education & Corporate Training",
    description:
      "Transform your enterprise workforce with industry-aligned precision learning, sandbox capstones, and ROI dashboards.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}

