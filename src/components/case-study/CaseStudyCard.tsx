
import React from 'react';
import EdgeNotch from './EdgeNotch';

interface CaseStudyCardProps {
    image: string;
    imageAlt?: string;
    category: string;
    title: string;
    description: string;
    metric: string;
    metricLabel: string;
    className?: string;
}

export const CaseStudyCard: React.FC<CaseStudyCardProps> = ({
    image,
    imageAlt = 'Case study preview',
    category,
    title,
    description,
    metric,
    metricLabel,
    className = '',
}) => {
    return (
        <article
            className={`w-full mx-auto bg-white rounded group cursor-pointer overflow-hidden  font-sans ${className}`}
        >
            {/* Project Image */}


            <EdgeNotch

                bottomNotch
                notchColor="#ffffff"
                notchSize={10}
                className="bg-[#101629]"
            >
                <div className="relative w-full aspect-[16/10] overflow-hidden group">

                    <img
                        src={image}
                        alt={imageAlt}
                        className="w-full h-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                        loading="lazy"
                    />

                    <button
                        type="button"
                        className="absolute inset-0 m-auto w-fit h-fit px-7 py-3 bg-gradient-to-br from-[#272d57] via-[#353D6B] to-[#505B8C]  text-white font-medium text-sm rounded whitespace-nowrap opacity-0 invisible translate-y-3 transition-all duration-500 ease-out group-hover:opacity-100 uppercase group-hover:visible group-hover:translate-y-0 "
                    >
                        View our work
                    </button>

                </div>
            </EdgeNotch>

            {/* Project Information */}
            <div className="p-5 border border-t-0 border-gray-200">

                {/* Project Heading and Impact */}
                <div className="flex items-start justify-between gap-4">

                    {/* Project Details */}
                    <div className="flex-1 min-w-0">


                        <h2 className="text-xl font-semibold text-[#111111] leading-[1.2] tracking-[-0.025em]">
                            {title}
                        </h2>
                        <span className="text-[11px] font-semibold text-[#4a4a4a] uppercase block mt-1  tracking-[0.02em]">
                            {category}
                        </span>
                    </div>

                    <div className="w-px self-stretch bg-slate-200 shrink-0" />

                    {/* Project Impact */}
                    <div className="shrink-0 hidden xl:block text-right">
                        <div className="text-2xl font-semibold text-[#f24e1e] leading-none tracking-[-0.035em]">
                            {metric}
                        </div>

                        <div className="text-[11px] font-medium text-gray-500  uppercase mt-1 ">
                            {metricLabel}
                        </div>
                    </div>
                </div>

                {/* Separator */}
                <div className="w-full h-px bg-slate-200 my-2.5" />

                {/* Project Description */}
                <p className="leading-normal  line-clamp-2 text-[#4b5563] ">
                    {description}
                </p>
            </div>
        </article>
    );
};

export default CaseStudyCard;
