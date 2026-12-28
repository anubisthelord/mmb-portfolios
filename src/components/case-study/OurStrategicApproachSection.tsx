
import React from 'react';

interface BeliefItem {
    id: number;
    title: string;
    description: string;
    icon: React.ReactNode;
}

export const OurStrategicApproachSection: React.FC = () => {
    const beliefs: BeliefItem[] = [
        {
            id: 1,
            title: 'Search Campaign Setup',
            description:
                'Building focused Google Search campaigns with the right targeting, keywords, and campaign settings to reach relevant audiences.',
            icon: (
                <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
                    <circle cx="13.5" cy="13.5" r="8.5" stroke="#6366F1" strokeWidth="3" />
                    <path d="M20 20L27 27" stroke="#6366F1" strokeWidth="3" strokeLinecap="round" />
                    <path d="M10 13.5H17M13.5 10V17" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" />
                </svg>
            ),
        },
        {
            id: 2,
            title: 'Ad Group Structuring',
            description:
                'Organizing keywords and ads into closely themed ad groups to improve campaign relevance, targeting precision, and ad performance.',
            icon: (
                <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
                    <rect x="11" y="3" width="10" height="7" rx="1.5" stroke="#10B981" strokeWidth="2.5" />
                    <rect x="3" y="22" width="10" height="7" rx="1.5" stroke="#10B981" strokeWidth="2.5" />
                    <rect x="19" y="22" width="10" height="7" rx="1.5" stroke="#10B981" strokeWidth="2.5" />
                    <path d="M16 10V15M8 22V18H24V22" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
        },
        {
            id: 3,
            title: 'Search Traffic Acquisition',
            description:
                'Attracting high-intent users through targeted search advertising, connecting relevant search queries with the right landing pages.',
            icon: (
                <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
                    <path d="M5 25L12 18L17 22L27 9" stroke="#F59E0B" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M20 9H27V16" stroke="#F59E0B" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M5 5V27H27" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
                </svg>
            ),
        },
        {
            id: 4,
            title: 'Performance Max Campaign Deployment',
            description:
                'Launching Performance Max campaigns with automated bidding and asset-based targeting to expand visibility across Google channels.',
            icon: (
                <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
                    <path d="M16 3L19.5 11L28 12L21.5 18L23 27L16 22.5L9 27L10.5 18L4 12L12.5 11L16 3Z" stroke="#EC4899" strokeWidth="2.5" strokeLinejoin="round" />
                    <circle cx="16" cy="16" r="3" fill="#EC4899" />
                </svg>
            ),
        },
        {
            id: 5,
            title: 'Automated Campaign Reach',
            description:
                'Expanding audience reach through Google automation, using machine learning to optimize placements, bidding, and campaign delivery.',
            icon: (
                <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
                    <circle cx="16" cy="16" r="4" fill="#06B6D4" />
                    <circle cx="16" cy="16" r="9" stroke="#06B6D4" strokeWidth="2" />
                    <path d="M16 2V7M16 25V30M2 16H7M25 16H30M6.1 6.1L9.6 9.6M22.4 22.4L25.9 25.9M25.9 6.1L22.4 9.6M9.6 22.4L6.1 25.9" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" />
                </svg>
            ),
        },
        {
            id: 6,
            title: 'Campaign Performance Tracking',
            description:
                'Monitoring campaign results through key performance indicators to understand delivery, identify trends, and guide ongoing optimization.',
            icon: (
                <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
                    <path d="M5 26V6M5 26H28" stroke="#8B5CF6" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M9 21L14 15L19 18L27 8" stroke="#8B5CF6" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="27" cy="8" r="2" fill="#8B5CF6" />
                </svg>
            ),
        },
    ];

    // const beliefs: BeliefItem[] = [
    //     {
    //         id: 1,
    //         title: 'Search Campaign Setup',
    //         description:
    //             'Building focused Google Search campaigns with the right targeting, keywords, and campaign settings to reach relevant audiences.',
    //         icon: (
    //             <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
    //                 <circle cx="13.5" cy="13.5" r="8.5" stroke="#272D57" strokeWidth="3" />
    //                 <path d="M20 20L27 27" stroke="#272D57" strokeWidth="3" strokeLinecap="round" />
    //                 <path d="M10 13.5H17M13.5 10V17" stroke="#272D57" strokeWidth="2" strokeLinecap="round" />
    //             </svg>
    //         ),
    //     },
    //     {
    //         id: 2,
    //         title: 'Ad Group Structuring',
    //         description:
    //             'Organizing keywords and ads into closely themed ad groups to improve campaign relevance, targeting precision, and ad performance.',
    //         icon: (
    //             <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
    //                 <rect x="11" y="3" width="10" height="7" rx="1.5" stroke="#272D57" strokeWidth="2.5" />
    //                 <rect x="3" y="22" width="10" height="7" rx="1.5" stroke="#272D57" strokeWidth="2.5" />
    //                 <rect x="19" y="22" width="10" height="7" rx="1.5" stroke="#272D57" strokeWidth="2.5" />
    //                 <path d="M16 10V15M8 22V18H24V22" stroke="#272D57" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    //             </svg>
    //         ),
    //     },
    //     {
    //         id: 3,
    //         title: 'Search Traffic Acquisition',
    //         description:
    //             'Attracting high-intent users through targeted search advertising, connecting relevant search queries with the right landing pages.',
    //         icon: (
    //             <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
    //                 <path d="M5 25L12 18L17 22L27 9" stroke="#272D57" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    //                 <path d="M20 9H27V16" stroke="#272D57" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    //                 <path d="M5 5V27H27" stroke="#272D57" strokeWidth="2" strokeLinecap="round" />
    //             </svg>
    //         ),
    //     },
    //     {
    //         id: 4,
    //         title: 'Performance Max Campaign Deployment',
    //         description:
    //             'Launching Performance Max campaigns with automated bidding and asset-based targeting to expand visibility across Google channels.',
    //         icon: (
    //             <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
    //                 <path d="M16 3L19.5 11L28 12L21.5 18L23 27L16 22.5L9 27L10.5 18L4 12L12.5 11L16 3Z" stroke="#272D57" strokeWidth="2.5" strokeLinejoin="round" />
    //                 <circle cx="16" cy="16" r="3" fill="#272D57" />
    //             </svg>
    //         ),
    //     },
    //     {
    //         id: 5,
    //         title: 'Automated Campaign Reach',
    //         description:
    //             'Expanding audience reach through Google automation, using machine learning to optimize placements, bidding, and campaign delivery.',
    //         icon: (
    //             <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
    //                 <circle cx="16" cy="16" r="4" fill="#272D57" />
    //                 <circle cx="16" cy="16" r="9" stroke="#272D57" strokeWidth="2" />
    //                 <path d="M16 2V7M16 25V30M2 16H7M25 16H30M6.1 6.1L9.6 9.6M22.4 22.4L25.9 25.9M25.9 6.1L22.4 9.6M9.6 22.4L6.1 25.9" stroke="#272D57" strokeWidth="2" strokeLinecap="round" />
    //             </svg>
    //         ),
    //     },
    //     {
    //         id: 6,
    //         title: 'Campaign Performance Tracking',
    //         description:
    //             'Monitoring campaign results through key performance indicators to understand delivery, identify trends, and guide ongoing optimization.',
    //         icon: (
    //             <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
    //                 <path d="M5 26V6M5 26H28" stroke="#272D57" strokeWidth="2.5" strokeLinecap="round" />
    //                 <path d="M9 21L14 15L19 18L27 8" stroke="#272D57" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    //                 <circle cx="27" cy="8" r="2" fill="#272D57" />
    //             </svg>
    //         ),
    //     },
    // ];

    // const beliefs: BeliefItem[] = [
    //     {
    //         id: 1,
    //         title: 'Search Advertising Framework',
    //         description:
    //             'Search Campaign Setup → Ad Group Structuring → Search Traffic Acquisition → Conversion Measurement',
    //         icon: (
    //             <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
    //                 <circle cx="13.5" cy="13.5" r="8.5" stroke="#6366F1" strokeWidth="2.5" />
    //                 <path d="M20 20L27 27" stroke="#6366F1" strokeWidth="2.5" strokeLinecap="round" />
    //                 <path d="M10 13.5H17M13.5 10V17" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" />
    //             </svg>
    //         ),
    //     },
    //     {
    //         id: 2,
    //         title: 'Performance Max Framework',
    //         description:
    //             'Performance Max Campaign Deployment → Automated Campaign Reach → Traffic Acquisition → Conversion Measurement',
    //         icon: (
    //             <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
    //                 <path
    //                     d="M16 3L19.5 11L28 12L21.5 18L23 27L16 22.5L9 27L10.5 18L4 12L12.5 11L16 3Z"
    //                     stroke="#10B981"
    //                     strokeWidth="2.5"
    //                     strokeLinejoin="round"
    //                 />
    //                 <circle cx="16" cy="16" r="3" fill="#10B981" />
    //             </svg>
    //         ),
    //     },
    //     {
    //         id: 3,
    //         title: 'Performance Monitoring Framework',
    //         description:
    //             'Campaign Performance Tracking → Ad Group Analysis → CPC Monitoring → Conversion Evaluation',
    //         icon: (
    //             <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
    //                 <path
    //                     d="M5 26V6M5 26H28"
    //                     stroke="#F59E0B"
    //                     strokeWidth="2.5"
    //                     strokeLinecap="round"
    //                 />
    //                 <path
    //                     d="M9 21L14 15L19 18L27 8"
    //                     stroke="#F59E0B"
    //                     strokeWidth="2.5"
    //                     strokeLinecap="round"
    //                     strokeLinejoin="round"
    //                 />
    //                 <circle cx="27" cy="8" r="2" fill="#F59E0B" />
    //             </svg>
    //         ),
    //     },
    // ];

    return (
        <section className="w-full bg-white font-sans text-[#111827] py-24 px-6 md:px-12 lg:px-20">
            <div className="container mx-auto">

                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8   pb-12">
                    <div className="max-w-3xl">
                        {/* <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#6366F1] mb-5">
                            <span className="w-7 h-[2px] bg-[#6366F1]" />
                            What We Believe
                        </span> */}

                        <h2 className="text-3xl md:text-4xl xl:text-5xl font-semibold leading-[1.12] tracking-tight text-[#272D57]">
                            A Thoughtful  <br />  Approach to
                            <span className="text-[#d53333]">  Better Outcomes</span>
                        </h2>
                    </div>

                    <p className="max-w-2xl text-base   text-[#64748B] ">
                        MMB adopted a performance advertising strategy built around two Google Ads campaign formats: Search and Performance Max. The approach combined search-led audience acquisition with broader campaign reach, supported by conversion tracking and campaign-level performance monitoring.
                    </p>
                </div>

                {/* Belief Grid */}
                <div className="bg-[radial-gradient(circle,#E8EAF0_1.2px,transparent_1.9px)] [background-size:5px_5px] p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {beliefs.map((belief) => (
                            <div
                                key={belief.id}
                                className="group min-w-0 bg-white p-5 2xl:p-8"
                            >
                                {/* Icon */}
                                <div className="w-12 h-12 flex items-center justify-center rounded-md bg-[#F1F2FF] mb-7 transition-transform duration-300 ">
                                    {belief.icon}
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-semibold tracking-tight text-[#111827] mb-2">
                                    {belief.title}
                                </h3>

                                <p className="leading-snug text-[#64748B]">
                                    {belief.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OurStrategicApproachSection;
