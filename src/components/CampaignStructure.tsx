import { IMAGES } from "../constants";
import { card, imgFill, sectionTitle } from "../ui";

const campaignRows = [
  { value: "65", label: "Search conversions", detail: "387 clicks · 7.87% CTR" },
  { value: "50", label: "Performance Max conversions", detail: "351 clicks · 3.17% CTR" },
  { value: "51", label: "W Cellar Design ad group", detail: "Search campaign · 307 clicks" },
];

export default function CampaignStructure() {
  return (
    <section aria-labelledby="structure-title" className="mt-3.5 grid grid-cols-[1.1fr_1fr] gap-3.5 max-lg:grid-cols-1">
      <figure className={`${card} relative m-0 min-h-[500px] overflow-hidden rounded-[22px] border-0 max-lg:min-h-[380px]`}>
        <img src={IMAGES.room} alt="Cellar Maison bespoke wine room" loading="lazy" className={`${imgFill} absolute inset-0 object-[center_40%]`} />
        <figcaption className="absolute bottom-5 left-5 w-[230px] rounded-xl bg-white p-4 shadow-[0_10px_30px_rgba(15,22,50,0.12)]">
          <small className="block text-xs text-muted">Search CTR</small>
          <strong className="block text-[28px] font-semibold tracking-[-0.03em]">7.87%</strong>
        </figcaption>
      </figure>

      <div className={`${card} flex flex-col justify-between gap-[30px] p-11 max-md:p-7`}>
        <div>
          <span className="font-['Georgia',serif] text-lg italic text-blue font-medium">Campaign structure</span>
          <h2 id="structure-title" className={sectionTitle}>
            Structured campaigns. <br /> Clear performance visibility.
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-body">
            Separate Search and Performance Max campaigns allowed advertising activity to be monitored across different campaign formats.
          </p>
          <p className="mt-3 text-[15px] leading-[1.65] text-body">
            Search activity was further organized into W Cellar Design and Cellar ad groups to evaluate engagement and conversion performance across relevant themes.
          </p>
        </div>

        <div className="border-t border-line">
          {campaignRows.map((row) => (
            <div key={row.label} className="flex items-center gap-3.5 border-b border-line py-4 max-[390px]:grid max-[390px]:grid-cols-[40px_1fr]">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-tint text-[13px] font-semibold text-blue">
                {row.value}
              </span>
              <div className="flex-1">
                <h3 className="text-[15px] font-semibold text-ink">{row.label}</h3>
                <small className="text-xs text-muted">{row.detail}</small>
              </div>
              <span className="text-base font-semibold text-ink max-[390px]:hidden">{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
