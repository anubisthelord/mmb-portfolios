
import { sectionTitle } from "../ui";

type GalleryItem = {
  image: string;
  alt: string;
  rotation: string;
  width: string;
  height: string;
};

const galleryItems: GalleryItem[] = [
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/6747c7d62557a793038f7155_Classic%20oak%20wine%20room%20by%20Cellar%20Maison.avif",
    alt: "Classic oak wine room",
    rotation: "-rotate-2",
    width: "w-full",
    height: "h-[220px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/6747c7a31e3d8a0d633add2c_Cellar%20Maison%20Under%20stair%20Wine%20Storage%20Corner%20Surrey.avif",
    alt: "Under stair wine storage",
    rotation: "rotate-2",
    width: "w-full",
    height: "h-[175px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/66847f6f1dcef634bee3cafb_Hutton%20croft-3.avif",
    alt: "Bespoke wine cellar interior",
    rotation: "-rotate-2",
    width: "w-full",
    height: "h-[205px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/6935018069fb40540cc78aab_woldingham-wine-room-configurable-wine-rack-LINEAR-style%20%284%29.jpg",
    alt: "Linear wine racking",
    rotation: "rotate-2",
    width: "w-full",
    height: "h-[225px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/6747c6c9b9a3abee50d73154_Wine%20Wall%20London%20SW11%20001.avif",
    alt: "Bespoke wine wall",
    rotation: "-rotate-2",
    width: "w-full",
    height: "h-[180px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/66847f6f1dcef634bee3caf8_Downing%201.avif",
    alt: "Luxury wine storage",
    rotation: "rotate-2",
    width: "w-full",
    height: "h-[210px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/672ac6d6645fb9e882f2d4fb_Parkhill_low%201K9A9509.avif",
    alt: "Premium wine display",
    rotation: "-rotate-2",
    width: "w-full",
    height: "h-[175px]",
  },
  {
    image:
      "https://cdn.prod.website-files.com/66847f6f1dcef634bee3c9e2/681be6888a7bf26a7eecccb4_photo%20%284%29.jpeg",
    alt: "Bespoke wine cellar project",
    rotation: "rotate-2",
    width: "w-full",
    height: "h-[220px]",
  },
];

export default function ClosingImage() {
  return (
    <section
      id="gallery"
      aria-label="Cellar Maison project gallery"
      className="relative py-8 "
    >
      <h2 className={`${sectionTitle} !text-center`}>
        A closer look at{" "}
        <span className="text-blue">
          exceptional craftsmanship.
        </span>
      </h2>

      {/* Real brick wall background */}
      <div
        className="relative mt-6 [clip-path:polygon(42px_0,100%_0,100%_calc(100%-42px),calc(100%-42px)_100%,0_100%,0_42px)] rounded-3xl isolate overflow-hidden"
        style={{
          backgroundImage:
            "url('/whitewall.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Wall lighting and depth */}


        {/* Fixed gallery layout */}
        <div className="relative mx-auto grid max-w-[1150px] grid-cols-4 items-center gap-x-8 gap-y-8 px-8 py-12 max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:gap-x-4 max-sm:gap-y-7 max-sm:px-4 max-sm:py-8">
          {galleryItems.map((item, index) => (
            <article
              key={item.alt}
              className={`group relative mx-auto w-full max-w-[245px] ${item.rotation} transition-all duration-500 hover:z-20 hover:rotate-0 hover:scale-105`}
              style={{
                transform: `translateY(${[
                  12, -10, 16, -6,
                  -12, 10, -8, 14,
                ][index]}px)`,
              }}
            >
              {/* Frame shadow */}
             

              {/* Wooden frame */}
            {/* Vintage photo shadow */}
<div className="absolute -inset-2 bg-black/12 blur-lg" />

{/* White vintage photo frame */}
<div className="relative border border-[#dedbd3] bg-[#fffefa] p-2.5 pb-3 ">

  {/* Vintage masking tape */}
  <div className="absolute -top-3 left-1/2 z-20 h-4 w-[48px] -translate-x-1/2 -rotate-3 bg-[#d8c69d]/90 shadow-sm">
    <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,transparent_0px,rgba(255,255,255,0.12)_2px,transparent_4px)]" />
  </div>

  {/* Inner photograph */}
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

  {/* Polaroid bottom margin */}
  <div className="h-7 bg-[#fffefa]" />
</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
