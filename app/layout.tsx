import type { Metadata } from "next";
import { Lora, Noto_Serif_Tamil, Playfair_Display } from "next/font/google";
import "./globals.css";
import "./family.css";

const latin = Lora({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-latin",
});
const tamil = Noto_Serif_Tamil({
  subsets: ["tamil"],
  variable: "--font-tamil",
});
const script = Playfair_Display({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-script",
});

const title = "Akash weds Pushpalatha";
const description = "Friday, 12th February 2027 – V.P. Golden Mahal, Madurai";

// Vercel la publish pannunaa address thaanaa varum
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: title }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${latin.variable} ${tamil.variable} ${script.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
