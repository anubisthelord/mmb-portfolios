
import { IMAGES } from "../constants";

const heroCards = [
  {
    label: "CLIENT",
    title: "Cellar Maison",
    description: "Bespoke wine storage solutions.",
    style: "bg-white text-[#101629]",
  },
  {
    label: "INDUSTRY",
    title: "Wine Cellar Design",
    description: "Custom cellars, wine rooms, walls and cabinets.",
    style: "bg-[#d6f55f] text-[#101629]",
  },
  {
    label: "ENGAGEMENT",
    title: "Performance Advertising",
    description: "Search and Performance Max campaigns.",
    style: "bg-[#17213b] text-white",
  },
  {
    label: "PLATFORM",
    title: "Google Ads",
    description: "Conversion tracking across both formats.",
    style: "bg-[#3b3ff0] text-white",
  },
];

export default function Hero() {
  return (
    <section className="space-y-5">
      {/* Hero */}
      <div className="grid grid-cols-12 items-stretch gap-8 max-md:grid-cols-1 max-md:gap-5">



        {/* Right Image */}
        <div className="relative col-span-12 h-[75vh] min-h-[500px] max-h-[850px] overflow-hidden rounded-2xl max-lg:col-span-7 max-md:col-span-1 max-md:h-[55vh] max-md:min-h-[360px]">

          <img
            src={IMAGES.hero}
            alt="Luxury bespoke wine cellar interior"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Large Editorial Typography */}
          <div className="absolute left-8 top-8 z-10 max-sm:left-5 max-sm:top-5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/80">
              The Art of Wine Storage
            </span>

            <h2 className="mt-3 text-[clamp(2.5rem,5vw,5.5rem)] font-semibold uppercase leading-[0.82] tracking-[-0.08em] text-white">
              Crafted
              <br />
              to <span className="text-[#d6f55f]">Preserve.</span>
            </h2>

            <p className="mt-7 max-w-[560px] text-base leading-[1.25] text-white">
              A focused Google Ads strategy combining Search and Performance
              Max campaigns to increase visibility, attract relevant
              audiences and drive measurable conversions.
            </p>
          </div>

          {/* Prominent Circular Brand Seal */}

          <div className="absolute bottom-10 left-8 z-20 h-36 w-36 rotate-[-8deg] rounded-full border border-[#A98A60] bg-[#172B25] text-[#D6C09A] max-sm:bottom-6 max-sm:left-5 max-sm:h-28 max-sm:w-28">
            <svg viewBox="0 0 200 200" className="h-full w-full" fill="none">
              <defs>
                <path id="stampTop" d="M 27,100 A 73,73 0 0,1 173,100" />
                <path id="stampBottom" d="M 173,100 A 73,73 0 0,1 27,100" />
              </defs>

              <circle cx="100" cy="100" r="94" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="100" cy="100" r="86" stroke="currentColor" strokeWidth="0.7" />

              {/* Top curved text */}
              <text fill="currentColor" fontSize="9" fontWeight="600" letterSpacing="2">
                <textPath href="#stampTop" startOffset="50%" textAnchor="middle">
                  AUTHENTIC • BESPOKE
                </textPath>
              </text>

              {/* Centered logo and brand content */}
              <g transform="translate(100 91)">
                <g transform="translate(-39 -29) scale(0.28)">
                  <path
                    d="M68 130 C30 130 10 105 10 70 C10 32 35 8 68 8 C101 8 126 32 126 70 L126 130 M126 70 C126 32 151 8 184 8 C217 8 242 32 242 70 L242 130"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                </g>

                <text
                  x="0"
                  y="23"
                  textAnchor="middle"
                  fill="currentColor"
                  fontSize="12"
                  fontWeight="700"
                  letterSpacing="1.1"
                >
                  CELLAR MAISON
                </text>
              </g>

              {/* Bottom curved text */}
              <text fill="currentColor" fontSize="11" fontWeight="600" letterSpacing="1.4">
                <textPath href="#stampBottom" startOffset="50%" textAnchor="middle">
                  WINE CELLAR DESIGN • EST.
                </textPath>
              </text>
            </svg>
          </div>

          {/* Decorative Grape Motif */}
          <div className="absolute bottom-12 left-52 z-10 flex h-24 w-24 items-center justify-center max-sm:hidden">
            <div className="grid grid-cols-3 gap-1">
              {Array.from({ length: 9 }).map((_, i) => (
                <span
                  key={i}
                  className="h-5 w-5 rounded-full border border-[#d6f55f]/80 bg-[#d6f55f]/20"
                />
              ))}
            </div>
            <span className="absolute -top-2 right-5 h-6 w-3 rotate-45 rounded-full border border-[#d6f55f]" />
          </div>

          {/* Oversized Side Typography */}
          <div className="absolute bottom-8 right-16 z-10 max-sm:right-12">
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/80">
              Bespoke Collection
            </span>
            <p className="mt-1 text-right text-2xl font-semibold uppercase tracking-[-0.06em] text-white">
              01 / 01
            </p>
          </div>

          {/* Vertical Brand Badge */}
          <div className="absolute right-4 top-1/2 z-20 origin-right -translate-y-1/2 rotate-90 rounded border border-[#101629]/10 bg-[#d6f55f] px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#101629]">
            Cellar Maison
          </div>

        </div>

      </div>

      {/* Information Cards */}
      <div className="grid grid-cols-4 gap-3 max-lg:grid-cols-2 max-sm:grid-cols-1">
        {heroCards.map((item) => (
          <div
            key={item.label}
            className={`${item.style} flex min-h-[145px] flex-col justify-between rounded-xl p-5`}
          >
            <span className="text-xs font-semibold tracking-[0.16em] opacity-65">
              {item.label}
            </span>

            <div className="mt-7">
              <h2 className="text-lg font-semibold leading-tight">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-5 opacity-75">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
