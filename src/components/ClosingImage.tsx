import { sectionTitle } from "../ui";

const galleryItems = [
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/6747c7d62557a793038f7155_Classic%20oak%20wine%20room%20by%20Cellar%20Maison.avif",
    alt: "Classic oak wine room",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/6747c7a31e3d8a0d633add2c_Cellar%20Maison%20Under%20stair%20Wine%20Storage%20Corner%20Surrey.avif",
    alt: "Under stair wine storage",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/66847f6f1dcef634bee3cafb_Hutton%20croft-3.avif",
    alt: "Bespoke wine cellar interior",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/6935018069fb40540cc78aab_woldingham-wine-room-configurable-wine-rack-LINEAR-style%20%284%29.jpg",
    alt: "Linear wine racking",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/6747c6c9b9a3abee50d73154_Wine%20Wall%20London%20SW11%20001.avif",
    alt: "Bespoke wine wall",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/66847f6f1dcef634bee3caf8_Downing%201.avif",
    alt: "Luxury wine storage",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/672ac6d6645fb9e882f2d4fb_Parkhill_low%201K9A9509.avif",
    alt: "Premium wine display",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/681be6888a7bf26a7eecccb4_photo%20%284%29.jpeg",
    alt: "Bespoke wine cellar project",
  },
];

export default function ClosingImage() {
  return (
    <section
      id="gallery"
      aria-label="Cellar Maison project gallery"
      className="relative "
    >
      {/* Section heading */}
      <div className="mb-10 flex items-end justify-between gap-6 max-md:mb-7 max-md:flex-col max-md:items-start">
        <h2 className={`${sectionTitle} max-w-[650px]`}>
          A closer look at
          <br />
          <span className="text-blue">exceptional craftsmanship.</span>
        </h2>

        <div className="flex w-fit items-center justify-center bg-gray-100 px-8 py-3 [clip-path:polygon(16px_0,100%_0,100%_calc(100%-16px),calc(100%-16px)_100%,0_100%,0_16px)]">
          <span className="whitespace-nowrap text-xl font-semibold uppercase tracking-tight text-gray-400">
            THE GALLERY
          </span>
        </div>
      </div>

      {/* Asymmetric gallery */}
      <div className="grid grid-cols-12 gap-4 max-md:grid-cols-6 max-sm:gap-2">
        {/* Large left image */}
        <div className="group col-span-5 row-span-2 h-[600px] overflow-hidden max-md:col-span-3 max-md:h-[440px]">
          <img
            src={galleryItems[0].image}
            alt={galleryItems[0].alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover "
          />
        </div>

        {/* Center image */}
        <div className="group col-span-4 h-[290px] overflow-hidden max-md:col-span-3 max-md:h-[210px]">
          <img
            src={galleryItems[1].image}
            alt={galleryItems[1].alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover "
          />
        </div>

        {/* Right image */}
        <div className="group col-span-3 row-span-2 h-[600px] overflow-hidden max-md:col-span-3 max-md:row-span-1 max-md:h-[260px]">
          <img
            src={galleryItems[2].image}
            alt={galleryItems[2].alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover  "
          />
        </div>

        {/* Center lower image */}
        <div className="group col-span-4 h-[290px] overflow-hidden max-md:col-span-3 max-md:h-[210px]">
          <img
            src={galleryItems[3].image}
            alt={galleryItems[3].alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover  "
          />
        </div>

       
      </div>
    </section>
  );
}