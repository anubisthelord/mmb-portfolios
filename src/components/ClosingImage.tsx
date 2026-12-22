
import { sectionTitle } from "../ui";

type GalleryItem = {
  image: string;
  alt: string;
  height: string;
};

const galleryItems: GalleryItem[] = [
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/6747c7d62557a793038f7155_Classic%20oak%20wine%20room%20by%20Cellar%20Maison.avif",
    alt: "Classic oak wine room",
    height: "h-[360px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/6747c7a31e3d8a0d633add2c_Cellar%20Maison%20Under%20stair%20Wine%20Storage%20Corner%20Surrey.avif",
    alt: "Under stair wine storage",
    height: "h-[240px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/66847f6f1dcef634bee3cafb_Hutton%20croft-3.avif",
    alt: "Bespoke wine cellar interior",
    height: "h-[300px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/6935018069fb40540cc78aab_woldingham-wine-room-configurable-wine-rack-LINEAR-style%20%284%29.jpg",
    alt: "Linear wine racking",
    height: "h-[380px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/6747c6c9b9a3abee50d73154_Wine%20Wall%20London%20SW11%20001.avif",
    alt: "Bespoke wine wall",
    height: "h-[270px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/66847f6f1dcef634bee3caf8_Downing%201.avif",
    alt: "Luxury wine storage",
    height: "h-[350px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/672ac6d6645fb9e882f2d4fb_Parkhill_low%201K9A9509.avif",
    alt: "Premium wine display",
    height: "h-[230px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/681be6888a7bf26a7eecccb4_photo%20%284%29.jpeg",
    alt: "Bespoke wine cellar project",
    height: "h-[320px]",
  },
];

export default function ClosingImage() {
  return (
    <section
      id="gallery"
      aria-label="Cellar Maison project gallery"
      className="relative py-16 max-md:py-10"
    >

      <div className="mb-10 flex items-end justify-between gap-6 max-md:mb-7 max-md:flex-col max-md:items-start">
        <h2 className={`${sectionTitle} max-w-[650px]`}>
          A closer look at
          <br />
          <span className="text-blue">
            exceptional craftsmanship.
          </span>
        </h2>

        <div className="flex w-fit items-center justify-center  bg-gray-100 px-8 py-3 [clip-path:polygon(16px_0,100%_0,100%_calc(100%-16px),calc(100%-16px)_100%,0_100%,0_16px)]">
          <span className="whitespace-nowrap text-2xl font-semibold uppercase tracking-tight text-gray-400">
          THE GALLERY
          </span>
        </div>
      </div>


      {/* Masonry Gallery */}
      <div className="columns-4 gap-5 max-xl:columns-3 max-md:columns-2 max-sm:gap-3">
      {galleryItems.map((item) => (
          <article
            key={item.alt}
            className="group mb-5 break-inside-avoid overflow-hidden border-8 border-gray-200 bg-[#f2f3f5] max-sm:mb-3"
          >
            <div className={`relative overflow-hidden ${item.height} max-sm:!h-[210px]`}>
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover "
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
