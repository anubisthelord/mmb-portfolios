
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
  },
  {
    title: "Campaign Research",
    image:
      "/SearchAdvertisingFramework.png",

  },
  {
    title: "Performance Max Framework",
    steps: [
      "Performance Max Campaign Deployment",
      "Automated Campaign Reach",
      "Traffic Acquisition",
      "Conversion Measurement",
    ],
  },

  {
    title: "Audience Targeting",
    image:
      "/PerformanceMonitoringFramework.png",

  },
  {
    title: "Performance Monitoring Framework",
    steps: [
      "Campaign Performance Tracking",
      "Ad Group Analysis",
      "CPC Monitoring",
      "Conversion Evaluation",
    ],
  },
  {
    title: "Conversion Tracking",
    image:
      "/PerformanceMaxFramework.png",

  },

];

// Text-based strategy tile
function StrategyContent({ item }: { item: StrategyItem }) {
  return (
    <article className="flex h-full min-w-0 flex-col justify-center overflow-hidden rounded-md bg-[#20284048] px-6 py-8">
      <h3 className="font-heading text-xl font-semibold leading-tight tracking-[-0.025em] text-[#d6f55f]">
        {item.title}
      </h3>

      {item.steps && (
        <div className="mt-5 flex flex-col">
          {item.steps.map((step, index) => (
            <div key={step}>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 shrink-0 bg-[#d6f55f]" />

                <span className="text-lg font-medium leading-snug text-white/80">
                  {step}
                </span>
              </div>

              {index !== item.steps!.length - 1 && (
                <div className="relative ml-1 h-5 w-5 border-l border-b border-[#d6f55f]/70" />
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
      <div className="relative h-full min-h-[220px] w-full overflow-hidden rounded-lg bg-[#202840]">
        <img
          src={item.image}
          alt={item.alt ?? ""}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />

        {/* Subtle image overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101629]/85 via-[#101629]/10 to-transparent" />

        {/* Image title */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
          <h3 className="font-heading text-xl font-semibold leading-tight tracking-[-0.025em] text-white">
            {item.title}
          </h3>
        </div>
      </div>
    </article>
  );
}

export default function Strategy() {
  const firstRow = strategyItems.slice(0, 3);
  const secondRow = strategyItems.slice(3, 6);

  return (
    <section
      id="strategy"
      aria-labelledby="strategy-title"
      className="relative"
    >
      {/* Top-right section label */}
      <div className="flex justify-end">
        <h2
          id="strategy-title"
          className="whitespace-nowrap [clip-path:polygon(32px_0,100%_0,100%_100%,0_100%,0_50px)] rounded-tr-xl bg-navy px-6 pl-12 pt-3 text-xl uppercase tracking-[0.10em] text-[#d6f55f]"
        >
          Campaign Strategy
        </h2>
      </div>

      {/* Strategy grid */}
      <div className="relative flex overflow-hidden rounded-xl rounded-tr-none bg-[#101629]">
        <div className="relative min-w-0 flex-1 p-5">
          <div className="grid grid-cols-4 auto-rows-[300px] gap-2">
            {/* First row: Content | Image | Content | Image */}
            {firstRow.map((item, index) =>
              index % 2 === 1 ? (
                <StrategyImage key={item.title} item={item} />
              ) : (
                <StrategyContent key={item.title} item={item} />
              )
            )}

            {/* Second row: Image | Content | Image | Content */}
            {secondRow.map((item, index) =>
              index % 2 === 0 ? (
                <StrategyImage key={item.title} item={item} />
              ) : (
                <StrategyContent key={item.title} item={item} />
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
