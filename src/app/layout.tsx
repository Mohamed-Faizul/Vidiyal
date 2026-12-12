import type { Metadata, Viewport } from "next";
import { Poppins, Inter, Noto_Sans_Tamil } from "next/font/google";
import "./globals.css";
import PageLoader from "@/components/PageLoader";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ClickRipple from "@/components/ClickRipple";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const tamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["400", "600"],
  variable: "--font-tamil",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vidiyalngdo.org"),
  title: {
    default: "VIDIYAL CFSI — Centre for Social Interaction · Since 1986",
    template: "%s | VIDIYAL CFSI",
  },
  description:
    "VIDIYAL (Centre for Social Interaction) — empowering rural communities for sustainable livelihoods and environmental resilience in Theni District, Tamil Nadu since 1986.",
  keywords: [
    "VIDIYAL",
    "CFSI",
    "Theni NGO",
    "Tamil Nadu rural development",
    "women SHG",
    "farmer producer company",
    "L3F",
    "Rasingapuram",
  ],
  openGraph: {
    title: "VIDIYAL CFSI — Centre for Social Interaction · Since 1986",
    description:
      "Empowering rural communities for sustainable livelihoods and environmental resilience in Theni District, Tamil Nadu.",
    images: ["/images/banner-2.jpg"],
    locale: "en_IN",
    type: "website",
    siteName: "VIDIYAL CFSI",
  },
  icons: { icon: "/images/logo.png" },
};

export const viewport: Viewport = {
  themeColor: "#0B5E33",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${inter.variable} ${tamil.variable}`}>
        <noscript>
          <style>{`
            .page-loader { display: none !important; }
            [data-anim] { opacity: 1 !important; animation: none !important; }
            [data-reveal] { opacity: 1 !important; transform: none !important; }
            .img-frame img { opacity: 1 !important; filter: none !important; transform: none !important; }
          `}</style>
        </noscript>
        <PageLoader />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ClickRipple />
      </body>
    </html>
  );
}
