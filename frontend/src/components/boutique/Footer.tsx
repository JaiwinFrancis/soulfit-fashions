import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-[#FAF3E0] border-t border-[#E8CC8A]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        {/* Top Editorial Banner Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-[#E8CC8A]/20">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-white">
              Woven with heritage.
              <br />
              Draped for <span className="italic text-[#F3D27A]">today.</span>
            </h2>
          </div>

          <div className="md:text-right flex flex-col md:items-end">
            <a
              href="#top"
              className="inline-flex items-center gap-3"
            >
              <span className="relative w-11 h-11 shrink-0">
                <Image
                  src="/hero-logo.png"
                  alt="Soulfit Fashions Logo"
                  fill
                  sizes="44px"
                  className="object-contain"
                />
              </span>
              <span className="flex flex-col text-left leading-none">
                <span className="font-serif text-2xl sm:text-3xl font-bold tracking-[0.2em] text-white">
                  SOULFIT
                </span>
                <span className="text-[10px] tracking-[0.28em] text-[#F3D27A] uppercase mt-1">
                  Fashions
                </span>
              </span>
            </a>
            <p className="mt-3 text-xs text-white/75 tracking-wide">
              Kanchipuram · Chennai · Bengaluru
            </p>
          </div>
        </div>

        {/* Structured Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-12 text-sm">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#F3D27A] uppercase mb-4">
              Shop
            </p>
            <ul className="space-y-2.5 text-white/80">
              <li>
                <a href="#try-the-look" className="hover:text-white transition-colors">
                  Try the Look
                </a>
              </li>
              <li>
                <a href="#pick-a-silk" className="hover:text-white transition-colors">
                  Silk Sarees
                </a>
              </li>
              <li>
                <a href="#the-rail" className="hover:text-white transition-colors">
                  Half Sarees & Blouses
                </a>
              </li>
              <li>
                <a href="#bridal-collection" className="hover:text-white transition-colors">
                  Bridal Collection
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#F3D27A] uppercase mb-4">
              Heritage
            </p>
            <ul className="space-y-2.5 text-white/80">
              <li>
                <a href="#top" className="hover:text-white transition-colors">
                  Our Looms
                </a>
              </li>
              <li>
                <a href="#the-loom" className="hover:text-white transition-colors">
                  Bespoke Three-Silk Weave
                </a>
              </li>
              <li>
                <a href="#pick-a-silk" className="hover:text-white transition-colors">
                  Pure Zari Certification
                </a>
              </li>
              <li>
                <a href="#bridal-collection" className="hover:text-white transition-colors">
                  Bridal Consultations
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#F3D27A] uppercase mb-4">
              Support
            </p>
            <ul className="space-y-2.5 text-white/80">
              <li>Silk Care & Storage</li>
              <li>Worldwide Insured Shipping</li>
              <li>Blouse Tailoring Guide</li>
              <li>Atelier Appointments</li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#F3D27A] uppercase mb-4">
              Flagship Atelier
            </p>
            <p className="text-white/80 leading-relaxed">
              14 Temple Tank Street,
              <br />
              Mylapore, Chennai 600004
              <br />
              Tue – Sun, 10:30 AM – 8:00 PM
            </p>
          </div>
        </div>

        {/* Quiet Copyright Strip */}
        <div className="pt-8 border-t border-[#E8CC8A]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8DFC8]/70">
          <p>© 2026 Soulfit Fashions. All rights reserved.</p>
          <p>Silk Mark Certified · Handloom Mark of India</p>
        </div>
      </div>
    </footer>
  );
}
