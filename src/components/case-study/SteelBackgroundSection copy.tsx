import React from "react";

export const SolidcoilHero: React.FC = () => {
    return (
        <section
            className="relative isolate w-full min-h-screen overflow-hidden select-none font-sans text-[#111111] flex flex-col"
            style={{
                background:
                    "radial-gradient(circle at 10% 10%, #f4f6f8 0%, #e2e7ec 35%, #b9c5d0 75%, #a8b8c5 100%)",
            }}
        >
            {/* Atmospheric gradient */}
            <div
                className="absolute inset-0 pointer-events-none opacity-40 mix-blend-multiply"
                style={{
                    background:
                        "linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(220,227,235,0.4) 40%, rgba(150,165,185,0.6) 85%, rgba(125,140,160,0.7) 100%)",
                }}
            />

            {/* Main Hero */}
            <main className="relative z-10 w-full flex-1 flex items-center ">
                <div className="w-full container mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">

                        {/* Left Content */}
                        <div className="lg:col-span-8 flex flex-col items-start gap-5 md:gap-7">

                            {/* Tagline */}
                            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide">
                                <span className="w-2 h-2 rounded-full bg-[#5c44f2]" />
                                <span>How we work</span>
                            </div>

                            {/* Heading */}
                            <h1 className="text-4xl sm:text-5xl md:text-[64px] lg:text-[72px] font-bold tracking-tight leading-[1.05] max-w-4xl">
                                How we work, from the first call to the handover
                            </h1>

                            {/* Description */}
                            <p className="text-[#333333] text-sm md:text-base leading-relaxed max-w-xl">
                                Scope and price are fixed in writing first. Then one call a week, the rest async, and a handover with docs. A typical project runs 4 to 6 weeks.
                            </p>

                            {/* Actions */}
                            <div className="flex flex-wrap items-center gap-3 pt-2">
                                <button className="inline-flex items-center gap-2.5 pl-1.5 pr-5 py-1.5 bg-[#111111] hover:bg-black text-white rounded-full font-semibold text-sm transition-colors">
                                    <span className="w-7 h-7 rounded-full bg-[#5c44f2] flex items-center justify-center">
                                        <svg
                                            className="w-3.5 h-3.5"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2.5"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                                            />
                                        </svg>
                                    </span>
                                    Book an intro call
                                </button>

                                <button className="px-5 py-2.5 border border-[#111111]/30 hover:bg-white/10 text-[#111111] rounded-full font-semibold text-sm transition-colors">
                                    Chat now
                                </button>
                            </div>
                        </div>

                        {/* Right Contact Information */}
                        <div className="lg:col-span-4 flex flex-col items-start lg:items-end lg:text-right gap-1 lg:pb-3">
                            <a
                                href="mailto:hello@solidcoil.com"
                                className="text-sm font-semibold hover:underline inline-flex items-center gap-1.5"
                            >
                                <span>↳</span>
                                hello@solidcoil.com
                            </a>

                            <p className="text-[13px] text-[#444444] leading-relaxed mt-1">
                                Based in the Netherlands.
                                <br />
                                Active across the Netherlands, the USA and South Korea.
                            </p>
                        </div>
                    </div>
                </div>
            </main>

            {/* Bottom Services and Partners */}
            <footer className="relative z-10 w-full px-6 md:px-10 xl:px-12 pb-8 md:pb-10">
                <div className="w-full container mx-auto">

                    {/* Divider */}
                    <div className="w-full h-px bg-[#111111]/10 mb-5" />

                    {/* Categories */}
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-xs font-semibold text-[#111111]/60 mb-6">
                        <div>Custom Development</div>
                        <div>Brand Identity</div>
                        <div>Websites</div>
                        <div className="hidden md:block">Product Engineering</div>
                        <div className="hidden md:block">Product Design</div>
                    </div>

                    {/* Partner Logos */}
                    <div className="flex flex-wrap items-center justify-between gap-6 md:gap-8 opacity-75 grayscale hover:grayscale-0 transition-all duration-300">
                        <span className="text-sm md:text-base font-extrabold tracking-wider">AESPIRE®</span>
                        <span className="text-sm md:text-base font-bold">broccoli®</span>
                        <span className="text-sm md:text-base font-semibold tracking-wide">Polestar</span>
                        <span className="text-sm md:text-base font-bold tracking-widest">L I N K & C O</span>

                        <div className="flex items-center gap-1 text-sm md:text-base font-extrabold">
                            <span className="text-xs">◆</span>
                            Framer
                        </div>

                        <span className="text-sm md:text-base font-black tracking-widest">DEPT.</span>

                        <div className="flex items-center gap-1 text-sm md:text-base font-black">
                            <span className="text-xs">⁕</span>
                            HYPERSOLID
                        </div>

                        <span className="text-sm md:text-base font-bold">FRMWRK &lt;/&gt;</span>
                        <span className="text-sm md:text-base font-extrabold tracking-tight">RISK</span>
                    </div>
                </div>
            </footer>
        </section>
    );
};

export default SolidcoilHero;