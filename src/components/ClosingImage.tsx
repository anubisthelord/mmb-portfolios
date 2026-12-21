
import { IMAGES } from "../constants";

const galleryImages = [
  {
    src: IMAGES.closing,
    alt: "Bespoke wine cellar installation",
    height: "h-[340px]",
    width: "flex-[1.2]",
  },
  {
    src: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=90",
    alt: "Wine collection",
    height: "h-[250px]",
    width: "flex-1",
  },
  {
    src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=90",
    alt: "Wine tasting space",
    height: "h-[310px]",
    width: "flex-1",
  },
  {
    src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=90",
    alt: "Luxury entertaining space",
    height: "h-[240px]",
    width: "flex-1",
  },
  {
    src: "https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?auto=format&fit=crop&w=900&q=90",
    alt: "Wine bottles on display",
    height: "h-[330px]",
    width: "flex-1",
  },
  {
    src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=90",
    alt: "Wine cellar atmosphere",
    height: "h-[255px]",
    width: "flex-1",
  },
];

export default function ClosingImage() {
  return (
    <section
      aria-label="Cellar Maison project gallery"
      className="mt-14 overflow-hidden pb-5"
    >
      {/* Gallery heading */}
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue">
            Project gallery
          </p>

          <h2 className="mt-2 text-[clamp(26px,3vw,38px)] font-semibold leading-tight tracking-[-0.045em] text-ink">
            A closer look at Cellar Maison.
          </h2>
        </div>

        <span className="pb-1 text-sm text-muted max-md:hidden">
          Bespoke wine storage
        </span>
      </div>

      {/* Zigzag gallery */}
      <div className="grid grid-cols-6 items-start gap-3 max-lg:grid-cols-3 max-md:grid-cols-2 max-[390px]:gap-2">
        {galleryImages.map((item, index) => (
          <div
            key={item.alt}
            className={`group relative min-w-0 overflow-hidden rounded-[19px] bg-[#edf0f4] ${item.width} ${
              item.height
            } ${
              index % 2 === 1 ? "mt-14" : "mt-0"
            } max-lg:mt-0 max-lg:h-[260px] max-md:h-[220px]`}
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
