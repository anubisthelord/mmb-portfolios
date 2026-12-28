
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
    videoHeight?: string;
}

const VisualStorySection: React.FC<VisualStorySectionProps> = ({
    videoSrc,
    // backgroundImage = '/bgdemo3.jpg',
    heading = 'See What We Can Create Together',

    eyebrow = 'Our Approach',
    poster,
    videoHeight = '580px',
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
        <section className="w-full bg-white py-20">
            <div
                className="container relative z-10 mx-auto flex flex-col items-center justify-center gap-10  rounded-3xl bg-cover bg-center bg-no-repeat overflow-hidden px-6 py-14 md:px-12 md:py-16"
            // style={{
            //     backgroundImage: `url(${backgroundImage})`,
            // }}
            >
                {/* Content */}
                <div className="relative z-10 max-w-3xl mx-auto text-center">
                    <span className="block mb-5 py-2 px-5 rounded bg-gradient-to-br from-white via-[#F0F3FF] to-[#DCE4FF] text-[#313866]  w-fit mx-auto text font-semibold  uppercase">
                        {eyebrow}
                    </span>

                    <h2 className="text-3xl md:text-4xl xl:text-5xl font-semibold leading-[1.15] tracking-tight text-[#101629] ">
                        {heading}
                    </h2>


                </div>

                {/* Video */}
                <div
                    className="relative z-10 w-full max-w-5xl rounded-xl overflow-hidden bg-[#101629] "
                    style={{ height: videoHeight }}
                >
                    <EdgeNotch
                        topNotch
                        bottomNotch
                        notchColor="#fff"
                        notchSize={16}
                        className="bg-[#F8F8F8] h-full"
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

                            {/* Play Overlay */}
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

                            {/* Pause Button */}
                            {isPlaying && (
                                <button
                                    type="button"
                                    onClick={togglePlayback}
                                    aria-label="Pause video"
                                    className="absolute bottom-4 right-4 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
                                >
                                    <Pause size={18} fill="currentColor" />
                                </button>
                            )}
                        </div>
                    </EdgeNotch>
                </div>
            </div>
        </section>
    );
};

export default VisualStorySection;
