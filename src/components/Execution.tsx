import { card, sectionTitle } from "../ui";

const rows = [
  { area: "Search advertising", did: "Ran Google Search campaigns to capture relevant search demand." },
  { area: "Performance Max", did: "Deployed Performance Max campaigns to expand advertising reach." },
  { area: "Campaign structuring", did: "Organized advertising into separate Search and Performance Max campaigns." },
  { area: "Ad group segmentation", did: "Used W Cellar Design and Cellar ad groups within the Search campaign." },
  { area: "Conversion tracking", did: "Monitored conversion activity across both campaign formats." },
  { area: "Performance analysis", did: "Evaluated impressions, clicks, CTR, average CPC, conversions, and expenditure." },
];

export default function Execution() {
  return (
    <section aria-labelledby="execution-title" className={`${card} mt-3.5 p-10 max-md:p-7`}>
      <div className="mb-[26px] grid grid-cols-2 items-end gap-10 max-lg:grid-cols-1">
        <div>
        <span className="font-['Georgia',serif] text-lg italic text-blue">What we did</span>
          <h2 id="execution-title" className={sectionTitle}>
            Campaign implementation and performance monitoring.
          </h2>
        </div>
        <p className="max-w-[420px] justify-self-end text-[15px] leading-[1.65] text-body max-lg:justify-self-start">
          MMB implemented and monitored the Google Ads campaigns, using separate campaign formats and search ad groups to generate and measure performance.
        </p>
      </div>

      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th scope="col" className="border-b border-line bg-page px-5 py-4 text-left text-[13px] font-medium text-muted max-[390px]:px-3 max-[390px]:py-3">
              Growth area
            </th>
            <th scope="col" className="border-b border-line bg-page px-5 py-4 text-left text-[13px] font-medium text-muted max-[390px]:px-3 max-[390px]:py-3">
              What MMB did
            </th>
          </tr>
        </thead>
        <tbody className="[&>tr:last-child>td]:border-b-0">
          {rows.map((row) => (
            <tr key={row.area}>
              <td className="w-[30%] border-b border-line px-5 py-4 text-sm font-semibold text-ink max-[390px]:px-3 max-[390px]:py-3 max-[390px]:text-[13px]">
                {row.area}
              </td>
              <td className="border-b border-line px-5 py-4 text-sm text-body max-[390px]:px-3 max-[390px]:py-3 max-[390px]:text-[13px]">
                {row.did}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
