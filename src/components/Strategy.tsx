
type Solution = {
  title: string;
  image: string;
};

const solutions: Solution[] = [
  {
    title: "Search Advertising",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=85",
  },
  {
    title: "Performance Max",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=85",
  },
  {
    title: "Keyword Targeting",
    image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=900&q=85",
  },
  {
    title: "Campaign Structure",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&q=85",
  },
];

function ImageCard({ item }: { item: Solution }) {
  return (
    <article className="group relative aspect-[5/3] overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#101629]/85 to-transparent" />

      <h3 className="absolute bottom-4 left-4 right-3 text-lg font-semibold text-white">
        {item.title}
      </h3>
    </article>
  );
}

export default function Strategy() {
  return (
    <section
      id="strategy"
      aria-labelledby="strategy-title"
      className="mt-3.5 py-24 text-[#101629]"
    >
      <div className="grid grid-cols-3 gap-4 max-md:grid-cols-2 max-sm:grid-cols-1">

        {/* First row - content */}
        <div className="flex flex-col justify-center py-6 pr-5">
          <span className="font-['Georgia',serif] text-lg italic text-[#82951f]">
            Our strategy
          </span>

          <h2
            id="strategy-title"
            className="mt-3.5 text-[clamp(28px,2.8vw,40px)] font-semibold leading-[1.1] tracking-[-0.04em]"
          >
            Reaching the right audience.
            <span className="text-blue">
              {" "}Building visibility through focused advertising.
            </span>
          </h2>
        </div>

        {/* First row - images */}
        <ImageCard item={solutions[0]} />
        <ImageCard item={solutions[1]} />

        {/* Second row - images */}
        <ImageCard item={solutions[2]} />
        <ImageCard item={solutions[3]} />

        {/* Second row - content */}
        <div className="flex flex-col justify-center py-6 pr-5">
          <span className="font-['Georgia',serif] text-lg italic text-[#82951f]">
            Campaign focus
          </span>

          <h3 className="mt-3.5 text-[clamp(28px,2.8vw,40px)] font-semibold leading-[1.1] tracking-[-0.04em]">
            Turning campaign insights.
            <span className="text-blue">
              {" "}Driving engagement through measurable performance.
            </span>
          </h3>
        </div>

      </div>
    </section>
  );
}
