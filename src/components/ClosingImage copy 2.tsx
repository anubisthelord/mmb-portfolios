import { sectionTitle } from "../ui";

type GalleryItem = {
  image: string;
  alt: string;
  rotation: string;
  height: string;
};

const galleryItems: GalleryItem[] = [
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/6747c7d62557a793038f7155_Classic%20oak%20wine%20room%20by%20Cellar%20Maison.avif",
    alt: "Classic oak wine room",
    rotation: "-rotate-2",
    height: "h-[220px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/6747c7a31e3d8a0d633add2c_Cellar%20Maison%20Under%20stair%20Wine%20Storage%20Corner%20Surrey.avif",
    alt: "Under stair wine storage",
    rotation: "rotate-2",
    height: "h-[175px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/66847f6f1dcef634bee3cafb_Hutton%20croft-3.avif",
    alt: "Bespoke wine cellar interior",
    rotation: "-rotate-2",
    height: "h-[205px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/6935018069fb40540cc78aab_woldingham-wine-room-configurable-wine-rack-LINEAR-style%20%284%29.jpg",
    alt: "Linear wine racking",
    rotation: "rotate-2",
    height: "h-[225px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/6747c6c9b9a3abee50d73154_Wine%20Wall%20London%20SW11%20001.avif",
    alt: "Bespoke wine wall",
    rotation: "-rotate-2",
    height: "h-[180px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/66847f6f1dcef634bee3caf8_Downing%201.avif",
    alt: "Luxury wine storage",
    rotation: "rotate-2",
    height: "h-[210px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/672ac6d6645fb9e882f2d4fb_Parkhill_low%201K9A9509.avif",
    alt: "Premium wine display",
    rotation: "-rotate-2",
    height: "h-[175px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/681be6888a7bf26a7eecccb4_photo%20%284%29.jpeg",
    alt: "Bespoke wine cellar project",
    rotation: "rotate-2",
    height: "h-[220px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/6747c7d62557a793038f7155_Classic%20oak%20wine%20room%20by%20Cellar%20Maison.avif",
    alt: "Oak wine cellar design",
    rotation: "rotate-2",
    height: "h-[195px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/6747c6c9b9a3abee50d73154_Wine%20Wall%20London%20SW11%20001.avif",
    alt: "Contemporary wine wall",
    rotation: "-rotate-2",
    height: "h-[220px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/672ac6d6645fb9e882f2d4fb_Parkhill_low%201K9A9509.avif",
    alt: "Luxury wine display installation",
    rotation: "rotate-2",
    height: "h-[180px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/681be6888a7bf26a7eecccb4_photo%20%284%29.jpeg",
    alt: "Custom wine cellar craftsmanship",
    rotation: "-rotate-2",
    height: "h-[210px]",
  },
];

export default function ClosingImage() {
  return (
    <section
      id="gallery"
      aria-label="Cellar Maison project gallery"
      className="relative py-8"
    >
      <div
        className="relative mt-6 isolate overflow-hidden pt-16 border-8 border-gray-100"
        style={{
          backgroundImage: "url('/whitewall.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Entire heading black */}
        <h2 className={`${sectionTitle} !text-center  p-4 bg-navy border-4 [clip-path:polygon(36px_0,100%_0,100%_100%,0_100%,0_36px)] px-12 border-white w-fit  mx-auto text-white`}>
          A closer look at exceptional craftsmanship.
        </h2>

        {/* 12 framed images */}
        <div className="relative mx-auto grid  grid-cols-6 items-center gap-5 px-8 py-12 max-lg:grid-cols-3 max-md:grid-cols-2 ">
          {galleryItems.map((item, index) => (
            <article
              key={`${item.alt}-${index}`}
              className={`group relative mx-auto w-full max-w-[245px] ${item.rotation} transition-all duration-500 hover:z-20 hover:rotate-0 hover:scale-105`}
              style={{
                transform: `translateY(${[12, -10, 16, -6, -12, 10, -8, 14, -5, 12, -14, 7][index]
                  }px)`,
              }}
            >
              {/* White picture frame */}
              <div className="relative border-4 border-white bg-white p-[3px] shadow-[0_8px_18px_rgba(0,0,0,0.22),0_2px_5px_rgba(0,0,0,0.12)]">

                {/* Center pin */}
                <div className="absolute -top-[11px] left-1/2 z-20 h-5 w-5 -translate-x-1/2 rounded-full border border-[#b8b8b8] bg-gradient-to-br from-white via-gray-200 to-gray-400 shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
                  <div className="absolute left-[4px] top-[3px] h-1.5 w-1.5 rounded-full bg-white/90" />
                </div>

                {/* White inner mount */}
                <div className="bg-white">
                  <div
                    className={`relative w-full overflow-hidden ${item.height} max-sm:!h-[145px]`}
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}