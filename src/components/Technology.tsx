
import { sectionTitle } from "../ui";

const technologyItems = [
  { function: "Paid Advertising", tool: "Google Ads" },
  { function: "Search Advertising", tool: "Google Search Campaigns" },
  { function: "Automated Advertising", tool: "Google Performance Max" },
  { function: "Conversion Measurement", tool: "Google Ads Conversion Tracking" },
  { function: "Campaign Reporting", tool: "Google Ads Reports" },
];

export default function Technology() {
  return (
    <section
      id="technology"
      aria-labelledby="technology-title"
      className="relative isolate py-20  overflow-hidden  mx-16"
    >
      {/* Background image */}
      {/* <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://www.cellarmaison.co.nz/wp-content/uploads/2026/04/blog-98463.jpg')",
        }}
      /> */}

      {/* Background overlay */}
      {/* <div className="absolute bg-[#0032] inset-0 -z-10 " /> */}

      {/* Decorative background tint */}

      <div className="mx-auto grid w-full max-w-7xl grid-cols-12 items-stretch  px-0">

        {/* Tools and stack */}
        <div className="col-span-6  flex flex-col justify-center rounded-xl rounded-r-none bg-white p-7 ">
          <div className="mb-8">
            <h2
              id="technology-title"
              className={`${sectionTitle} mt-0`}
            >
              Tools & Stack
              <span className="text-[#3B3FF0]"> Used.</span>
            </h2>
          </div>

          {/* Table heading */}
          <div
            className="grid grid-cols-[0.95fr_1.15fr] gap-5 border-b-2 border-[#101629]/15 pb-3
            [clip-path:polygon(0_0,100%_0,100%_calc(100%-8px),calc(100%-8px)_100%,0_100%)]"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#64708A]">
              Function
            </span>

            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#64708A]">
              Tools Used
            </span>
          </div>

          {/* Technology rows */}
          <div>
            {technologyItems.map((item, index) => (
              <div
                key={item.function}
                className="group grid grid-cols-[0.95fr_1.15fr] items-center gap-5 border-b border-[#101629]/15 py-[19px] transition-colors duration-200 hover:bg-[#E9EDFA]/65"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="shrink-0 font-heading text-xs font-bold tabular-nums tracking-[0.04em] text-[#3B3FF0]/65">
                    0{index + 1}
                  </span>

                  <h3 className="min-w-0 text-[15px] font-medium leading-[1.45] tracking-[-0.01em] text-[#59647B] transition-colors duration-200 group-hover:text-[#3B3FF0]">
                    {item.function}
                  </h3>
                </div>

                <p className="min-w-0 font-heading text-[16px] font-bold leading-[1.4] tracking-[-0.025em] text-[#101629]">
                  {item.tool}
                </p>
              </div>
            ))}
          </div>
        </div>
        {/* Image collage */}
        <div className="relative  col-span-6 grid min-h-[480px] grid-cols-[1.35fr_0.85fr] gap-3 overflow-hidden rounded-xl rounded-l-none bg-white p-3 pl-0 ">
          <div className="relative min-h-0 overflow-hidden rounded-lg">
            <img
              src="https://www.cellarmaison.co.nz/wp-content/uploads/2026/04/blog-98463.jpg"
              alt="Cellar Maison bespoke wine cellar interior"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          <div className="grid min-h-0 grid-rows-2 gap-3">
            <div className="relative overflow-hidden rounded-lg">
              <img
                src="https://www.cellarmaison.co.nz/wp-content/uploads/2025/11/6749298eecb3275d2be486c3_6749291d115913dcaede6ae7_1K9A5998-1.avif"
                alt="Cellar Maison bespoke under-stairs wine wall"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            <div className="relative overflow-hidden rounded-lg">
              <img
                src="https://www.cellarmaison.co.nz/wp-content/uploads/2025/11/6749298eecb3275d2be486cf_6749292e80796c895a90a394_1K9A6011.avif"
                alt="Cellar Maison custom wine storage installation"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </div>


      </div>
    </section>
  );
}
