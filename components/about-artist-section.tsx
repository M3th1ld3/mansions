"use client";

export function AboutArtistSection() {
  return (
    <section className="relative bg-transparent py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6 md:px-8">
        <h2 className="font-cormorant text-4xl md:text-5xl font-light text-[#e8dde0] mb-12 text-center tracking-wide">
          About the Artist
        </h2>

        <div className="space-y-6 text-[#c4b0b4] font-sans text-base md:text-lg leading-relaxed">
          <p>
            M3th1ld3 is a Washington, DC–based digital artist exploring
            symbolic systems, temporality, and contemporary ritual through
            digital and AI-assisted art. Her work bridges art history,
            technology, myth, and lived experience, creating temporal artifacts
            for navigating pattern, memory, and change.
          </p>

          <p>
            M3th1ld3 is represented by Awita New York and has exhibited digital
            work in New York and beyond.
          </p>

          <p className="pt-2">
            <a
              href="https://m3th1ld3.art/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#b8707e] hover:text-[#e8dde0] underline decoration-[#b8707e]/30 underline-offset-4 transition-colors"
            >
              Learn more at m3th1ld3.art →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
