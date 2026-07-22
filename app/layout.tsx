import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Quantitative Research Society | Toronto Metropolitan University",
    template: "%s | QRS",
  },
  description:
    "QRS is a student-led quantitative research organization at Toronto Metropolitan University connecting rigorous methods, collaborative projects, and credible public work.",
  applicationName: "Quantitative Research Society",
  keywords: [
    "Quantitative Research Society",
    "QRS",
    "Toronto Metropolitan University",
    "student research",
    "quantitative research",
  ],
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    type: "website",
    title: "Quantitative Research Society",
    description:
      "Student-led quantitative research, education, and collaborative projects at Toronto Metropolitan University.",
    siteName: "QRS",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Quantitative Thinking. Real World Impact. Quantitative Research Society at Toronto Metropolitan University.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Quantitative Research Society",
    description:
      "Student-led quantitative research, education, and collaborative projects at Toronto Metropolitan University.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
