const metrics = [
  { value: "16,006+", label: "Advertising impressions", lime: true },
  { value: "738", label: "Clicks generated", lime: false },
  { value: "115", label: "Conversions recorded", lime: false },
  { value: "4.61%", label: "Overall click-through rate", lime: false },
  { value: "£0.66", label: "Average cost per click", lime: false },
  { value: "£4.26", label: "Calculated cost per conversion", lime: false },
];

type DataRow = {
  label: string;
  cells: string[];
  emphasis?: boolean[];
};

const campaignRows: DataRow[] = [
  { label: "Impressions", cells: ["4,918", "11,088", "16,006"], emphasis: [false, false, true] },
  { label: "Clicks", cells: ["387", "351", "738"], emphasis: [false, false, true] },
  { label: "CTR", cells: ["7.87%", "3.17%", "4.61%"], emphasis: [false, false, true] },
  { label: "Conversions", cells: ["65", "50", "115"], emphasis: [true, true, true] },
  { label: "Average CPC", cells: ["£0.60", "£0.73", "£0.66"], emphasis: [false, false, true] },
  { label: "Ad spend", cells: ["£232.36", "£257.89", "£490.25"], emphasis: [false, false, true] },
];

const adGroupRows: DataRow[] = [
  { label: "Impressions", cells: ["3,859", "1,059"] },
  { label: "Clicks", cells: ["307", "80"] },
  { label: "CTR", cells: ["7.96%", "7.55%"] },
  { label: "Conversions", cells: ["51", "14"], emphasis: [true, true] },
  { label: "Average CPC", cells: ["£0.61", "£0.58"] },
  { label: "Cost", cells: ["£186.33", "£46.03"] },
];

interface DataTableProps {
  headers: string[];
  rows: DataRow[];
  highlightLastColumn?: boolean;
}

const diamondCut =
  "[clip-path:polygon(0_0,calc(100%-24px)_0,100%_24px,100%_100%,14px_100%,0_calc(100%-14px))]";

function PerformanceTable({
  headers,
  rows,
  highlightLastColumn = false,
}: DataTableProps) {
  const metricIcons = [
    "chart-no-axes-combined",
    "mouse-pointer-click",
    "users",
    "shopping-cart",
    "wallet",
    "trending-up",
    "target",
    "globe",
    "eye",
    "zap",
  ];

  return (
    <div className={`w-full overflow-hidden border border-[#dce6f3] bg-white shadow-[0_4px_16px_rgba(37,99,235,0.04)] `}>
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[500px] border-collapse text-left tabular-nums">
          <thead>
            <tr className="bg-[#f9faff]">
              {headers.map((header, index) => (
                <th
                  key={header}
                  className={`border-b border-[#e9eef6] px-4 py-2.5 text-sm font-semibold text-[#8291a8] ${index === 0 ? "text-left" : "text-right"
                    } ${highlightLastColumn && index === headers.length - 1
                      ? "bg-[#edf4ff] text-[#2563eb]"
                      : ""
                    }`}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, rowIndex) => {
              const icon = metricIcons[rowIndex % metricIcons.length];

              return (
                <tr
                  key={row.label}
                  className="group border-b border-[#edf1f6] transition-colors last:border-0 hover:bg-[#f6f9ff]"
                >
                  <th className="px-4 py-2.5 text-left">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-[#eef4ff] text-[#3974cc] transition-colors group-hover:bg-[#e1ecff]">
                        {icon === "chart-no-axes-combined" && (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                            <path d="M3 3v18h18M7 14l4-4 4 4 6-7" />
                          </svg>
                        )}
                        {icon === "mouse-pointer-click" && (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                            <path d="m9 9 5 12 2-5 5-2-12-5ZM16 4l1-2M20 8l2-1M14 3V1" />
                          </svg>
                        )}
                        {icon === "users" && (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                            <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                          </svg>
                        )}
                        {icon === "shopping-cart" && (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                            <circle cx="9" cy="21" r="1" />
                            <circle cx="20" cy="21" r="1" />
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                          </svg>
                        )}
                        {icon === "wallet" && (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                            <rect x="2" y="5" width="20" height="15" rx="2" />
                            <path d="M2 9h20M16 14h.01" />
                          </svg>
                        )}
                        {icon === "trending-up" && (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                            <path d="m22 7-8.5 8.5-5-5L2 17M16 7h6v6" />
                          </svg>
                        )}
                        {icon === "target" && (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                            <circle cx="12" cy="12" r="10" />
                            <circle cx="12" cy="12" r="6" />
                            <circle cx="12" cy="12" r="2" />
                          </svg>
                        )}
                        {icon === "globe" && (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" />
                          </svg>
                        )}
                        {icon === "eye" && (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        )}
                        {icon === "zap" && (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                            <path d="m13 2-3 8h7l-6 12 2-9H6l7-11Z" />
                          </svg>
                        )}
                      </div>

                      <span className="whitespace-nowrap text-sm font-medium text-[#34445e]">
                        {row.label}
                      </span>
                    </div>
                  </th>

                  {row.cells.map((cell, cellIndex) => {
                    const isTotal =
                      highlightLastColumn &&
                      cellIndex === row.cells.length - 1;

                    const isEmphasized = row.emphasis?.[cellIndex];

                    return (
                      <td
                        key={`${row.label}-${cellIndex}`}
                        className={`whitespace-nowrap px-4 py-2.5 text-sm text-right ${isTotal
                          ? "bg-[#f1f6ff] text-[#2563c5] group-hover:bg-[#e9f1ff]"
                          : "text-[#68778d]"
                          } ${isEmphasized
                            ? "font-semibold text-[#243d65]"
                            : "font-normal"
                          }`}
                      >
                        {cell}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Results() {
  return (


    <section
      id="results"
      aria-labelledby="results-title"
     
    >

      <div className="relative z-10 flex justify-start">
        <div className="flex w-fit items-center justify-center bg-[#101629] px-6 pr-16 pt-3 pl-12 [clip-path:polygon(12px_0,calc(100%-32px)_0,100%_100%,0_100%,0_12px)]">
          <span className=" whitespace-nowrap text-2xl font-semibold uppercase tracking-tight text-gray-400">
          THE CAMPAIGN RESULTS
          </span>
        </div>
      </div>

      <section className={` bg-navy p-5 text-white `}>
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
        <div className="mt-3.5 grid grid-cols-2 items-start gap-3.5 max-lg:grid-cols-1">
          {/* Campaign performance */}
          <div className={`overflow-hidden border border-[#e5e8ef] bg-white text-ink shadow-sm ${diamondCut}`}>
            <div className="flex items-center justify-between gap-3 border-b border-[#e9ebf1] px-5 py-2">
              <div>
                <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                  Campaign breakdown
                </span>

                <strong className="text-base font-semibold text-[#252c50]">
                  Campaign performance
                </strong>
              </div>

              <span className="whitespace-nowrap bg-[#f1f3f7] px-3 py-2 text-[11px] font-semibold text-[#687087]">
                1–31 March 2025
              </span>
            </div>

            <PerformanceTable
              headers={["Metric", "Search", "Performance Max", "Total"]}
              rows={campaignRows}
              highlightLastColumn
            />
          </div>

          {/* Ad group performance */}
          <div className={`overflow-hidden border border-[#e5e8ef] bg-white text-ink shadow-sm  ${diamondCut} `}>
            <div className="flex items-center justify-between gap-3 border-b border-[#e9ebf1] px-5 py-2">
              <div>
                <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                  Search breakdown
                </span>

                <strong className="text-base font-semibold text-[#252c50]">
                  Ad group performance
                </strong>
              </div>

              <span className="whitespace-nowrap bg-[#f1f3f7] px-3 py-2 text-[11px] font-semibold text-[#687087]">
                Search campaign
              </span>
            </div>

            <PerformanceTable
              headers={["Metric", "W Cellar Design", "Cellar"]}
              rows={adGroupRows}
            />
          </div>
        </div>

        {/* Performance insights */}
        <div className="mt-3.5 grid grid-cols-2 gap-3.5 max-lg:grid-cols-1">
          <article className={`bg-lime p-[26px] text-ink  ${diamondCut}`}>
            <strong className="mb-3 block text-4xl font-semibold leading-none tracking-[-0.04em]">
              7.87%
            </strong>

            <h4 className="mb-1.5 text-[15px] font-semibold">
              Search engagement
            </h4>

            <p className="text-sm leading-[1.65] text-body">
              The Search campaign delivered a 7.87% CTR and generated 65
              conversions from 387 clicks.
            </p>
          </article>

          <article className={`bg-white p-[26px] text-ink ${diamondCut}`}>
            <strong className="mb-3 block text-4xl font-semibold leading-none tracking-[-0.04em]">
              11,088
            </strong>

            <h4 className="mb-1.5 text-[15px] font-semibold">
              Broader campaign reach
            </h4>

            <p className="text-sm leading-[1.65] text-body">
              Performance Max contributed 11,088 impressions and 50 additional
              conversions.
            </p>
          </article>
        </div>
      </section>

    </section>
  );
}