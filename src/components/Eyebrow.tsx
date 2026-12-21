import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  tone?: "blue" | "lime";
};

export default function Eyebrow({ children, tone = "blue" }: Props) {
  const color = tone === "lime" ? "text-lime before:text-lime" : "text-blue before:text-blue";
  return (
    <span
      className={`inline-block text-xs font-medium tracking-[.02em] before:align-[2px] before:text-[9px] before:content-['●_'] ${color}`}
    >
      {children}
    </span>
  );
}
