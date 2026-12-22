import { IMAGES } from "../constants";
import { imgFill } from "../ui";

const heroCards = [
  { label: "Client", title: "Cellar Maison", text: "Bespoke wine storage solutions.", tone: "" },
  { label: "Industry", title: "Wine Cellar Design & Storage", text: "Custom cellars, wine rooms, wine walls and cabinets.", tone: "" },
  { label: "", title: "Where data meets strategy, transformation happens.", text: "Conversions recorded in March 2025.", tone: "dark" },
  { label: "Engagement", title: "Performance Advertising", text: "Search and Performance Max.", tone: "" },
  { label: "Platform", title: "Google Ads", text: "Conversion tracking across both formats.", tone: "lime" },
] as const;

const bars = [
  { height: "h-[30%]", hi: false },
  { height: "h-full", hi: true },
  { height: "h-[70%]", hi: false },
  { height: "h-[55%]", hi: true },
];

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden rounded-[26px] bg-gradient-to-b from-[#d9e8ff] to-[#eef4ff] px-12 pb-10 pt-14 max-md:px-6 max-md:pb-7 max-md:pt-9 max-[390px]:rounded-[20px] max-[390px]:px-[18px] max-[390px]:pb-[22px] max-[390px]:pt-[26px]"
    >
      <div className="grid grid-cols-2 items-center gap-10 max-lg:grid-cols-1">
        <div>
          <h1
            id="hero-title"
            className="mb-5 mt-[18px] text-[clamp(44px,5.4vw,70px)] font-semibold leading-[1.1] tracking-[-0.04em] text-ink"
          >
            Cellar Maison
            <span className="block text-blue">Driving customer acquisition.</span>
          </h1>
          <p className="max-w-[420px] text-[15px] leading-[1.65] text-body">
            Driving customer acquisition through verfication targeted Search and Performance Max advertising.
          </p>
       
        </div>

        <div className="relative h-[460px] overflow-hidden rounded-[22px] max-lg:h-[380px] max-[390px]:h-[300px]">
          <img
            src={IMAGES.hero}
            alt="Cellar Maison wine cellar"
            className={`${imgFill} object-[center_45%]`}
          />
          <div
            aria-label="Conversions by campaign"
            className="absolute right-[22px] top-[22px] w-[210px] rounded-xl bg-white p-4 shadow-[0_10px_30px_rgba(15,22,50,0.12)] max-[390px]:right-3.5 max-[390px]:top-3.5 max-[390px]:w-[170px] max-[390px]:p-3"
          >
            <small className="block text-xs text-muted">Conversions recorded</small>
            <strong className="my-1 mb-3 block text-[26px] font-semibold tracking-[-0.03em] max-[390px]:text-xl">
              115
            </strong>
            <div aria-hidden="true" className="flex h-[60px] items-end gap-1.5">
              {bars.map((bar, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded ${bar.height} ${bar.hi ? "bg-blue" : "bg-[#c5d4fb]"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-5 gap-3 max-xl:grid-cols-3 max-md:grid-cols-2 max-[390px]:grid-cols-1">
        {heroCards.map((item) => {
          const isDark = item.tone === "dark";
          const isLime = item.tone === "lime";
          return (
            <div
              key={item.title}
              className={`flex min-h-[150px] flex-col justify-between gap-3 rounded-2xl border p-[18px] ${
                isDark
                  ? "border-navy bg-navy text-white"
                  : isLime
                    ? "border-lime bg-lime"
                    : "border-line bg-white"
              }`}
            >
              <div>
                {item.label && (
                  <small className={`text-xs ${isDark ? "text-[#c9cfe6]" : "text-muted"}`}>{item.label}</small>
                )}
                {isDark && <strong className="block font-medium text-lime">115</strong>}
                <h3
                  className={`mt-1.5 text-[15px] font-semibold leading-[1.2] tracking-[-0.02em] ${
                    isDark ? "text-white" : "text-ink"
                  }`}
                >
                  {item.title}
                </h3>
              </div>
              <p className={`text-[13px] leading-[1.5] ${isDark ? "text-[#c9cfe6]" : "text-body"}`}>{item.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
