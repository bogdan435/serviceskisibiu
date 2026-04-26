import "./globals.css";
import Script from "next/script";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollTop from "@/components/ui/ScrollTop";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export const metadata = {
  metadataBase: new URL("https://serviceskisibiu.ro"),
  title: "Precision Ski Lab | Service Ski Premium Sibiu",
  description:
    "Service ski premium în Sibiu. Diagnostic tehnic și service complet A-Z realizat manual.",
  alternates: {
    canonical: "https://serviceskisibiu.ro",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro">
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XD4LQQ85WN"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XD4LQQ85WN');
          `}
        </Script>

        <Navbar />
        {children}
        <WhatsAppButton />
        <ScrollTop />
        <Footer />
      </body>
    </html>
  );
}
