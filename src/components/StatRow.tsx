
import type { ComponentType, SVGProps } from "react";

import {
  Eye,
  Search,
  BarChart3,
  MousePointerClick,
  Target,
  TrendingUp,
  ChartNoAxesCombined,
  MousePointer,
  PoundSterling,
  Coins,
  Wallet,
  Calculator,
} from "lucide-react";

import { IMAGES } from "../constants";
import { card, imgFill, statBase } from "../ui";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

type BackgroundIconsProps = {
  icons: IconComponent[];
};

const iconGroups: IconComponent[][] = [
  [Eye, Search, BarChart3, Target, ChartNoAxesCombined, MousePointer],
  [MousePointerClick, Target, TrendingUp, Search, BarChart3, Eye],
  [],
  [PoundSterling, Coins, Wallet, Calculator, TrendingUp, ChartNoAxesCombined],
];

const iconPositions = [
  { right: "8%", top: "12%", size: 54, rotate: -12 },
  { right: "35%", top: "8%", size: 34, rotate: 15 },
  { right: "12%", top: "48%", size: 42, rotate: 8 },
  { right: "57%", top: "37%", size: 30, rotate: -18 },
  { right: "35%", top: "65%", size: 46, rotate: 12 },
  { right: "72%", top: "12%", size: 26, rotate: -8 },
];

function BackgroundIcons({ icons }: BackgroundIconsProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden text-[#272D57]"
    >
      {icons.map((Icon, index) => {
        const position = iconPositions[index];

        return (
          <Icon
            key={index}
            strokeWidth={1.5}
            className="absolute "
            style={{
              right: position.right,
              top: position.top,
              width: position.size,
              height: position.size,
              transform: `rotate(${position.rotate}deg)`,
              opacity: 0.08,
            }}
          />
        );
      })}
    </div>
  );
}

export default function StatRow() {
  return (
    <section
      aria-label="Headline figures"
      className="grid grid-cols-[1fr_1fr_1.1fr_1fr] gap-3.5 max-xl:grid-cols-2 max-[390px]:grid-cols-1"
    >
      {/* Impressions */}
      <div className={`${card} ${statBase} relative flex flex-col overflow-hidden`}>
        <BackgroundIcons icons={iconGroups[0]} />

        <div className="relative z-10 mt-auto">
          <strong className="block text-[42px] font-semibold leading-none tracking-[-0.05em]">
            16,006+
          </strong>
          <p className="mt-3 text-sm text-muted">
            Advertising impressions
          </p>
        </div>
      </div>

      {/* Click-through rate */}
      <div
        className={`${card} ${statBase} relative flex flex-col overflow-hidden border-lime bg-lime`}
      >
        <BackgroundIcons icons={iconGroups[1]} />

        <div className="relative z-10 mt-auto">
          <strong className="block text-[42px] font-semibold leading-none tracking-[-0.05em]">
            4.61%
          </strong>
          <p className="mt-3 text-sm text-ink">
            Overall click-through rate
          </p>
          <p className="mt-1.5 text-xs text-ink/65">
            Search 7.87% · Performance Max 3.17%
          </p>
        </div>
      </div>

      {/* Conversions */}
      <figure
        className={`${card} relative m-0 min-h-[220px] overflow-hidden border-0 !p-0`}
      >
        <img
          src={IMAGES.detail}
          alt="Cellar Maison wine cellar detail"
          loading="lazy"
          className={`${imgFill} absolute inset-0`}
        />

        <figcaption className="absolute bottom-4 left-4 text-white">
          <strong className="block text-[42px] font-semibold leading-none tracking-[-0.05em]">
            115
          </strong>
          <p className="mt-2 text-sm font-medium">
            Conversions recorded
          </p>
        </figcaption>
      </figure>

      {/* Cost per conversion */}
      <div className={`${card} ${statBase} relative flex flex-col overflow-hidden`}>
        <BackgroundIcons icons={iconGroups[3]} />

        <div className="relative z-10 mt-auto">
          <strong className="block text-[42px] font-semibold leading-none tracking-[-0.05em]">
            £4.26
          </strong>
          <p className="mt-3 text-sm text-muted">
            Calculated cost per conversion
          </p>
          <p className="mt-1.5 text-xs text-body">
            Average CPC £0.66 · 738 clicks
          </p>
        </div>
      </div>
    </section>
  );
}
