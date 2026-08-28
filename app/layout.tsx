import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { WalletProvider } from "@/context/wallet-context";
import { TermsProvider } from "@/context/terms-context";
import { PostHogProvider } from "@/components/posthog-provider";
import "./globals.css";
const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const _cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mansions.replit.app"),
  title: "Mansions of the Moon",
  description: "A 28-piece generative art collection exploring the lunar mansions (Manazil al-Qamar) as an astrological system, by M3th1ld3.",
  icons: {
    icon: "/favicon.ico",
    apple: "/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${_inter.variable} ${_cormorant.variable} font-sans antialiased`}
      >
        <PostHogProvider
          apiKey={process.env.VITE_POSTHOG_KEY}
          apiHost={process.env.VITE_POSTHOG_HOST}
        />
        <WalletProvider>
          <TermsProvider>
            {children}
            <Analytics />
          </TermsProvider>
        </WalletProvider>
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}
