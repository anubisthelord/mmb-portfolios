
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
    title: "Luxury Wine Storage",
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
            src={IMAGES.detail}
            alt="Luxury bespoke wine cellar interior"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Dark background overlay */}
          <div className="absolute inset-0 z-[1] bg-gradient-to-br from-black/80 via-black/60 to-black/20" />

          {/* Optional gradient for better text readability */}

          {/* Large Editorial Typography */}
          <div className="absolute left-8 top-8 z-10 max-sm:left-5 max-sm:top-5">
  <div className="z-20 flex items-center gap-0 rounded-md">
    {/* CM Logo */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 180 160"
      className="h-16 w-16 shrink-0"
      fill="none"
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

    {/* Brand Name */}
    <span className="whitespace-nowrap text-lg font-semibold uppercase tracking-[0.12em] text-[#D6B56D]">
      CELLAR MAISON
    </span>
  </div>

  <h2 className="mt-[-10px] text-6xl font-semibold uppercase leading-[1.15] tracking-[-0.08em] text-white">
    Bespoke
    Cellars,
    <br />
    Beautifully
    <span className="pl-2 text-[#d6f55f]">Crafted.</span>
  </h2>

  <p className="mt-7 max-w-[560px] text-md leading-normal text-white">
    A performance-led Google Ads strategy combining Search and Performance Max to capture high-intent demand, expand brand visibility and generate measurable conversions.
  </p>
</div>

          {/* Prominent Circular Brand Seal */}



          {/* Decorative Grape Motif */}
          <div className="absolute bottom-8 left-12 z-10 flex h-24 w-24 items-center justify-center max-sm:hidden">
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

          {/* Oversized Side Typography */}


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
            className={`${item.style} [clip-path:polygon(24px_0,100%_0,100%_calc(100%-24px),calc(100%-24px)_100%,0_100%,0_24px)] flex min-h-[145px] flex-col justify-between rounded-xl p-5`}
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
