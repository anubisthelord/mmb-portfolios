import {
    Megaphone,
    Search,
    Target,
    ChartNoAxesCombined,
  } from "lucide-react";
  import { sectionTitle } from "../ui";
  
  const technologyItems = [
    {
      title: "Google Ads",
      description: "Campaign management and advertising delivery.",
      icon: Megaphone,
    },
    {
      title: "Google Search",
      description: "Search-led campaign placement.",
      icon: Search,
    },
    {
      title: "Performance Max",
      description: "Automated campaign distribution.",
      icon: Target,
    },
    {
      title: "Conversion Tracking",
      description: "Conversion measurement and reporting.",
      icon: ChartNoAxesCombined,
    },
  ];
  
  export default function Technology() {
    return (
      <section
        id="technology"
        aria-labelledby="technology-title"
        className="py-16"
      >
        <div className="grid grid-cols-12 items-stretch gap-x-8 gap-y-8 ">
          {/* Technology image */}
          <div className="relative order-2 col-span-12 flex gap-5 overflow-hidden border border-white/10 bg-[#101629] pl-3 shadow lg:col-span-7 [clip-path:polygon(36px_0,100%_0,100%_100%,0_100%,0_36px)] rounded-3xl">
  <div className="flex shrink-0 items-center justify-center">
    <span className="[writing-mode:vertical-rl] rotate-180 whitespace-nowrap text-2xl font-semibold uppercase tracking-tight text-gray-400">
      Campaign technology
    </span>
  </div>

  <div className="relative min-h-[360px] min-w-0 flex-1 overflow-hidden lg:min-h-[490px]">
    <img
      src="/pexels-fauxels-3183190.jpg"
      alt="Technology supporting the Cellar Maison advertising campaign"
      loading="lazy"
      decoding="async"
      className="absolute inset-0 h-full w-full object-cover"
    />

    <div className="absolute inset-0 bg-gradient-to-t from-[#101629]/50 via-transparent to-transparent" />

   
  </div>
</div>
  
          {/* Technology content */}
          <div className="col-span-12 flex flex-col justify-start lg:col-span-5 lg:h-full">
            <div className="space-y-5">
              <h2
                id="technology-title"
                className={`${sectionTitle} max-w-[560px]`}
              >
                The technology <br />
                <span className="text-blue">behind the campaign.</span>
              </h2>
  
              <p className="max-w-[620px] text-base leading-7 text-body">
                Google's advertising and measurement ecosystem supported
                campaign delivery, management, and ongoing evaluation.
                Together, these platforms helped connect campaign activity
                with relevant audiences and measurable outcomes.
              </p>
  
              {/* Technology platforms */}
              <div className="border-t  border-line">
                {technologyItems.map((item) => {
                  const Icon = item.icon;
  
                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-3 border-b border-line py-3"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-line bg-white">
                        <Icon
                          size={20}
                          strokeWidth={1.8}
                          className="text-blue"
                          aria-hidden="true"
                        />
                      </span>
  
                      <div className="min-w-0">
                        <h3 className="text-base font-semibold text-ink">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-sm leading-5 text-body">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }