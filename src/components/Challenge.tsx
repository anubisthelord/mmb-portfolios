
import {
  card,
  cardTitle,
  headRow,
  sectionTitle,
  statBase,
} from "../ui";

const items = [
  {
    index: "01",
    title: "Relevant audience acquisition",
    text: "Reach people interested in bespoke wine storage and cellar design.",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=85",
  },
  {
    index: "02",
    title: "Search demand capture",
    text: "Connect with users actively searching for relevant solutions.",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=85",
  },
  {
    index: "03",
    title: "Multi-campaign advertising",
    text: "Combine Search and Performance Max to extend advertising reach.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=85",
  },
  {
    index: "04",
    title: "Conversion measurement",
    text: "Monitor campaign expenditure, clicks, and conversion activity.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=85",
  },
];

export default function Challenge() {
  return (
    <section
      id="challenge"
      aria-labelledby="challenge-title"
      className="pb-[72px] pt-5"
    >
      <div className={`${headRow} mb-7`}>
        <div>
        <span className="font-['Georgia',serif] text-lg italic text-blue">The challenge</span>
          <h2 id="challenge-title" className={sectionTitle}>
            Reaching the right audience in a specialist market.
          </h2>
        </div>

        <p className="max-w-[420px] justify-self-end  leading-[1.65] text-body max-lg:justify-self-start">
          For a high-consideration offering, reaching potential customers at
          the right stage of their buying journey is essential.
        </p>
      </div>

      <div className="grid grid-cols-4 gap-3.5 max-lg:grid-cols-2 ">
        {items.map((item) => (
          <article
            key={item.index}
            className={`${card} ${statBase} group  overflow-hidden rounded-xl !p-3`}
          >
            {/* Rounded image */}
            <div className="relative h-[185px] overflow-hidden rounded-lg">
              <img
                src={item.image}
                alt=""
                loading="lazy"
                className="h-full w-full  object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <span className="absolute left-3 top-3 grid size-6 place-items-center rounded bg-white/95 text-xs font-semibold text-ink shadow-sm">
                {item.index}
              </span>
            </div>

            {/* Content */}
            <div className="px-2 p-2">
              <h3 className={cardTitle}>{item.title}</h3>
              <p className="mt-2 text-sm leading-[1.6] text-body">
                {item.text}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
