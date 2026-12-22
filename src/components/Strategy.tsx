
type StrategyItem = {
  title: string;
  description?: string;
  image?: string;
  alt?: string;
};

const strategyItems: StrategyItem[] = [
  // ROW 1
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

  // ROW 2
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

function StrategyContent({ item }: { item: StrategyItem }) {
  const words = (item.description ?? "").split(" ");
  const splitIndex = Math.ceil(words.length / 2);

  return (
    <article className="flex h-full min-w-0 flex-col justify-center overflow-hidden border border-white/[0.07] bg-[#191f32] p-6 [clip-path:polygon(12px_0,calc(100%-12px)_0,100%_12px,100%_calc(100%-12px),calc(100%-12px)_100%,12px_100%,0_calc(100%-12px),0_12px)] transition-colors duration-300 hover:bg-[#202840] sm:p-7 lg:p-8">
      <span className="font-['Georgia',serif] text-lg italic text-[#d6f55f]">
        {item.title}
      </span>

      <h3 className="mt-4 text-2xl leading-tight tracking-[-0.045em] text-white">
        {words.slice(0, splitIndex).join(" ")}
        <span className="text-[#8295ff]">
          {" "}
          {words.slice(splitIndex).join(" ")}
        </span>
      </h3>
    </article>
  );
}

function StrategyImage({ item }: { item: StrategyItem }) {
  return (
    <article className="group relative h-full min-w-0 overflow-hidden border border-white/[0.07] bg-[#191f32] p-2 [clip-path:polygon(12px_0,calc(100%-12px)_0,100%_12px,100%_calc(100%-12px),calc(100%-12px)_100%,12px_100%,0_calc(100%-12px),0_12px)]">
      <div className="relative h-full min-h-[180px] w-full overflow-hidden rounded-xl">
        <img
          src={item.image}
          alt={item.alt ?? ""}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full rounded-xl object-cover"
        />

        <div className="pointer-events-none absolute inset-0 bg-black/10 transition-colors duration-500 group-hover:bg-transparent" />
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
      aria-label="Campaign strategy"
      className="relative"
    >
      {/* Section heading */}
      <div className="relative z-10 flex justify-end">
        <div className="flex w-fit items-center justify-center bg-[#101629] px-6 py-3 pl-12 [clip-path:polygon(20px_0,calc(100%-12px)_0,100%_12px,100%_100%,12px_100%,0_calc(100%-0px))]">
          <span className=" whitespace-nowrap text-2xl font-semibold uppercase tracking-tight text-gray-400">
            Campaign Strategy Overview
          </span>
        </div>
      </div>

      {/* Strategy grid */}
      <div className="relative -mt-px overflow-hidden rounded-3xl rounded-tr-none bg-[#101629] p-5">
        <div className="flex flex-col gap-0">

          {/* First row: Content | Image | Content | Image */}
          <div className="grid grid-cols-1 items-stretch gap-0 sm:grid-cols-2 lg:grid-cols-4">
            {firstRow.map((item, index) => {
              const isImage = index % 2 === 1;

              return isImage ? (
                <StrategyImage key={item.title} item={item} />
              ) : (
                <StrategyContent key={item.title} item={item} />
              );
            })}
          </div>

          {/* Second row: Image | Content | Image | Content */}
          <div className="grid grid-cols-1 items-stretch gap-0 sm:grid-cols-2 lg:grid-cols-4">
            {secondRow.map((item, index) => {
              const isImage = index % 2 === 0;

              return isImage ? (
                <StrategyImage key={item.title} item={item} />
              ) : (
                <StrategyContent key={item.title} item={item} />
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
