
import { IMAGES } from "../../constants";
import { cardTitle, smallLabel } from "../../ui";

const heroCards = [
  {
    label: "CLIENT",
    title: "Cellar Maison",
    description: "Bespoke wine storage solutions.",
    style: "bg-[#f1f2f4] text-[#101629]",
  },
  {
    label: "INDUSTRY",
    title: "Luxury Wine Storage",
    description: "Custom cellars, wine rooms, walls and cabinets.",
    style: "bg-[#d6f55f] text-[#101629]",
  },
  {
    label: "ENGAGEMENT",
    title: "Performance Advertising",
    description: "Search and Performance Max campaigns.",
    style: "bg-[#dce8ff] text-[#172b55]",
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
      <div className="relative h-[75vh] min-h-[500px] max-h-[850px] overflow-hidden rounded-2xl">
        <img
          src={IMAGES.detail}
          alt="Luxury bespoke wine cellar interior"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/50 to-black/20" />

        <div className="absolute left-8 top-8 z-10">
          <div className="flex items-center gap-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 180 160"
              className="h-16 w-16 shrink-0"
              fill="none"
              aria-hidden="true"
            >
              <g
                stroke="#D6B56D"
                strokeWidth="8.5"
                strokeLinecap="butt"
                strokeLinejoin="round"
              >
                <path d="M70 108 C55.6 108 44 96.4 44 82 C44 67.6 55.6 53 70 53 C84.4 53 95 64.6 95 79 L95 108" />
                <path d="M95 79 C95 64.6 105.6 53 120 53 C134.4 53 147 67.6 147 82 L147 108" />
              </g>
            </svg>

            <span className="whitespace-nowrap font-body text-[15px] font-semibold uppercase leading-none tracking-[0.12em] text-[#D6B56D]">
              CELLAR MAISON
            </span>
          </div>

          <h1 className="mt-[-10px] font-heading text-[clamp(42px,5vw,72px)] font-bold uppercase leading-[1.02] tracking-[-0.055em] text-white">
            <span className="block">Bespoke Cellars,</span>
            <span className="block whitespace-nowrap">
              Beautifully
              <span className="pl-2 text-[#d6f55f]">Crafted.</span>
            </span>
          </h1>

          <p className="mt-6 max-w-[680px] text-lg leading-[1.65] text-white/95">
            A performance-led Google Ads strategy combining Search and
            Performance Max to capture high-intent demand, expand brand
            visibility and generate measurable conversions.
          </p>
        </div>

        <div
          aria-hidden="true"
          className="absolute bottom-8 left-12 z-10 flex h-24 w-24 items-center justify-center"
        >
          <div className="grid grid-cols-4 gap-1">
            {Array.from({ length: 12 }).map((_, i) => (
              <span
                key={i}
                className="h-5 w-5 rounded-full border border-[#d6f55f]/80 bg-[#d6f55f]/20"
              />
            ))}
          </div>

          <span className="absolute -top-2 right-5 h-6 w-3 rotate-45 rounded-full border border-[#d6f55f]" />
        </div>

        <div className="absolute right-4 top-1/2 z-20 origin-right -translate-y-1/2 rotate-90 rounded border border-[#101629]/10 bg-[#d6f55f] px-3 py-2 font-body text-[11px] font-bold uppercase leading-none tracking-[0.16em] text-[#101629]">
          Cellar Maison
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {heroCards.map((item) => (
          <div
            key={item.label}
            className={`${item.style} flex min-h-[145px] flex-col justify-between rounded-xl p-5 [clip-path:polygon(24px_0,100%_0,100%_calc(100%-24px),calc(100%-24px)_100%,0_100%,0_24px)]`}
          >
            <span className={`${smallLabel} text-current opacity-65`}>
              {item.label}
            </span>

            <div className="mt-5">
              <h2 className={`${cardTitle} text-current`}>
                {item.title}
              </h2>

              <p className="mt-1 text-base leading-[1.65] text-current opacity-75">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
