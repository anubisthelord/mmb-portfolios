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
            Cellar Maison specializes in bespoke wine storage solutions, including custom wine cellars, wine rooms, wine
            walls, and cabinets. MMB supported the brand&apos;s customer acquisition efforts through Google Ads campaigns
            across Search and Performance Max.
          </p>
        </div>
      </div>
    </section>
  );
}
