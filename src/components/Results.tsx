import GoogleAdsTables from "./GoogleAdsTables";

const metrics = [
  { value: "16,006+", label: "Advertising impressions", lime: true },
  { value: "738", label: "Clicks generated", lime: false },
  { value: "115", label: "Conversions recorded", lime: false },
  { value: "4.61%", label: "Overall click-through rate", lime: false },
  { value: "£0.66", label: "Average cost per click", lime: false },
  { value: "£4.26", label: "Calculated cost per conversion", lime: false },
];




const diamondCut =
  "[clip-path:polygon(0_0,calc(100%-24px)_0,100%_24px,100%_100%,14px_100%,0_calc(100%-14px))]";



export default function Results() {
  return (


    <section
      id="results"
      aria-labelledby="results-title"

    >

      <div className="flex justify-end">
        <h2
          id="strategy-title"
          className="whitespace-nowrap [clip-path:polygon(32px_0,100%_0,100%_100%,0_100%,0_50px)] rounded-tr-xl bg-navy px-6 pl-12 pt-3 text-xl uppercase tracking-[0.10em] text-[#d6f55f]"
        >
          THE CAMPAIGN RESULTS
        </h2>
      </div>


      <section className={` bg-navy p-5 text-white rounded-2xl rounded-tr-none`}>
        {/* Section heading */}
        <div className="mb-[34px] grid grid-cols-2 items-end gap-10 max-lg:grid-cols-1">
          <div>

            <h2
              id="results-title"
              className="mt-3.5 text-[clamp(28px,3vw,40px)] font-semibold leading-[1.1] tracking-[-0.03em] text-white"
            >
              Measurable reach, <br /> traffic, and conversion activity.
            </h2>
          </div>

          <p className="max-w-[520px] justify-self-end leading-[1.65] text-[#c9cfe6] max-lg:justify-self-start">
            During March 2025, both campaign formats contributed to the overall
            results. Search delivered stronger click engagement, while
            Performance Max contributed additional reach.
          </p>
        </div>

        {/* Key metrics */}
        <div className="grid grid-cols-6 gap-3.5 max-lg:grid-cols-2">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className={`border px-2.5 py-4 [clip-path:polygon(0_0,calc(100%-24px)_0,100%_24px,100%_100%,14px_100%,0_calc(100%-14px))] ${metric.lime
                ? "border-lime bg-lime text-ink"
                : "border-navyline bg-navy2 text-white"
                }`}
            >
              <strong className="block text-[clamp(30px,3.2vw,42px)] font-semibold leading-none tracking-[-0.04em]">
                {metric.value}
              </strong>

              <span
                className={`mt-2.5 block text-sm ${metric.lime ? "text-ink" : "text-[#c9cfe6]"
                  }`}
              >
                {metric.label}
              </span>
            </div>
          ))}
        </div>

        {/* Performance tables */}

        <GoogleAdsTables />


        {/* Performance insights */}
        <div className=" grid grid-cols-2 gap-3 max-lg:grid-cols-1">
          <article className={`bg-lime p-5 flex items-center gap-8 text-ink ${diamondCut}`}>
            <div className="shrink-0">
              <strong className="block text-4xl font-semibold leading-none tracking-[-0.04em]">
                7.87%
              </strong>
            </div>

            <div className="h-16 w-px shrink-0 bg-ink/30" />

            <div className="flex-1">
              <h4 className="mb-2 text-lg font-semibold">
                Search engagement
              </h4>

              <p className="leading-[1.65] text-body">
                The Search campaign delivered a 7.87% CTR and generated 65
                conversions from 387 clicks.
              </p>
            </div>
          </article>

          <article className={`bg-white p-5 flex items-center gap-8 text-ink ${diamondCut}`}>
            <div className="shrink-0">
              <strong className="block text-4xl font-semibold leading-none tracking-[-0.04em]">
                11,088
              </strong>
            </div>

            <div className="h-16 w-px shrink-0 bg-ink/20" />

            <div className="flex-1">
              <h4 className="mb-2 text-lg font-semibold">
                Broader campaign reach
              </h4>

              <p className="leading-[1.65] text-body">
                Performance Max contributed 11,088 impressions and 50 additional
                conversions.
              </p>
            </div>
          </article>
        </div>
      </section>

    </section>
  );
}