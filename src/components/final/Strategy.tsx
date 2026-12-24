
type StrategyItem = {
  title: string;
  description?: string;
  steps?: string[];
  image?: string;
  alt?: string;
};

const strategyItems: StrategyItem[] = [
  {
    title: "Search Advertising Framework",
    steps: [
      "Search Campaign Setup",
      "Ad Group Structuring",
      "Search Traffic Acquisition",
      "Conversion Measurement",
    ],
    image: "/SearchAdvertisingFramework.png",
    alt: "Search advertising framework",
  },
  {
    title: "Performance Max Framework",
    steps: [
      "Performance Max Campaign Deployment",
      "Automated Campaign Reach",
      "Traffic Acquisition",
      "Conversion Measurement",
    ],
    image: "/PerformanceMaxFramework.png",
    alt: "Performance Max framework",
  },
  {
    title: "Performance Monitoring Framework",
    steps: [
      "Campaign Performance Tracking",
      "Ad Group Analysis",
      "CPC Monitoring",
      "Conversion Evaluation",
    ],
    image: "/PerformanceMonitoringFramework.png",
    alt: "Performance monitoring framework",
  },
];

// White introductory tile
function StrategyIntro() {
  return (
    <article className="relative col-span-2 flex h-full min-h-[300px] flex-col justify-between overflow-hidden  px-8 py-8 lg:px-10 lg:py-9">
      {/* Decorative accent */}
      <div className="pointer-events-none absolute -right-16 -top-40 h-80 w-80 opacity-[0.09]">
        <div className="absolute inset-0 rounded-full border border-[#d6f55f]" />
        <div className="absolute inset-6 rounded-full border border-[#d6f55f]" />
        <div className="absolute inset-12 rounded-full border border-[#d6f55f]" />
        <div className="absolute inset-[72px] rounded-full border border-[#d6f55f]" />
        <div className="absolute inset-24 rounded-full border border-[#d6f55f]" />
        <div className="absolute inset-[120px] rounded-full border border-[#d6f55f]" />
        <div className="absolute inset-36 rounded-full border border-[#d6f55f]" />
      </div>


      <div className="pointer-events-none absolute -left-16 -bottom-10 h-40 w-40 opacity-[0.09]">
        <div className="absolute inset-0 rounded-full border border-[#d6f55f]" />
        <div className="absolute inset-6 rounded-full border border-[#d6f55f]" />
        <div className="absolute inset-12 rounded-full border border-[#d6f55f]" />
        <div className="absolute inset-[72px] rounded-full border border-[#d6f55f]" />
        <div className="absolute inset-24 rounded-full border border-[#d6f55f]" />
        <div className="absolute inset-[120px] rounded-full border border-[#d6f55f]" />
        <div className="absolute inset-36 rounded-full border border-[#d6f55f]" />
      </div>
      {/* Section identifier */}


      {/* Main content */}
      <div className="relative mt-5 max-w-3xl">
        <h3 className="font-heading text-3xl font-semibold leading-[1.12] tracking-[-0.045em] text-white md:text-4xl">
          A structured approach <br /> to
          <span className="text-[#d6f55f]"> digital advertising.</span>
        </h3>

        <p className="mt-5 max-w-2xl text-base leading-[1.7] text-white/70 md:text-lg">
          From campaign planning and audience targeting to performance
          optimisation, every stage is designed to attract relevant
          traffic and drive measurable conversions.
        </p>
      </div>

      {/* Bottom marker */}
      <div className="relative  flex items-center justify-between border-t border-white/15 pt-4">
        <span className="text-xs font-medium uppercase tracking-[0.16em] text-white/45">
          Strategy · Execution · Growth
        </span>

      </div>
    </article>
  );
}

// Text-based strategy tile
function StrategyContent({
  item,
  index,
}: {
  item: StrategyItem;
  index: number;
}) {
  const steps = item.steps ?? [];

  return (
    <article className="relative flex h-full min-w-0 flex-col justify-center overflow-hidden rounded-md bg-[#20284048] p-5">
      {/* Background number */}
      <div className="pointer-events-none absolute -right-5 -bottom-0 select-none font-heading text-[180px] font-bold leading-none tracking-[-0.12em] text-white/[0.035]">
        {String(index + 1).padStart(2, "0")}
      </div>

      <h3 className="relative font-heading text-xl font-semibold leading-tight tracking-[-0.025em] text-gray-200">
        {item.title}
      </h3>

      {steps.length > 0 && (
        <div className="relative mt-5 flex flex-col">
          {steps.map((step, index) => (
            <div key={step}>
              <div className="flex items-center gap-5">
                <span className="h-2.5 w-2.5 shrink-0 bg-[#d6f55f]" />

                <span className="text-lg font-medium leading-snug text-gray-400">
                  {step}
                </span>
              </div>

              {index !== steps.length - 1 && (
                <div className="relative ml-1 h-5 w-5 border-b border-l border-[#d6f55f]/70" />
              )}
            </div>
          ))}
        </div>
      )}
    </article>
  );
}
// Image-based strategy tile
function StrategyImage({ item }: { item: StrategyItem }) {
  return (
    <article className="group relative h-full min-w-0 overflow-hidden">
      <div className="relative h-full  w-full overflow-hidden rounded-lg bg-[#000719]">
        <img
          src={item.image}
          alt={item.alt ?? ""}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-contain "
        />

      </div>
    </article>
  );
}

export default function Strategy() {
  const [search, performanceMax, monitoring] = strategyItems;

  return (
    <section
      id="strategy"
      aria-labelledby="strategy-title"
      className="relative"
    >
      {/* Section label */}
      <div className="flex justify-end">
        <h2
          id="strategy-title"
          className="whitespace-nowrap [clip-path:polygon(32px_0,100%_0,100%_100%,0_100%,0_50px)] rounded-tr-xl bg-navy px-6 pl-12 pt-3 text-xl uppercase tracking-[0.10em] text-[#d6f55f]"
        >
          Campaign Strategy
        </h2>
      </div>

      {/* Ladder layout */}

      <div className="relative overflow-hidden rounded-xl rounded-tr-none bg-[#101629]">
        <div className="grid grid-cols-4 grid-rows-2 gap-2 p-3">
          {/* Row 1 - Intro (unchanged) */}
          <div className="col-span-2">
            <StrategyIntro />
          </div>

          {/* Row 1 - Search Advertising */}
          <div className="relative col-span-2 grid h-full grid-cols-2 gap-0 overflow-hidden rounded-md border border-dashed border-gray-600 p-1.5">
            <div className="min-w-0 overflow-hidden pr-3">
              <StrategyContent item={search} index={0} />
            </div>

            <div className="min-w-0 overflow-hidden border-l border-gray-600/50 pl-3">
              <StrategyImage item={search} />
            </div>

            <div className="pointer-events-none absolute inset-y-2 left-1/2 z-20 flex -translate-x-1/2 flex-col justify-around">
              {Array.from({ length: 20 }).map((_, index) => (
                <span
                  key={index}
                  className="h-2 w-3 rounded-t-full border-2 border-b-0 border-gray-800 bg-[#101629]"
                />
              ))}
            </div>
          </div>

          {/* Row 2 - Performance Max */}
          <div className="relative col-span-2 grid h-full grid-cols-2 gap-0 overflow-hidden rounded-md border border-dashed border-gray-600 p-1.5">
            <div className="min-w-0 overflow-hidden pr-3">
              <StrategyImage item={performanceMax} />
            </div>

            <div className="min-w-0 overflow-hidden border-l border-gray-600/50 pl-3">
              <StrategyContent item={performanceMax} index={1} />
            </div>

            <div className="pointer-events-none absolute inset-y-2 left-1/2 z-20 flex -translate-x-1/2 flex-col justify-around">
              {Array.from({ length: 20 }).map((_, index) => (
                <span
                  key={index}
                  className="h-2 w-3 rounded-t-full border-2 border-b-0 border-gray-800 bg-[#101629]"
                />
              ))}
            </div>
          </div>

          {/* Row 2 - Performance Monitoring */}
          <div className="relative col-span-2 grid h-full grid-cols-2 gap-0 overflow-hidden rounded-md border border-dashed border-gray-600 p-1.5">
            <div className="min-w-0 overflow-hidden pr-3">
              <StrategyImage item={monitoring} />
            </div>

            <div className="min-w-0 overflow-hidden border-l border-gray-600/50 pl-3">
              <StrategyContent item={monitoring} index={2} />
            </div>

            <div className="pointer-events-none absolute inset-y-2 left-1/2 z-20 flex -translate-x-1/2 flex-col justify-around">
              {Array.from({ length: 20 }).map((_, index) => (
                <span
                  key={index}
                  className="h-2 w-3 rounded-t-full border-2 border-b-0 border-gray-800 bg-[#101629]"
                />
              ))}
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
