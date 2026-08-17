"use client";

import { useEffect, useMemo, useState } from "react";
import type { NFTCard } from "@/data/nfts";
import { MintModal } from "./mint-modal";
import { useTerms } from "@/context/terms-context";
import { createPublicClient, formatEther, http, type Address } from "viem";
import { mainnet, sepolia } from "viem/chains";
import { sendGAEvent } from "@next/third-parties/google";

export function MansionMintPanel({ card }: { card: NFTCard }) {
  const { checkAgreement } = useTerms();
  const [minting, setMinting] = useState(false);
  const [mintPriceLabel, setMintPriceLabel] = useState("0.005 ETH");

  const env = useMemo(() => {
    const contractAddress = process.env
      .NEXT_PUBLIC_CONTRACT_ADDRESS as Address | undefined;
    const chainIdRaw = process.env.NEXT_PUBLIC_CHAIN_ID;
    const rpcUrl = "/api/rpc";
    const chainId = chainIdRaw ? Number(chainIdRaw) : NaN;
    return { contractAddress, chainId, rpcUrl };
  }, []);

  const chain = useMemo(() => {
    if (env.chainId === sepolia.id) return sepolia;
    if (env.chainId === mainnet.id) return mainnet;
    return null;
  }, [env.chainId]);

  useEffect(() => {
    const { contractAddress, rpcUrl } = env;
    if (!contractAddress || !rpcUrl || !chain) return;
    const publicClient = createPublicClient({ chain, transport: http(rpcUrl) });
    (async () => {
      try {
        const priceWei = await publicClient.readContract({
          address: contractAddress,
          abi: [
            {
              type: "function",
              name: "mintPrice",
              stateMutability: "view",
              inputs: [],
              outputs: [{ name: "", type: "uint256" }],
            },
          ] as const,
          functionName: "mintPrice",
        });
        setMintPriceLabel(`${formatEther(priceWei)} ETH`);
      } catch {
        setMintPriceLabel("0.005 ETH");
      }
    })();
  }, [env, chain]);

  const handleMint = () => {
    if (!checkAgreement()) return;
    sendGAEvent("event", "mint_click", { mansion_id: card.id, mansion_name: card.name });
    setMinting(true);
  };

  return (
    <div className="rounded-2xl bg-[#1a1517]/60 border border-[#4a3540]/30 p-6 flex items-center justify-between gap-6">
      <div>
        <p className="text-[#9a8588] text-[9px] uppercase font-black tracking-[0.2em] mb-1">
          Fixed Price
        </p>
        <p className="text-[#e8dde0] font-black text-2xl font-cormorant leading-none">
          {mintPriceLabel}
        </p>
      </div>
      <button
        onClick={handleMint}
        className="bg-gradient-to-r from-[#4a3540] to-[#2a2123] hover:from-[#6b4555] hover:to-[#3b2b30] text-[#e8dde0] text-[11px] font-black px-8 py-3 rounded-2xl uppercase tracking-[0.15em] transition-all border border-[#7a4a58]/50 shadow-[0_5px_15px_rgba(122,74,88,0.3)] hover:-translate-y-0.5 active:translate-y-0"
      >
        Mint
      </button>
      <MintModal isOpen={minting} onClose={() => setMinting(false)} nft={card} />
    </div>
  );
}
