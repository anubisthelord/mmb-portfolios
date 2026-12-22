import { sectionTitle } from "../ui";
import { IMAGES } from "../constants";

export default function Overview() {
  return (
    <section
      id="overview"
      aria-labelledby="overview-title"
      className="pt-8"
    >
      <div className="grid grid-cols-12 items-stretch gap-x-8 gap-y-8">

        {/* Project image with vertical label */}
        <div className="relative col-span-12 flex gap-5 rounded-3xl border border-white/10 bg-[#101629] pl-3 shadow overflow-hidden lg:col-span-7 [clip-path:polygon(36px_0,100%_0,100%_100%,0_100%,0_36px)] ">

          {/* Vertical label */}
          <div className="flex shrink-0 items-center justify-center">
            <span className="[writing-mode:vertical-rl] rotate-180  whitespace-nowrap text-2xl font-semibold uppercase tracking-tight text-gray-400">
              Project overview
            </span>
          </div>

          {/* Image container */}
          <div className="relative my-2 min-h-[360px] min-w-0 flex-1 overflow-hidden  lg:min-h-[490px]">

            <img
              src={IMAGES.closing}
              alt="Bespoke wine cellar interior by Cellar Maison"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Decorative elements */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-5 top-5 z-10 h-14 w-14 rounded-full border border-white/70 bg-[#722F37]/20 backdrop-blur-[2px]"
            >
              <div className="absolute inset-2 rounded-full border border-white/50" />
            </div>

            <span className="pointer-events-none absolute right-[34%] top-[18%] z-10 h-5 w-5 rounded-full border-2 border-white/80 bg-[#722F37]/50" />

            <span className="pointer-events-none absolute bottom-[28%] left-[30%] z-10 h-3 w-3 rounded-full bg-[#722F37]/70 shadow-[0_0_0_5px_rgba(255,255,255,0.25)]" />

            <div className="pointer-events-none absolute bottom-5 right-5 z-10 h-20 w-20 rounded-full border border-white/70">
              <div className="absolute inset-3 rounded-full border border-white/50" />
            </div>

          </div>
        </div>

        {/* Project overview content */}
        <div className="col-span-12 flex flex-col justify-start lg:col-span-5 lg:h-full">
          <div className="space-y-5">

            <h2 id="overview-title" className={`${sectionTitle} max-w-[560px]`}>
              <span className="text-5xl font-extrabold">B</span>uilding{" "}
              <span className="text-blue">
                stronger visibility <br />
              </span>
              For a specialist luxury brand.
            </h2>

            <p className="max-w-[620px] text-base leading-7 text-body">
              Cellar Maison specialises in bespoke wine storage solutions,
              creating custom wine rooms, cellar walls and cabinets designed
              to complement individual spaces, interior styles and personal
              wine collections. Each project combines practical storage
              requirements with carefully considered design and craftsmanship.
            </p>

            <p className="max-w-[620px] text-base leading-7 text-body">
              MMB managed a digital advertising strategy through Google Search
              and Performance Max campaigns, focusing on improving online
              visibility and connecting the brand with relevant audiences.
              The campaigns were designed to reach potential customers actively
              exploring premium wine storage solutions and generate meaningful
              enquiries.
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}