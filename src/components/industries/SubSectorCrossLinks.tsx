import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industryMicroVerticals } from "@/data/industry-micro-verticals";

interface SubSectorCrossLinksProps {
  slugs: string[];
  startIndex?: number;
  heading?: string;
  eyebrow?: string;
  description?: string;
  sectionClassName?: string;
}

/**
 * Renders standardized sub-sector cross-link cards from the central micro-verticals registry.
 * When `heading` is provided, wraps the grid in a full section block; otherwise renders as a grid continuation.
 */
export default function SubSectorCrossLinks({
  slugs,
  startIndex = 1,
  heading,
  eyebrow = "Granular Industry Solutions",
  description,
  sectionClassName = "py-20 bg-[#0A101A] border-t border-white/10"
}: SubSectorCrossLinksProps) {
  const items = slugs
    .map((slug) =>
      industryMicroVerticals.find((v) => v.href === `/industries/${slug}/`)
    )
    .filter((v): v is NonNullable<typeof v> => Boolean(v));

  if (items.length === 0) return null;

  const grid = (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 ${
        items.length === 1 ? "lg:grid-cols-2" : "lg:grid-cols-3"
      } gap-6 ${heading ? "" : "mt-6"}`}
    >
      {items.map((item, idx) => {
        const subNumber = String(startIndex + idx).padStart(2, "0");
        return (
          <Link
            key={item.href}
            href={item.href}
            className="p-6 rounded-2xl bg-[#0C121C] border border-[#6DA7BF]/30 hover:border-[#6DA7BF] transition-all duration-300 group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-[#6DA7BF]/15 text-[#6DA7BF] border border-[#6DA7BF]/30">
                  {item.badge}
                </span>
                <span className="text-xs font-mono text-[#6DA7BF]">
                  SUB-SECTOR {subNumber}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-[#6DA7BF] transition-colors mb-2">
                {item.title}
              </h3>
              <p className="text-xs text-slate-300 font-light leading-relaxed">
                {item.description}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 text-xs font-semibold text-[#6DA7BF] flex items-center justify-between">
              <span>View Engineering Guide</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        );
      })}
    </div>
  );

  if (!heading) {
    return grid;
  }

  return (
    <section className={sectionClassName}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#6DA7BF] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              {eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
              {heading}
            </h2>
            {description && (
              <p className="text-slate-400 text-sm mt-2 font-light max-w-xl">
                {description}
              </p>
            )}
          </div>
        </div>
        {grid}
      </div>
    </section>
  );
}
