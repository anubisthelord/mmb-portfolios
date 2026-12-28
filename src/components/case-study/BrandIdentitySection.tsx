import React from 'react';
import EdgeSectionWrapper from './EdgeSectionWrapper';

interface FeatureCard {
    id: number;
    title: string;
    description: string;
}

export const BrandIdentitySection: React.FC = () => {
    const features: FeatureCard[] = [
        {
            id: 1,
            title: "Relevant Audience Acquisition",
            description: "Reach audiences interested in bespoke wine storage, wine cellar design, and related solutions."
        },
        {
            id: 2,
            title: "Search Demand Capture",
            description: "Use Google Search advertising to connect with users actively looking for relevant products and services."
        },
        {
            id: 3,
            title: "Multi-Campaign Advertising",
            description: "Combine Search and Performance Max campaigns to capture search demand and extend advertising reach."
        },
        {
            id: 4,
            title: "Ad Group Segmentation",
            description: "Organize search advertising around relevant themes to monitor engagement and conversion performance."
        },
        {
            id: 5,
            title: "Conversion Measurement",
            description: "Track campaign conversions and evaluate the relationship between advertising spend, clicks, and results."
        }
    ];

    return (

        <EdgeSectionWrapper
            topNotch
            bottomNotch
            notchColor="#ffffff"
            className="overflow-hidden bg-gradient-to-t from-[#DCE4FF] via-[#F0F3FF] to-white py-20 md:py-32 px-6 text-white font-sans"
        >

            <div className="container mx-auto flex flex-col-reverse lg:flex-row items-stretch gap-12 lg:gap-16">

                {/* Left Column: Stacked Cards */}
                <div className="w-full lg:w-[50%] flex flex-col order-2 gap-4">
                    {features.map((feature) => (
                        <div
                            key={feature.id}
                            className="w-full bg-white rounded-md border border-gray-100/60 p-5   flex items-start gap-4 transition-all duration-150"
                        >
                            {/* Rounded Violet Bullet Square */}
                            <div className="w-3.5 h-3.5 mt-1.5 shrink-0 bg-gradient-to-br from-[#C5D0F5] via-[#9BADE5] to-[#687DBF] rounded-[4px]" />

                            <div className="flex flex-col gap-1.5">
                                <h3 className="text-xl font-semibold tracking-tight text-[#111827] ">
                                    {feature.title}
                                </h3>
                                <p className="leading-snug text-[#64748B]">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Right Column: Content & CTA */}
                <div className="w-full lg:w-[50%] flex flex-col justify-start lg:pt-4">

                    {/* Small Top Tag */}

                    <span className="block mb-5 py-2 px-5 rounded bg-gradient-to-br from-white via-[#F0F3FF] to-[#DCE4FF] text-[#313866]  w-fit  text font-semibold  uppercase">
                        The Challenge
                    </span>


                    {/* Heading */}
                    <h2 className="text-3xl md:text-5xl xl:text-5xl font-semibold !leading-tight tracking-tight text-[#101629] mb-4">
                        Uncovering the <br /> Challenge Behind the Project
                    </h2>

                    {/* Body Copy */}
                    <p className="text-base md:text-lg text-[#626b7a] ">
                        Cellar Maison operates in a specialist market where customers seek tailored wine storage solutions that combine design, craftsmanship, and technical functionality. Its offerings include bespoke wine rooms, wine walls, cabinets, and configurable wine racks.
                    </p>

                    <p className="text-base md:text-lg text-[#626b7a] mt-4">

                        For a business with specialized, high-consideration offerings, reaching potential customers at the right stage of their buying journey is important. The advertising engagement focused on using paid search and automated campaign formats to capture relevant demand, expand online reach, and generate trackable conversion activity.
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3 mt-12">
                        {/* Primary Button */}
                        <a
                            href="#brand-identity"
                            className="inline-flex items-center gap-2.5 pl-1.5 pr-6 py-1.5 bg-[#111111] hover:bg-[#222222] text-white rounded-md font-semibold text-sm transition-all duration-150"
                        >
                            <span className="w-8 h-8 rounded bg-[#5c44f2] flex items-center justify-center text-white shrink-0">
                                <svg
                                    className="w-4 h-4"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                </svg>
                            </span>
                            <span>See Brand Identity</span>
                        </a>

                        {/* Secondary Button */}
                        <a
                            href="#intro-call"
                            className="inline-flex items-center gap-2.5 pl-1.5 pr-6 py-1.5 bg-[#e5e7eb]/60 hover:bg-[#e5e7eb] text-[#111111] rounded-md font-semibold text-sm transition-all duration-150"
                        >
                            <span className="w-8 h-8 rounded bg-[#5c44f2] flex items-center justify-center text-white shrink-0">
                                <svg
                                    className="w-4 h-4"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                </svg>
                            </span>
                            <span>Book an Intro Call</span>
                        </a>
                    </div>

                </div>

            </div>


        </EdgeSectionWrapper>
    );
};

export default BrandIdentitySection;