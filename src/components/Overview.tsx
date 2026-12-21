import { sectionTitle } from "../ui";

export default function Overview() {
  return (
    <section id="overview" aria-labelledby="overview-title" className="py-[72px]">
      <div className="grid grid-cols-[1.3fr_.7fr] items-end gap-[60px] max-lg:grid-cols-1">
        <div>
        <span className="font-['Georgia',serif] text-lg italic text-blue">Project overview</span>
          <h2 id="overview-title" className={`${sectionTitle} max-w-[560px]`}>
            Driving <span className="text-blue">115 conversions</span> through performance advertising.
          </h2>
        </div>
        <div>
          <p className=" leading-[1.65] text-body">
          Cellar Maison operates in a specialist luxury market where reaching the right audience is essential. MMB developed a targeted Google Ads strategy using Search and Performance Max to capture relevant demand, expand advertising reach and generate measurable conversion activity.
          </p>
        </div>
      </div>
    </section>
  );
}
