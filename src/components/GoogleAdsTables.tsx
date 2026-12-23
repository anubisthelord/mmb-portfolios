
import React, { useState } from 'react';
import {
    Plus,
    Filter,
    Search,
    ListFilter,
    Columns3,
    BarChart2,
    Download,
    Maximize2,
    MoreVertical,
    ChevronDown,
    ArrowDown,
    Folder,
    HelpCircle,
    PauseCircle,
    FileSearch,
} from 'lucide-react';

interface CampaignRow {
    id: string;
    name: string;
    type: string;
    status: 'enabled' | 'paused';
    hasIcon?: boolean;
    impr: string;
    clicks: string;
    clicksIsLink?: boolean;
    ctr: string;
    conv: string;
    avgCpc: string;
    cost: string;
    costIsLink?: boolean;
}

interface AdGroupRow {
    id: string;
    name: string;
    type: string;
    status: 'enabled' | 'paused';
    impr: string;
    clicks: string;
    clicksIsLink?: boolean;
    ctr: string;
    conversions: string;
    avgCost: string;
    cost: string;
    costIsLink?: boolean;
}

const CAMPAIGN_DATA: CampaignRow[] = [
    {
        id: 'c1',
        name: 'Search Campaign (W1)',
        type: 'Search',
        status: 'enabled',
        hasIcon: true,
        impr: '4,918',
        clicks: '387',
        clicksIsLink: true,
        ctr: '7.87%',
        conv: '65.00',
        avgCpc: '£0.60',
        cost: '£232.36',
        costIsLink: true,
    },
    {
        id: 'c2',
        name: 'Performance Max Campaign (W)',
        type: 'Performance Max',
        status: 'enabled',
        impr: '11,088',
        clicks: '351',
        clicksIsLink: false,
        ctr: '3.17%',
        conv: '50.00',
        avgCpc: '£0.73',
        cost: '£257.89',
        costIsLink: true,
    },
];

const AD_GROUP_DATA: AdGroupRow[] = [
    {
        id: 'ag1',
        name: 'W cellar design',
        type: 'Standard',
        status: 'enabled',
        impr: '3,859',
        clicks: '307',
        clicksIsLink: true,
        ctr: '7.96%',
        conversions: '51.00',
        avgCost: '£0.61',
        cost: '£186.33',
        costIsLink: true,
    },
    {
        id: 'ag2',
        name: 'Cellar',
        type: 'Standard',
        status: 'enabled',
        impr: '1,059',
        clicks: '80',
        clicksIsLink: true,
        ctr: '7.55%',
        conversions: '14.00',
        avgCost: '£0.58',
        cost: '£46.03',
        costIsLink: true,
    },
    {
        id: 'ag3',
        name: 'DSA',
        type: 'Dynamic',
        status: 'paused',
        impr: '0',
        clicks: '0',
        clicksIsLink: false,
        ctr: '—',
        conversions: '0.00',
        avgCost: '—',
        cost: '£0.00',
        costIsLink: false,
    },
];

const ToolbarAction: React.FC<{
    icon: React.ReactNode;
    label: string;
}> = ({ icon, label }) => (
    <button
        type="button"
        className="flex flex-col items-center justify-center gap-1 rounded px-2 py-1 text-base text-gray-600 transition hover:bg-gray-100 hover:text-gray-900"
    >
        <span className="text-gray-600">{icon}</span>
        <span className="text-base font-medium leading-none">{label}</span>
    </button>
);

const TableToolbar: React.FC = () => (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-4 py-2">
        <div className="flex items-center gap-4">
            <button
                type="button"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1a73e8] text-white shadow-sm transition hover:bg-[#1557b0]"
                aria-label="Create new"
            >
                <Plus className="h-5 w-5" />
            </button>

            <button
                type="button"
                className="flex items-center gap-2 text-base font-medium text-gray-600 transition hover:text-gray-900"
            >
                <Filter className="h-4 w-4 text-gray-500" />
                <span>Add filter</span>
            </button>
        </div>

        <div className="flex items-center gap-1 sm:gap-4">
            <ToolbarAction icon={<Search className="h-4 w-4" />} label="Search" />
            <ToolbarAction icon={<ListFilter className="h-4 w-4" />} label="Segment" />
            <ToolbarAction icon={<Columns3 className="h-4 w-4" />} label="Columns" />
            <ToolbarAction icon={<BarChart2 className="h-4 w-4" />} label="Reports" />
            <ToolbarAction icon={<Download className="h-4 w-4" />} label="Download" />
            <ToolbarAction icon={<Maximize2 className="h-4 w-4" />} label="Expand" />
            <ToolbarAction icon={<MoreVertical className="h-4 w-4" />} label="More" />

            <div className="mx-1 h-7 w-px bg-gray-200" />

            <button
                type="button"
                className="rounded p-1.5 text-gray-600 transition hover:bg-gray-100"
                aria-label="Toggle toolbar"
            >
                <ChevronDown className="h-4 w-4" />
            </button>
        </div>
    </div>
);

const checkboxClass =
    "h-4 w-4 cursor-pointer rounded border-gray-400 accent-[#1a73e8]";

const headerCellClass =
    "border-r border-gray-200 px-3 py-2.5 text-base font-medium";

const dataCellClass =
    "border-r border-gray-200 px-3 py-2.5 text-base text-gray-800";

const numberCellClass =
    `${dataCellClass} text-right tabular-nums`;

const linkClass =
    "text-base text-[#1a73e8] hover:underline";

export const GoogleAdsTables: React.FC = () => {
  

    const [selectedCampaigns, setSelectedCampaigns] = useState<string[]>([]);
    const [selectedAdGroups, setSelectedAdGroups] = useState<string[]>([]);

    const toggleAllCampaigns = () => {
        setSelectedCampaigns(
            selectedCampaigns.length === CAMPAIGN_DATA.length
                ? []
                : CAMPAIGN_DATA.map((c) => c.id)
        );
    };

    const toggleCampaign = (id: string) => {
        setSelectedCampaigns((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };

    const toggleAllAdGroups = () => {
        setSelectedAdGroups(
            selectedAdGroups.length === AD_GROUP_DATA.length
                ? []
                : AD_GROUP_DATA.map((g) => g.id)
        );
    };

    const toggleAdGroup = (id: string) => {
        setSelectedAdGroups((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };

    return (
        <div className="space-y-5 py-5 font-sans text-base text-[#202124]">

            {/* CAMPAIGNS */}
            <section className="overflow-hidden rounded-lg  border border-gray-200 bg-white shadow-sm">

                {/* Header */}
                <div className="flex flex-wrap border-b border-gray-200 items-center justify-between gap-4 px-5 py-4">
                    <h2 className="text-xl font-semibold text-[#3c4043]">
                        Campaigns
                    </h2>
                </div>

                {/* Tabs */}


                <TableToolbar />

                {/* Campaign Table */}
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[900px] border-collapse text-left text-base">
                        <thead>
                            <tr className="border-b border-gray-200 text-gray-600">
                                <th className="w-10 px-4 py-2.5 text-center">
                                    <input
                                        type="checkbox"
                                        checked={
                                            CAMPAIGN_DATA.length > 0 &&
                                            selectedCampaigns.length === CAMPAIGN_DATA.length
                                        }
                                        onChange={toggleAllCampaigns}
                                        className={checkboxClass}
                                    />
                                </th>

                                <th className="w-8 px-1 py-2.5">
                                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-gray-600" />
                                </th>

                                <th className={`${headerCellClass} min-w-[260px]`}>
                                    Campaign
                                </th>

                                <th className={`${headerCellClass} w-[150px] leading-tight`}>
                                    Campaign

                                    type
                                </th>

                                <th className={`${headerCellClass} text-right`}>Impr.</th>
                                <th className={`${headerCellClass} text-right`}>Clicks</th>
                                <th className={`${headerCellClass} text-right`}>CTR</th>

                                <th className={`${headerCellClass} text-right`}>
                                    <span className="inline-flex items-center justify-end gap-1">
                                        <ArrowDown className="h-3.5 w-3.5 text-gray-700" />
                                        Conv
                                    </span>
                                </th>

                                <th className={`${headerCellClass} text-right`}>
                                    Avg. CPC
                                </th>

                                <th className="px-4 py-2.5 text-right text-base font-medium">
                                    Cost
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {/* Drafts */}
                            <tr className="border-b border-gray-200 bg-[#e6f4ea]/70 text-gray-700">
                                <td className="px-4 py-2 text-center" />

                                <td className="px-1 py-2 text-center">
                                    <ChevronDown className="inline h-4 w-4 text-gray-600" />
                                </td>

                                <td className="border-r border-gray-200 px-3 py-2 text-base">
                                    <div className="flex items-center gap-2">
                                        <Folder className="h-4 w-4 fill-gray-500 text-gray-500" />
                                        <span>Drafts in progress: 0</span>
                                    </div>
                                </td>

                                <td className="border-r border-gray-200" />
                                <td className="border-r border-gray-200" />
                                <td className="border-r border-gray-200" />
                                <td className="border-r border-gray-200" />
                                <td className="border-r border-gray-200" />
                                <td className="border-r border-gray-200" />
                                <td />
                            </tr>

                            {/* Campaign Rows */}
                            {CAMPAIGN_DATA.map((row) => (
                                <tr
                                    key={row.id}
                                    className="border-b border-gray-200 text-base hover:bg-gray-50"
                                >
                                    <td className="px-4 py-2.5 text-center">
                                        <input
                                            type="checkbox"
                                            checked={selectedCampaigns.includes(row.id)}
                                            onChange={() => toggleCampaign(row.id)}
                                            className={checkboxClass}
                                        />
                                    </td>

                                    <td className="px-1 py-2.5">
                                        <span
                                            className={`inline-block h-2.5 w-2.5 rounded-full ${row.status === 'enabled'
                                                ? 'bg-[#188038]'
                                                : 'bg-gray-400'
                                                }`}
                                        />
                                    </td>

                                    <td className="border-r border-gray-200 px-3 py-2.5">
                                        <div className="flex items-center gap-2">
                                            {row.hasIcon && (
                                                <FileSearch className="h-4 w-4 shrink-0 text-gray-500" />
                                            )}

                                            <a href="#" className={linkClass}>
                                                {row.name}
                                            </a>
                                        </div>
                                    </td>

                                    <td className={`${dataCellClass} text-gray-700`}>
                                        {row.type}
                                    </td>

                                    <td className={numberCellClass}>{row.impr}</td>

                                    <td className={`${dataCellClass} text-right tabular-nums`}>
                                        {row.clicksIsLink ? (
                                            <a href="#" className={linkClass}>
                                                {row.clicks}
                                            </a>
                                        ) : (
                                            row.clicks
                                        )}
                                    </td>

                                    <td className={numberCellClass}>{row.ctr}</td>
                                    <td className={numberCellClass}>{row.conv}</td>
                                    <td className={numberCellClass}>{row.avgCpc}</td>

                                    <td className="px-4 py-2.5 text-right text-base tabular-nums">
                                        {row.costIsLink ? (
                                            <a href="#" className={linkClass}>
                                                {row.cost}
                                            </a>
                                        ) : (
                                            row.cost
                                        )}
                                    </td>
                                </tr>
                            ))}

                            {/* Campaign Totals */}
                            <tr className="bg-white text-base font-medium text-gray-700">
                                <td className="px-4 py-2.5" />
                                <td className="px-1 py-2.5" />

                                <td className="border-r border-gray-200 px-3 py-2.5">
                                    <div className="flex items-center gap-1.5">
                                        <span>
                                            Total: All enabled campaigns in your current view
                                        </span>
                                        <HelpCircle className="h-3.5 w-3.5 shrink-0 text-gray-400" />
                                    </div>
                                </td>

                                <td className="border-r border-gray-200" />

                                <td className={`${numberCellClass} font-medium`}>16,006</td>
                                <td className={`${numberCellClass} font-medium`}>738</td>
                                <td className={`${numberCellClass} font-medium`}>4.61%</td>
                                <td className={`${numberCellClass} font-medium`}>115.00</td>
                                <td className={`${numberCellClass} font-medium`}>£0.66</td>

                                <td className="px-4 py-2.5 text-right text-base font-medium tabular-nums">
                                    £490.25
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            {/* AD GROUPS */}
            <section className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">

                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 px-5 py-4">
                    <h2 className="text-xl font-semibold text-[#3c4043]">
                        Ad groups
                    </h2>
                </div>

                <TableToolbar />

                {/* Ad Group Table */}
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[900px] border-collapse text-left text-base">
                        <thead>
                            <tr className="border-b border-gray-200 text-gray-600">
                                <th className="w-10 px-4 py-2.5 text-center">
                                    <input
                                        type="checkbox"
                                        checked={
                                            AD_GROUP_DATA.length > 0 &&
                                            selectedAdGroups.length === AD_GROUP_DATA.length
                                        }
                                        onChange={toggleAllAdGroups}
                                        className={checkboxClass}
                                    />
                                </th>

                                <th className="w-8 px-1 py-2.5">
                                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-gray-600" />
                                </th>

                                <th className={`${headerCellClass} min-w-[260px]`}>
                                    Ad group
                                </th>

                                <th className={`${headerCellClass} w-[150px] leading-tight`}>
                                    Ad group

                                    type
                                </th>

                                <th className={`${headerCellClass} text-right`}>Impr.</th>
                                <th className={`${headerCellClass} text-right`}>Clicks</th>
                                <th className={`${headerCellClass} text-right`}>CTR</th>
                                <th className={`${headerCellClass} text-right`}>
                                    Conversions
                                </th>
                                <th className={`${headerCellClass} text-right`}>
                                    Avg. cost
                                </th>

                                <th className="px-4 py-2.5 text-right text-base font-medium">
                                    Cost
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {/* Ad Group Rows */}
                            {AD_GROUP_DATA.map((row) => (
                                <tr
                                    key={row.id}
                                    className="border-b border-gray-200 text-base hover:bg-gray-50"
                                >
                                    <td className="px-4 py-2.5 text-center">
                                        <input
                                            type="checkbox"
                                            checked={selectedAdGroups.includes(row.id)}
                                            onChange={() => toggleAdGroup(row.id)}
                                            className={checkboxClass}
                                        />
                                    </td>

                                    <td className="px-1 py-2.5">
                                        {row.status === 'enabled' ? (
                                            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#188038]" />
                                        ) : (
                                            <PauseCircle className="h-3.5 w-3.5 fill-gray-500 text-white" />
                                        )}
                                    </td>

                                    <td className="border-r border-gray-200 px-3 py-2.5">
                                        <a href="#" className={linkClass}>
                                            {row.name}
                                        </a>
                                    </td>

                                    <td className={`${dataCellClass} text-gray-700`}>
                                        {row.type}
                                    </td>

                                    <td className={numberCellClass}>{row.impr}</td>

                                    <td className={`${dataCellClass} text-right tabular-nums`}>
                                        {row.clicksIsLink ? (
                                            <a href="#" className={linkClass}>
                                                {row.clicks}
                                            </a>
                                        ) : (
                                            row.clicks
                                        )}
                                    </td>

                                    <td className={numberCellClass}>{row.ctr}</td>
                                    <td className={numberCellClass}>{row.conversions}</td>
                                    <td className={numberCellClass}>{row.avgCost}</td>

                                    <td className="px-4 py-2.5 text-right text-base tabular-nums">
                                        {row.costIsLink ? (
                                            <a href="#" className={linkClass}>
                                                {row.cost}
                                            </a>
                                        ) : (
                                            row.cost
                                        )}
                                    </td>
                                </tr>
                            ))}

                            {/* Ad Group Totals */}
                            <tr className="bg-white text-base font-medium text-gray-700">
                                <td className="px-4 py-2.5" />
                                <td className="px-1 py-2.5" />

                                <td className="border-r border-gray-200 px-3 py-2.5">
                                    <div className="flex items-center gap-1.5">
                                        <span className="truncate">
                                            Total: All but removed ad groups in your c...
                                        </span>
                                        <HelpCircle className="h-3.5 w-3.5 shrink-0 text-gray-400" />
                                    </div>
                                </td>

                                <td className="border-r border-gray-200" />

                                <td className={`${numberCellClass} font-medium`}>4,918</td>
                                <td className={`${numberCellClass} font-medium`}>387</td>
                                <td className={`${numberCellClass} font-medium`}>7.87%</td>
                                <td className={`${numberCellClass} font-medium`}>65.00</td>
                                <td className={`${numberCellClass} font-medium`}>£0.60</td>

                                <td className="px-4 py-2.5 text-right text-base font-medium tabular-nums">
                                    £232.36
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
};

export default GoogleAdsTables;
