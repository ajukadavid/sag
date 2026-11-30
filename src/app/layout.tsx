import type { Metadata } from "next";
import { Playfair, Poppins, Red_Hat_Mono } from "next/font/google";
import "./globals.css";

const playfair = Playfair({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const redHatMono = Red_Hat_Mono({
  variable: "--font-red-hat-mono",
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    'SunnyAxis Global — China Procurement, Shipping & 18" Rechargeable Solar Fan',
  description:
    "SunnyAxis Global connects Nigeria and China with end-to-end procurement, shipping, and our flagship 18\" Rechargeable Solar Fan with Mosquito Repellant.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${poppins.variable} ${redHatMono.variable} scroll-smooth h-full`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-light-surface text-light-on-surface font-body antialiased">
        {children}
      </body>
    </html>
  );
}
