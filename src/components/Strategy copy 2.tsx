
type StrategyItem = {
  title: string;
  description?: string;
  image?: string;
  alt?: string;
};

const strategyItems: StrategyItem[] = [
  // Row 1 — Content | Image | Content | Image
  {
    title: "Search Advertising",
    description:
      "Capturing high-intent searches through carefully structured campaigns and relevant ad groups.",
  },
  {
    title: "Search Campaign Setup",
    image: "/ourstatergy%20(1).webp",
    alt: "Search advertising campaign strategy",
  },
  {
    title: "Performance Max",
    description:
      "Using automated campaign delivery to expand visibility and reach potential customers across Google's network.",
  },
  {
    title: "Campaign Deployment",
    image: "/ourstatergy%20(3).png",
    alt: "Campaign deployment",
  },

  // Row 2 — Image | Content | Image | Content
  {
    title: "Audience Acquisition",
    image: "/ourstatergy%20(2).png",
    alt: "Audience acquisition strategy",
  },
  {
    title: "Traffic Acquisition",
    description:
      "Combining search-led discovery with broader automated reach to attract relevant traffic.",
  },
  {
    title: "Conversion Tracking",
    image: "/ourstatergy%20(1).png",
    alt: "Conversion tracking",
  },
  {
    title: "Performance Analysis",
    description:
      "Measuring campaign outcomes, evaluating ad group results and identifying opportunities for optimisation.",
  },

  // Row 3 — Content | Image | Content | Image
  {
    title: "Campaign Optimisation",
    description:
      "Refining targeting, bidding and campaign structure to improve advertising efficiency.",
  },
  {
    title: "Performance Monitoring",
    image: "/ourstatergy%20(3).png",
    alt: "Campaign performance monitoring",
  },
  {
    title: "Results Measurement",
    description:
      "Reviewing clicks, CPC, CTR and conversions to assess campaign effectiveness.",
  },
  {
    title: "Campaign Insights",
    image: "/ourstatergy%20(2).png",
    alt: "Campaign reporting and insights",
  },
];

function StrategyContent({ item }: { item: StrategyItem }) {
  const words = (item.description ?? "").split(" ");
  const splitIndex = Math.ceil(words.length / 2);

  return (
    <article className="flex min-w-0 flex-col justify-center p-5 sm:p-6 lg:p-7">
      <span className="font-['Georgia',serif] text-lg italic text-[#82951f]">
        {item.title}
      </span>

      <h3 className="mt-3.5 text-[clamp(18px,1.5vw,25px)] font-semibold leading-[1.2] tracking-[-0.04em] text-[#101629]">
        {words.slice(0, splitIndex).join(" ")}
        <span className="text-[#3b3ff0]">
          {" "}
          {words.slice(splitIndex).join(" ")}
        </span>
      </h3>
    </article>
  );
}

function StrategyImage({ item }: { item: StrategyItem }) {
  return (
    <article className="group relative aspect-[5/3] min-w-0 overflow-hidden border-[6px] border-white bg-slate-100">
      <img
        src={item.image}
        alt={item.alt ?? ""}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
    </article>
  );
}


export default function Strategy() {
  return (
    <section
      id="strategy"
      aria-label="Campaign strategy"
      className="mt-3.5 py-16 text-[#101629] sm:py-20 lg:py-24"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {strategyItems.map((item, index) => {
          const row = Math.floor(index / 4);
          const column = index % 4;

          const isImage = [
            [false, true, false, true],
            [true, false, true, false],
            [false, true, false, true],
          ][row][column];

          return isImage ? (
            <StrategyImage key={index} item={item} />
          ) : (
            <StrategyContent key={index} item={item} />
          );
        })}
      </div>
    </section>
  );
}

