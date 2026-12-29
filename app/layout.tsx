import type { Metadata } from "next";
import { Lora, Noto_Serif_Tamil, Playfair_Display } from "next/font/google";
import "./globals.css";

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

export const metadata: Metadata = {
  title: "Akash weds Pushpalatha",
  description: "Friday, 12th February 2027 – V.P. Golden Mahal, Madurai",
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
