import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/nav";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Awesome GitHub Stats - Life-Stats Widgets for GitHub READMEs",
  description:
    "Embeddable SVG cards for GitHub READMEs that track your life outside code — gym streaks, gaming hours, reading progress, and what you're currently learning.",
  keywords: [
    "github readme stats",
    "github profile",
    "svg card",
    "life stats",
    "gym streak",
    "gaming hours",
    "reading tracker",
  ],
  openGraph: {
    title: "Awesome GitHub Stats",
    description:
      "Life-stats widgets for your GitHub README — gym, gaming, reading, and learning cards.",
    type: "website",
    siteName: "Awesome GitHub Stats",
  },
  twitter: {
    card: "summary_large_image",
    title: "Awesome GitHub Stats",
    description:
      "Embeddable life-stats cards for your GitHub profile.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/tokens.css" />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
