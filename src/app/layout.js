import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata = {
  title: "Richard Honey | Premium Honey Delivery in Nairobi",
  description: "Get pure, high-quality honey delivered to your doorstep in Nairobi for free. 1kg for 990 KSH, 1/2kg for 500 KSH. Order from Richard Honey today.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
