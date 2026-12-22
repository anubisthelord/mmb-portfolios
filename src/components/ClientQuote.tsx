export default function ClientQuote() {
  return (
    <figure className="mt-3.5 grid grid-cols-[150px_1fr] items-center gap-5 border border-white/[0.07] bg-[#101629] rounded-3xl p-4 [clip-path:polygon(24px_0,100%_0,100%_calc(100%-24px),calc(100%-24px)_100%,0_100%,0_24px)] max-sm:grid-cols-1">
      {/* Image */}
      <div className="group relative h-[150px] overflow-hidden bg-[#191f32] [clip-path:polygon(16px_0,100%_0,100%_calc(100%-16px),calc(100%-16px)_100%,0_100%,0_16px)] max-sm:h-[180px]">
        <img
          src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=85"
          alt="Luxury wine cellar interior"
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      {/* Feedback */}
      <div className="min-w-0 py-2">
        <span className="font-['Georgia',serif] text-lg italic text-[#d6f55f]">
          Client feedback
        </span>

        <blockquote className="mt-3 text-2xl font-medium leading-[1.25] tracking-[-0.025em] text-white">
          “MMB helped us reach more potential customers through targeted
          Google Ads campaigns, generating consistent traffic and measurable
          <span className="text-[#8295ff]"> conversions.</span> Their focus on
          performance made a real difference to our digital presence.”
        </blockquote>

        <figcaption className="mt-4 flex items-center gap-3 text-sm">
          <span className="h-px w-6 bg-[#d6f55f]" />
          <span className="font-semibold text-white">Cellar Maison</span>
          <span className="text-gray-400">Client</span>
        </figcaption>
      </div>
    </figure>
  );
}