import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { nftCards } from "@/data/nfts";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { MansionMintPanel } from "@/components/mansion-mint-panel";
import { EmailSignup } from "@/components/email-signup";

function getCard(id: string) {
  const numId = Number(id);
  if (!Number.isInteger(numId)) return undefined;
  return nftCards.find((c) => c.id === numId);
}

export function generateStaticParams() {
  return nftCards.map((c) => ({ id: String(c.id) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const card = getCard(id);
  if (!card) return {};
  const title = `${card.name} — Mansions of the Moon`;
  const description =
    card.description?.slice(0, 160) ??
    `${card.name} from the Mansions of the Moon collection by M3th1ld3.`;
  return {
    title,
    description,
    alternates: { canonical: `/mansions/${card.id}` },
    openGraph: {
      title,
      description,
      url: `/mansions/${card.id}`,
      images: [{ url: card.image }],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [card.image],
    },
  };
}

export default async function MansionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const card = getCard(id);
  if (!card) notFound();

  const prev = nftCards.find((c) => c.id === card.id - 1);
  const next = nftCards.find((c) => c.id === card.id + 1);
  const contractAddress = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS;

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0f0c0d] via-[#1a1517] to-[#0f0c0d]">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 md:px-8 pt-32 pb-24">
        <Link
          href="/#popular"
          className="text-[#9a8588] hover:text-[#b8707e] text-xs uppercase font-black tracking-[0.2em] transition-colors"
        >
          ← All Mansions
        </Link>

        <div className="mt-8 grid md:grid-cols-2 gap-12 items-start">
          {/* Artwork */}
          <div className="relative rounded-[2.5rem] overflow-hidden border border-[#4a3540]/30 shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
            <Image
              src={card.image}
              alt={card.name}
              width={800}
              height={800}
              className="w-full h-auto object-cover"
              unoptimized
              priority
            />
          </div>

          {/* Details */}
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-[#e8dde0] font-cormorant tracking-tight mb-3">
              {card.name.split("#")[0]}
              <span className="text-[#b8707e]">#{card.name.split("#")[1]}</span>
            </h1>
            <p className="text-[#9a8588] text-[10px] uppercase font-black tracking-widest mb-8 inline-block px-2 py-0.5 bg-[#2a2123]/50 rounded border border-[#4a3540]/20">
              {card.artistName}
            </p>

            {card.description && (
              <p className="text-[#c4b2b6] leading-relaxed mb-10">
                {card.description}
              </p>
            )}

            <MansionMintPanel card={card} />

            {/* Provenance */}
            <div className="mt-10 pt-8 border-t border-[#4a3540]/30 space-y-3">
              <h2 className="text-[#e8dde0] font-black text-sm tracking-[0.2em] font-cormorant uppercase mb-4">
                Provenance
              </h2>
              <div className="text-sm text-[#9a8588] space-y-2">
                <p>
                  <span className="text-[#e8dde0]/80 font-bold">Collection:</span>{" "}
                  Mansions of the Moon — 28 generative works
                </p>
                <p>
                  <span className="text-[#e8dde0]/80 font-bold">Artist:</span>{" "}
                  M3th1ld3 (Mathilde Grant)
                </p>
                {contractAddress && (
                  <p className="break-all">
                    <span className="text-[#e8dde0]/80 font-bold">Contract:</span>{" "}
                    {contractAddress}
                  </p>
                )}
              </div>
            </div>

            {/* Email capture */}
            <div className="mt-10 pt-8 border-t border-[#4a3540]/30">
              <h2 className="text-[#e8dde0] font-black text-sm tracking-[0.2em] font-cormorant uppercase mb-4">
                Not wallet-ready yet?
              </h2>
              <EmailSignup source={`mansion-${card.id}`} />
            </div>

            {/* Prev / Next */}
            <div className="mt-10 flex justify-between text-xs uppercase font-black tracking-[0.2em]">
              {prev ? (
                <Link
                  href={`/mansions/${prev.id}`}
                  className="text-[#9a8588] hover:text-[#b8707e] transition-colors"
                >
                  ← {prev.name}
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link
                  href={`/mansions/${next.id}`}
                  className="text-[#9a8588] hover:text-[#b8707e] transition-colors"
                >
                  {next.name} →
                </Link>
              ) : (
                <span />
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
