import Eyebrow from "./Eyebrow";
import { card, headRow, sectionTitle } from "../ui";

const solutions = [
  { index: "01", title: "Search advertising", text: "Campaign setup, ad group structuring, search traffic acquisition, and conversion measurement." },
  { index: "02", title: "Performance Max", text: "Automated campaign deployment, broader reach, traffic acquisition, and conversion measurement." },
  { index: "03", title: "Performance monitoring", text: "Campaign tracking, ad group analysis, CPC monitoring, and conversion evaluation." },
  { index: "04", title: "Campaign structuring", text: "Separate Search and Performance Max campaigns, with W Cellar Design and Cellar ad groups." },
];

export default function Strategy() {
  return (
    <section id="strategy" aria-labelledby="strategy-title" className="rounded-[26px] bg-tint px-12 py-14 max-md:p-7">
      <div className={`${headRow} mb-9`}>
        <div>
          <Eyebrow>Our strategy</Eyebrow>
          <h2 id="strategy-title" className={`${sectionTitle} max-w-[520px]`}>
            Two campaign formats. <span className="text-blue">One measurable approach.</span>
          </h2>
        </div>
        <p className="max-w-[420px] justify-self-end text-[15px] leading-[1.65] text-body max-lg:justify-self-start">
          MMB combined intent-driven Search advertising with broader Performance Max reach, supported by conversion tracking and campaign-level monitoring.
        </p>
      </div>

      <div className="grid grid-cols-4 gap-3.5 max-xl:grid-cols-2 max-md:grid-cols-1">
        {solutions.map((item, i) => (
          <article key={item.index} className={`${card} flex  flex-col gap-[18px] p-6`}>
            <span
              aria-hidden="true"
              className={`grid h-[42px] w-[42px] place-items-center rounded-xl text-[15px] font-semibold ${
                i === 1 ? "bg-lime text-ink" : "bg-tint text-blue"
              }`}
            >
              {item.index}
            </span>
            <div>
              <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-ink">{item.title}</h3>
              <p className="mt-1.5 text-[13px] leading-[1.6] text-body">{item.text}</p>
            </div>
         
          </article>
        ))}
      </div>
    </section>
  );
}
