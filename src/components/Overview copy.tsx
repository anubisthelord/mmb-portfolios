import { sectionTitle } from "../ui";

export default function Overview() {
  return (
    <section id="overview" aria-labelledby="overview-title" className="py-[72px]">
      <div className="grid grid-cols-[1.3fr_.7fr] items-end gap-[60px] max-lg:grid-cols-1">
        <div>
          <span className="font-['Georgia',serif] text-lg italic text-blue">
            Project overview
          </span>

          <h2 id="overview-title" className={`${sectionTitle} max-w-[560px]`}>
            Building <span className="text-blue">stronger visibility</span> for a specialist luxury brand.
          </h2>

          
        </div>

        <div>
          <p className="leading-[1.65] text-body">
            Cellar Maison serves a niche market where reaching the right
            customers is key. MMB shaped a focused Google Ads strategy,
            combining Search and Performance Max to connect with relevant
            audiences, broaden campaign reach and generate measurable results.
          </p>
        </div>
      </div>
    </section>
  );
}