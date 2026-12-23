
type StrategyItem = {
  title: string;
  description?: string;
  image?: string;
  alt?: string;
};

const strategyItems: StrategyItem[] = [
  {
    title: "Search Advertising",
    description:
      "Capturing high-intent searches from customers actively looking for bespoke wine cellars, custom wine rooms and premium wine storage solutions.",
  },
  {
    title: "Campaign Research",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1800&q=90",
    alt: "Premium wine collection representing luxury wine cellar market research",
  },
  {
    title: "Performance Max",
    description:
      "Expanding campaign reach across Google's advertising network through automated placements, audience signals and conversion-focused optimisation.",
  },
  {
    title: "Campaign Deployment",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90",
    alt: "Luxury interior representing premium wine room advertising campaigns",
  },
  {
    title: "Audience Targeting",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90",
    alt: "Luxury residential interior representing premium homeowner audiences",
  },
  {
    title: "Traffic Acquisition",
    description:
      "Driving qualified visitors to Cellar Maison through relevant search queries and targeted advertising placements aligned with customer interests.",
  },
  {
    title: "Conversion Tracking",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1800&q=90",
    alt: "Digital advertising analytics and conversion performance dashboard",
  },
  {
    title: "Performance Optimisation",
    description:
      "Evaluating campaign data, monitoring key performance indicators and refining advertising activity to improve lead generation and advertising efficiency.",
  },
];

// Text-based strategy tile
function StrategyContent({ item }: { item: StrategyItem }) {
  return (
    <article className="flex h-full min-w-0 flex-col justify-center overflow-hidden rounded-md bg-[#20284048] px-6 py-10">
      <h3 className="font-heading text-xl font-semibold leading-tight tracking-[-0.025em] text-[#d6f55f]">
        {item.title}
      </h3>

      <p className="mt-3 text-lg font-normal leading-[1.5] text-white/75">
        {item.description}
      </p>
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
  const firstRow = strategyItems.slice(0, 4);
  const secondRow = strategyItems.slice(4, 8);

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
