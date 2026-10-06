import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Mansions of the Moon",
    title: "Mansions of the Moon",
    description:
      "A 28-piece generative art collection exploring the lunar mansions (Manazil al-Qamar) as an astrological system, by M3th1ld3.",
    images: [
      {
        url: "/logo.jpg",
        width: 1024,
        height: 1024,
        type: "image/jpeg",
        alt: "Mansions of the Moon — luminous geometric artwork against a star-filled sky",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mansions of the Moon",
    description:
      "A 28-piece generative art collection exploring the lunar mansions, by M3th1ld3.",
    images: ["/logo.jpg"],
  },
};
import { HeroSection } from "@/components/hero-section";
import { AboutArtworkSection } from "@/components/about-artwork-section";
import { NFTCardsSection } from "@/components/nft-cards-section";
import { HowItWorksSection } from "@/components/how-it-works-section";
import { AboutArtistSection } from "@/components/about-artist-section";
import { PopularCollectionSection } from "@/components/popular-collection-section";
import { JoinTeamSection } from "@/components/join-team-section";
import { Footer } from "@/components/footer";
import { SpaceBackground } from "@/components/space-background";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#100d0e] relative overflow-hidden">
      {/* Global space background with parallax */}
      <div className="fixed inset-0 z-0">
        <SpaceBackground intensity="normal" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <Navbar />
        <section id="hero">
          <HeroSection />
        </section>
        <section id="about">
          <AboutArtworkSection />
        </section>
        <section id="about-artist">
          <AboutArtistSection />
        </section>
        <NFTCardsSection />
        <section id="how-it-works">
          <HowItWorksSection />
        </section>
        <section id="collections">
          <PopularCollectionSection />
        </section>
        <section id="join-team">
          <JoinTeamSection />
        </section>
        <Footer />
      </div>
    </main>
  );
}
