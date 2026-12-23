import { bodyText, sectionTitle } from "../../ui";



export default function Overview() {
  return (
    <section
      id="overview"
      aria-labelledby="overview-title"
      className="pt-12 pb-4"
    >
      <div className="grid grid-cols-[7fr_5fr] items-center gap-8">

        {/* Project image */}
        <div className="relative flex min-h-[490px] overflow-hidden bg-[#F2F5FC] rounded-xl pl-3 [clip-path:polygon(36px_0,100%_0,100%_100%,0_100%,0_36px)]">

          <div className="flex shrink-0 items-center justify-center pr-2">
            <span className="whitespace-nowrap text-xl font-semibold uppercase tracking-[0.10em] text-navy [writing-mode:vertical-rl] rotate-180">
              Project Overview
            </span>
          </div>

          <div className="relative min-w-0 flex-1 overflow-hidden m-2 ml-0 rounded-2xl">
            <img
              src="https://www.cellarmaison.co.nz/wp-content/uploads/2026/04/blog-98463.jpg"
              alt="Bespoke wine cellar interior by Cellar Maison"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Project overview content */}
        <div className="flex flex-col justify-center">
          <div className="space-y-5">

            <h2 id="overview-title" className={`${sectionTitle} max-w-[560px]`}>
              Building
              <span className="block text-blue">
                stronger visibility
              </span>
              for a specialist luxury brand.
            </h2>


            <div className="space-y-2">

              <p className={`${bodyText} max-w-[620px]`}>
                Cellar Maison creates bespoke wine cellars, rooms, walls and cabinets for customers seeking premium, tailored storage solutions.
              </p>

              <p className={`${bodyText} max-w-[620px]`}>
                The challenge was to strengthen online visibility and reach customers
                searching for luxury wine storage. MMB managed Google Search and
                Performance Max campaigns to connect with relevant audiences.
              </p>

              <p className={`${bodyText} max-w-[620px]`}>
                The objective was to capture high-intent search demand and generate meaningful enquiries for Cellar Maison.
              </p>

            </div>


          </div>
        </div>

      </div>
    </section>
  );
}
