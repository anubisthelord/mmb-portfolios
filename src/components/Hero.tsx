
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
          <div className="absolute inset-0 z-[1] bg-black/40" />

          {/* Optional gradient for better text readability */}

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
              A performance-led Google Ads strategy combining Search and Performance Max to capture high-intent demand, expand brand visibility and generate measurable conversions.
            </p>
          </div>

          {/* Prominent Circular Brand Seal */}

      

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
