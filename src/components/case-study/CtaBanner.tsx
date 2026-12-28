
import React, { useEffect, useId, useRef } from 'react';
import EdgeSectionWrapper from './EdgeSectionWrapper';

interface ArrowPatternProps {
    side: 'left' | 'right';
}

const ArrowPattern: React.FC<ArrowPatternProps> = ({ side }) => {
    const spotlightRef = useRef<HTMLDivElement>(null);
    const patternId = useId().replace(/:/g, '');

    // Automatically animate spotlight between random positions
    useEffect(() => {
        const spotlight = spotlightRef.current;
        if (!spotlight) return;

        let animationFrame = 0;
        let startTime = 0;
        let segmentStart = 0;

        let startX = Math.random() * 100;
        let startY = Math.random() * 100;

        let targetX = 10 + Math.random() * 80;
        let targetY = 10 + Math.random() * 80;

        let duration = 500 + Math.random() * 500;

        const animate = (timestamp: number) => {
            if (!startTime) {
                startTime = timestamp;
                segmentStart = timestamp;
            }

            const progress = Math.min(
                (timestamp - segmentStart) / duration,
                1
            );

            // Smooth interpolation
            const eased = progress * progress * (3 - 2 * progress);

            const x = startX + (targetX - startX) * eased;
            const y = startY + (targetY - startY) * eased;

            spotlight.style.setProperty('--x', `${x}%`);
            spotlight.style.setProperty('--y', `${y}%`);
            spotlight.style.opacity = '1';

            // Generate another random destination
            if (progress >= 1) {
                startX = targetX;
                startY = targetY;

                targetX = 10 + Math.random() * 80;
                targetY = 10 + Math.random() * 80;

                duration = 4000 + Math.random() * 3000;
                segmentStart = timestamp;
            }

            animationFrame = requestAnimationFrame(animate);
        };

        animationFrame = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(animationFrame);
        };
    }, []);

    const sideMask =
        side === 'left'
            ? 'linear-gradient(to right, black 0%, black 55%, transparent 100%)'
            : 'linear-gradient(to left, black 0%, black 55%, transparent 100%)';

    const arrowPattern = (
        <svg
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="none"
            aria-hidden="true"
        >
            <defs>
                <pattern
                    id={patternId}
                    width="16"
                    height="16"
                    patternUnits="userSpaceOnUse"
                >
                    <path
                        d="M5 5h7v7 M5 12 12 5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </pattern>
            </defs>

            <rect
                width="100%"
                height="100%"
                fill={`url(#${patternId})`}
            />
        </svg>
    );

    return (
        <div
            className={`absolute inset-y-0 ${
                side === 'left' ? 'left-0' : 'right-0'
            } w-[28%] overflow-hidden isolate z-0 pointer-events-none`}
            style={{
                maskImage: sideMask,
                WebkitMaskImage: sideMask,
            }}
        >
            {/* Base Arrow Pattern */}
            <div className="absolute inset-0 z-0 text-[#a5b4fc] opacity-[0.16] pointer-events-none">
                {arrowPattern}
            </div>

            {/* Automatic Moving Spotlight */}
            <div
                ref={spotlightRef}
                className="absolute inset-0 z-0 text-[#d6f55f] opacity-0 pointer-events-none"
                style={{
                    maskImage:
                        'radial-gradient(circle 150px at var(--x, 50%) var(--y, 50%), black 0%, rgba(0,0,0,0.8) 35%, rgba(0,0,0,0.35) 65%, transparent 100%)',
                    WebkitMaskImage:
                        'radial-gradient(circle 150px at var(--x, 50%) var(--y, 50%), black 0%, rgba(0,0,0,0.8) 35%, rgba(0,0,0,0.35) 65%, transparent 100%)',
                }}
            >
                <div className="absolute inset-0 opacity-70">
                    {arrowPattern}
                </div>
            </div>
        </div>
    );
};

export const CtaBanner: React.FC = () => {
    return (
        <EdgeSectionWrapper
            topNotch
            bottomNotch
            notchColor="#ffffff"
            className="overflow-hidden bg-[#313866] py-20 md:py-32 px-6 text-white font-sans"
        >
            {/* =========================================
                LAYER 1 — BACKGROUND
            ========================================= */}
            <div className="absolute inset-0 z-0 pointer-events-none select-none">

                {/* Left Dot Pattern */}
                <div
                    className="absolute inset-y-0 left-0 w-[28%] opacity-50"
                    style={{
                        backgroundImage: `
                            radial-gradient(circle, rgba(199,210,254,0.24) 1.2px, transparent 1.5px),
                            linear-gradient(135deg, transparent 40%, rgba(165,180,252,0.09) 40.5%, transparent 41%)
                        `,
                        backgroundSize: '22px 22px, 100% 100%',
                        maskImage: 'linear-gradient(to right, black 0%, transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(to right, black 0%, transparent 100%)',
                    }}
                />

                {/* Right Dot Pattern */}
                <div
                    className="absolute inset-y-0 right-0 w-[28%] opacity-50"
                    style={{
                        backgroundImage: `
                            radial-gradient(circle, rgba(199,210,254,0.24) 1.2px, transparent 1.5px),
                            linear-gradient(225deg, transparent 40%, rgba(165,180,252,0.09) 40.5%, transparent 41%)
                        `,
                        backgroundSize: '22px 22px, 100% 100%',
                        maskImage: 'linear-gradient(to left, black 0%, transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(to left, black 0%, transparent 100%)',
                    }}
                />

                {/* Left Arrows */}
                <ArrowPattern side="left" />

                {/* Right Arrows */}
                <ArrowPattern side="right" />

                {/* Ambient Glows */}
                <div className="absolute -left-32 top-0 w-[500px] h-[500px] rounded-full bg-indigo-400/15 blur-[120px]" />

                <div className="absolute -right-32 bottom-0 w-[500px] h-[500px] rounded-full bg-violet-400/15 blur-[120px]" />

            </div>

            {/* =========================================
                LAYER 2 — MMB WATERMARK
            ========================================= */}
            <div className="absolute inset-0 z-10 flex items-end justify-center overflow-hidden pointer-events-none select-none">

                <span
                    className="text-white opacity-[0.035] font-bold tracking-[-0.09em] leading-[0.8] text-[clamp(150px,32vw,420px)] whitespace-nowrap translate-y-[20px]"
                    style={{
                        WebkitTextStroke: '0.9px rgba(255,255,255,0.25)',
                    }}
                >
                    MMB
                </span>

                {/* Bottom Fade */}
                <div className="absolute bottom-0 left-0 w-full h-[180px] bg-[radial-gradient(ellipse_90%_100%_at_50%_100%,rgba(20,25,55,0.85)_0%,rgba(20,25,55,0.55)_35%,rgba(20,25,55,0.2)_65%,transparent_100%)]" />

            </div>

            {/* =========================================
                LAYER 3 — CONTENT
            ========================================= */}
            <div className="relative z-20 max-w-4xl mx-auto text-center flex flex-col items-center">

                {/* Category */}
                <div className="mb-5 text-[#b8c1e8] text-sm font-semibold tracking-[0.12em] uppercase">
                    UX Audit Services
                </div>

                {/* Heading */}
                <h2 className="text-3xl md:text-5xl font-semibold leading-[1.15] tracking-tight mb-3 max-w-4xl">
                    Ready to Drive
                    <span className="block mt-2">
                        Your Vision Forward?
                    </span>
                </h2>

                {/* Description */}
                <p className="text-[#c2c9e4] text-base md:text-lg leading-[1.7] max-w-2xl mb-12 font-normal">
                    Your vision deserves more than a platform, it deserves a brand that inspires, a design that engages, and technology that scales.
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">

                    <button
                        type="button"
                        className="w-full sm:w-auto min-h-12 inline-flex items-center justify-center px-7 py-3 bg-gradient-to-br from-white via-[#F0F3FF] to-[#DCE4FF] text-[#252b52] font-semibold text-sm rounded-md transition-all duration-500 ease-out hover:from-[#E5EBFF] hover:via-white hover:to-[#C9D7FF] hover:text-[#252b52] shadow-lg shadow-black/10 whitespace-nowrap active:scale-[0.98]"
                    >
                        Book a strategy call
                    </button>

                    <button
                        type="button"
                        className="w-full sm:w-auto min-h-12 inline-flex items-center justify-center px-7 py-3 backdrop-blur-xl bg-white/10 border border-white/25 text-white font-medium text-sm rounded-md transition-all duration-200 hover:bg-white/20 whitespace-nowrap active:scale-[0.98]"
                    >
                        View our work
                    </button>

                </div>
            </div>

        </EdgeSectionWrapper>
    );
};

export default CtaBanner;
