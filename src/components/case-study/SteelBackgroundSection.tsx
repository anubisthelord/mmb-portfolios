import React from "react";

export const SolidcoilHero: React.FC = () => {
    return (
        <section
            className="relative isolate  min-h-[90vh] m-3 rounded-xl overflow-hidden select-none font-sans text-[#111111] flex flex-col"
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
              
            </main>

        
        </section>
    );
};

export default SolidcoilHero;