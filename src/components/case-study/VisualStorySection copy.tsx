
import React, { useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';
import EdgeNotch from './EdgeNotch';

interface VisualStorySectionProps {
    videoSrc: string;
    backgroundImage?: string;
    heading?: string;
    description?: string;
    eyebrow?: string;
    poster?: string;
}

const VisualStorySection: React.FC<VisualStorySectionProps> = ({
    videoSrc,
    backgroundImage = '/bgdemo3.jpg',
    heading = 'See What We Can Create Together',
    description = 'Discover how thoughtful design, strategic thinking, and modern technology come together to create meaningful digital experiences.',
    eyebrow = 'Our Approach',
    poster,
}) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const togglePlayback = async () => {
        const video = videoRef.current;
        if (!video) return;

        if (video.paused) {
            try {
                await video.play();
            } catch (error) {
                console.error('Unable to play video:', error);
            }
        } else {
            video.pause();
        }
    };

    return (
        <section className="w-full bg-white py-20 md:py-28">
            <div
                className="container relative z-10 mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16 border-8 border-slate-50  rounded-3xl bg-cover bg-center bg-no-repeat overflow-hidden px-8 py-12 md:px-12 md:py-16"
                style={{
                    backgroundImage: `url(${backgroundImage})`,
                }}
            >
                {/* Background Overlay */}


                {/* Left Content */}
                <div className="relative z-10 max-w-xl">
                    <span className="block text-sm font-semibold uppercase tracking-[0.14em] text-[#59658f] mb-5">
                        {eyebrow}
                    </span>

                    <h2 className="text-3xl md:text-4xl xl:text-5xl font-semibold leading-[1.15] tracking-tight text-[#101629] mb-6">
                        {heading}
                    </h2>

                    <p className="text-base md:text-lg leading-[1.8] text-[#626b7d] max-w-lg">
                        {description}
                    </p>
                </div>

                {/* Right Video */}
                <div className="relative z-10 w-full aspect-video rounded-xl overflow-hidden bg-[#101629]  ">
                    <EdgeNotch
                        topNotch
                        bottomNotch
                        notchColor="#F8F8F8"
                        notchSize={12}
                        className="bg-[#F8F8F8]"
                    >
                        <div className="relative w-full h-full group">
                            <video
                                ref={videoRef}
                                className="w-full h-full object-cover cursor-pointer"
                                src={videoSrc}
                                poster={poster}
                                playsInline
                                preload="none"
                                onPlay={() => setIsPlaying(true)}
                                onPause={() => setIsPlaying(false)}
                                onEnded={() => setIsPlaying(false)}
                                onClick={togglePlayback}
                            />

                            {/* Play / Pause Overlay */}
                            <button
                                type="button"
                                onClick={togglePlayback}
                                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                                className={`absolute inset-0 z-10 flex items-center justify-center transition-all duration-300 ${isPlaying
                                        ? 'opacity-0 pointer-events-none'
                                        : 'opacity-100'
                                    }`}
                            >
                                <span className="absolute inset-0 bg-black/10" />

                                <span className="relative flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/90 text-[#272d57] shadow-xl backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-white">
                                    <Play
                                        size={30}
                                        fill="currentColor"
                                        strokeWidth={1.5}
                                        className="ml-1"
                                    />
                                </span>
                            </button>

                            {/* Native Controls After Playback Starts */}
                            {isPlaying && (
                                <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none">
                                    <div className="pointer-events-auto">
                                        <button
                                            type="button"
                                            onClick={togglePlayback}
                                            className="absolute bottom-4 right-4 flex items-center justify-center w-10 h-10 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
                                            aria-label="Pause video"
                                        >
                                            <Pause size={18} fill="currentColor" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </EdgeNotch>
                </div>
            </div>
        </section>
    );
};

export default VisualStorySection;
