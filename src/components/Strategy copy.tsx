
type Solution = {
  title: string;
  image: string;
  alt: string;
};

const solutions: Solution[] = [
  {
    title: "Search Advertising",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85",
    alt: "Digital search and online advertising workspace",
  },
  {
    title: "Performance Max",
    image:
      "https://images.pexels.com/photos/95916/pexels-photo-95916.jpeg",
    alt: "Digital campaign analytics and performance dashboard",
  },
  {
    title: "Keyword Targeting",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85",
    alt: "Marketing analytics and keyword performance data",
  },
  {
    title: "Campaign Structure",
    image:
      "https://images.pexels.com/photos/7698812/pexels-photo-7698812.jpeg",
    alt: "Marketing team planning and campaign strategy",
  },
];

function ImageCard({ item }: { item: Solution }) {
  return (
    <article className="group relative aspect-[5/3] min-w-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
      <img
        src={item.image}
        alt={item.alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#101629]/80 via-[#101629]/10 to-transparent" />

      <h3 className="absolute bottom-4 left-4 right-3 text-lg font-semibold tracking-tight text-white sm:bottom-5 sm:left-5 sm:text-xl">
        {item.title}
      </h3>
    </article>
  );
}

function StrategyContent({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col justify-center py-5 pr-3 sm:py-7 sm:pr-5 p-5">
      <span className="font-['Georgia',serif] text-lg italic text-[#82951f]">
        {label}
      </span>

      <h3 className="mt-3.5 text-[clamp(27px,2.6vw,39px)] font-semibold leading-[1.13] tracking-[-0.045em] text-[#101629]">
        {children}
      </h3>
    </div>
  );
}

export default function Strategy() {
  return (
    <section
      id="strategy"
      aria-labelledby="strategy-title"
      className="mt-3.5 py-16 text-[#101629] sm:py-20 lg:py-24"
    >
      <div className="grid grid-cols-1 gap-1 md:grid-cols-2 lg:grid-cols-3">

        <div className="flex flex-col justify-center py-5 pr-3 sm:py-7 sm:pr-5">
          <span className="font-['Georgia',serif] text-lg italic text-[#82951f]">
            Our strategy
          </span>

          <h2
            id="strategy-title"
            className="mt-3.5 text-[clamp(29px,2.8vw,42px)] font-semibold leading-[1.1] tracking-[-0.045em]"
          >
            Reaching the right audience.
            <span className="text-[#3b3ff0]">
              {" "}Building visibility through focused advertising.
            </span>
          </h2>
        </div>

        <ImageCard item={solutions[0]} />
        <ImageCard item={solutions[1]} />
        <ImageCard item={solutions[2]} />
        <ImageCard item={solutions[3]} />

        <StrategyContent  label="Campaign focus ">
          Turning campaign insights.
          <span className="text-[#3b3ff0]">
            {" "}Driving engagement through measurable performance.
          </span>
        </StrategyContent>

      </div>
    </section>
  );
}
