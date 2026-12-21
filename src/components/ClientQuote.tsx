
import { card } from "../ui";

export default function ClientQuote() {
  return (
    <figure
      className={`${card} mt-3.5 !p-5 grid grid-cols-[280px_1fr] items-center gap-8 max-md:grid-cols-1 max-md:gap-5`}
    >
      {/* Left image */}
      <div className="h-[280px] w-full overflow-hidden rounded-[18px] max-md:h-[220px]">
        <img
          src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=85"
          alt="Luxury wine cellar interior"
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Right content */}
      <div className="min-w-0">
      <span className="font-['Georgia',serif] text-lg italic text-blue">
  <span className="font-['Georgia',serif] text-lg italic">
    Client feedback
  </span>
</span>

        <blockquote className="mt-5 w-full text-[clamp(22px,2.3vw,30px)] font-medium leading-[1.4] tracking-[-0.035em] text-ink">
          “MMB helped us reach more potential customers through targeted Google
          Ads campaigns, generating consistent traffic and measurable
          conversions. Their focus on performance made a real difference to
          our digital presence.”
        </blockquote>

        <figcaption className="mt-6 flex items-center gap-3 text-sm">
          <span className="h-px w-8 bg-line" />
          <span className="font-semibold text-ink">Cellar Maison</span>
          <span className="text-muted">Client</span>
        </figcaption>
      </div>
    </figure>
  );
}
