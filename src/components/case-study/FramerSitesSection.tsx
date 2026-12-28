
import React from "react";

interface SiteRow {
    siteName: string;
    siteUrl?: string;
    whatTheyDo: string;
    whatWeDidText: string;
    caseLinkText?: string;
    caseLinkUrl?: string;
    languages: string[];
}

export const FramerSitesSection: React.FC = () => {
    const sites: SiteRow[] = [
        {
            siteName: "ChargeBlock",
            siteUrl: "#",
            whatTheyDo: "Compact battery storage",
            whatWeDidText: "Brand identity and a site with a page for each sector.",
            caseLinkText: "ChargeBlock case",
            caseLinkUrl: "#",
            languages: ["Dutch", "English"],
        },
        {
            siteName: "Sully.ai",
            siteUrl: "#",
            whatTheyDo: "AI employees for healthcare (YC S21)",
            whatWeDidText: "Product interface, design system and website.",
            caseLinkText: "Sully.ai case",
            caseLinkUrl: "#",
            languages: ["English"],
        },
        {
            siteName: "RobotX",
            siteUrl: "#",
            whatTheyDo: "Audit automation for audit firms",
            whatWeDidText: "Brand and site in 2025, rebuilt for AI search in 2026.",
            caseLinkText: "RobotX case",
            caseLinkUrl: "#",
            languages: ["English"],
        },
        {
            siteName: "Watermelon",
            siteUrl: "#",
            whatTheyDo: "AI agent for customer service",
            whatWeDidText: "Moved from Next.js, so marketing edits its own pages.",
            caseLinkText: "Next.js to Framer",
            caseLinkUrl: "#",
            languages: ["Dutch", "English"],
        },
        {
            siteName: "Tenpu",
            siteUrl: "#",
            whatTheyDo: "Tender platform for public buyers",
            whatWeDidText: "Moved from WordPress, with the old addresses redirected.",
            caseLinkText: "WordPress to Framer",
            caseLinkUrl: "#",
            languages: ["Dutch", "English"],
        },
        {
            siteName: "Elephant",
            siteUrl: "#",
            whatTheyDo: "Architecture and urban planning studio",
            whatWeDidText: "Moved from ProcessWire.",
            caseLinkText: "ProcessWire to Framer",
            caseLinkUrl: "#",
            languages: ["Dutch", "English"],
        },
    ];

    return (
        <section className="w-full bg-white font-sans text-[#111827] py-20 md:py-24 px-6 md:px-12 lg:px-20">
            <div className="container mx-auto">

                {/* Section Header */}
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-12">

                    {/* Heading */}
                    <div className="max-w-3xl">
                        <h2 className="text-3xl md:text-4xl xl:text-5xl font-semibold leading-[1.12] tracking-tight text-[#272D57]">
                            Nine Framer Sites
                            <br />
                            <span className="text-[#d53333]">
                                Built and Live Today
                            </span>
                        </h2>
                    </div>

                    {/* Description */}
                    <p className="max-w-2xl text-base leading-relaxed text-[#64748B]">
                        Three moved from Next.js, WordPress or ProcessWire, and six
                        run in more than one language. Each one answers with
                        "Server: Framer" in its response headers, so you can
                        check the platform yourself.
                    </p>
                </div>

                {/* Sites Table */}
                <div className="bg-[radial-gradient(circle,#E8EAF0_1.2px,transparent_1.9px)] [background-size:5px_5px] p-2 md:p-3">
                    <div className="bg-white overflow-hidden">

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[840px] border-collapse text-left">

                                {/* Table Header */}
                                <thead>
                                    <tr className="border-b border-[#E8EAF0]">
                                        <th className="w-[18%] px-5 py-5 text-xs font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                                            Site
                                        </th>

                                        <th className="w-[26%] px-5 py-5 text-xs font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                                            What They Do
                                        </th>

                                        <th className="w-[38%] px-5 py-5 text-xs font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                                            What We Did
                                        </th>

                                        <th className="w-[18%] px-5 py-5 text-xs font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                                            Languages
                                        </th>
                                    </tr>
                                </thead>

                                {/* Table Body */}
                                <tbody>
                                    {sites.map((site) => (
                                        <tr
                                            key={site.siteName}
                                            className="group border-b border-[#E8EAF0] last:border-b-0 hover:bg-[#F8F9FC] transition-colors duration-200"
                                        >
                                            {/* Site */}
                                            <td className="px-5 py-6 align-top">
                                                <a
                                                    href={site.siteUrl}
                                                    className="inline-flex items-center gap-2 text-base font-semibold text-[#272D57] underline decoration-[#272D57]/30 underline-offset-4 decoration-1 hover:text-[#d53333] hover:decoration-[#d53333] transition-colors"
                                                >
                                                    {site.siteName}
                                                </a>
                                            </td>

                                            {/* What They Do */}
                                            <td className="px-5 py-6 align-top">
                                                <p className="text-[15px] leading-relaxed text-[#475569]">
                                                    {site.whatTheyDo}
                                                </p>
                                            </td>

                                            {/* What We Did */}
                                            <td className="px-5 py-6 align-top">
                                                <p className="text-[15px] leading-relaxed text-[#475569]">
                                                    {site.whatWeDidText}{" "}
                                                    {site.caseLinkText && (
                                                        <a
                                                            href={site.caseLinkUrl}
                                                            className="inline font-semibold text-[#272D57] underline decoration-[#272D57]/30 underline-offset-4 decoration-1 hover:text-[#d53333] hover:decoration-[#d53333] transition-colors"
                                                        >
                                                            {site.caseLinkText}
                                                        </a>
                                                    )}
                                                </p>
                                            </td>

                                            {/* Languages */}
                                            <td className="px-5 py-6 align-top">
                                                <div className="flex flex-wrap gap-2">
                                                    {site.languages.map((language) => (
                                                        <span
                                                            key={language}
                                                            className="inline-flex items-center px-2.5 py-1 text-xs font-medium text-[#475569] bg-[#F1F2FF]"
                                                        >
                                                            {language}
                                                        </span>
                                                    ))}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default FramerSitesSection;
