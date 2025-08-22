export const metadata = {
  title: "Desert Aromas – Luxury Perfume Boutique",
  description: "Discover luxury Arabic-inspired perfumes from Desert Aromas. Timeless scents with elegance, now available online.",
  openGraph: {
    title: "Desert Aromas – Luxury Perfume Boutique",
    description: "Discover luxury Arabic-inspired perfumes from Desert Aromas. Timeless scents with elegance, now available online.",
    url: "https://desertaromas.vercel.app",
    siteName: "Desert Aromas",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Desert Aromas Perfume Bottle",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Desert Aromas – Luxury Perfume Boutique",
    description: "Discover luxury Arabic-inspired perfumes from Desert Aromas.",
    images: ["/og-image.jpg"],
  },
};

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#FAF9F6] text-[#3c3220]">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
