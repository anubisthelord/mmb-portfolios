import { card } from "../ui";

const lines = [
  { label: "Search", value: "£232.36" },
  { label: "Performance Max", value: "£257.89" },
  { label: "Total", value: "£490.25" },
];

export default function BudgetCard() {
  return (
    <section className="pt-3.5">
      <div className={`${card} grid grid-cols-2 items-center gap-[26px] p-[26px] max-md:grid-cols-1`}>
        <div>
        <span className="font-['Georgia',serif] text-lg italic text-blue">Ad spend, March 2025</span>
          <div className="mt-2.5 text-[26px] font-semibold tracking-[-0.03em]">£490.25</div>
          <p className="mt-1.5 text-[15px] leading-[1.65] text-body">Total spend across both campaign formats.</p>
        </div>
        <div>
          {lines.map((line, i) => (
            <div
              key={line.label}
              className={`flex justify-between border-line py-1.5 text-xs text-body ${
                i === lines.length - 1 ? "font-semibold text-ink" : "border-b"
              }`}
            >
              <span>{line.label}</span>
              <span>{line.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
