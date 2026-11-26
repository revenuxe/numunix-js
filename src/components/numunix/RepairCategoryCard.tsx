import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { repairCardImage } from "@/content/repair-card-images";
import { REPAIR_PAGES, repairPageHref } from "@/content/repair-services";

export function SingleLineCardLabel({ text }: { text: string }) {
  return (
    <div
      data-card-label
      className="@container mt-1.5 min-w-0 whitespace-nowrap font-mono text-[10px] leading-[1.4] text-[#5d76a3] sm:text-[11px]"
    >
      <span
        className="inline-block whitespace-nowrap tracking-[0.04em]"
        style={{ fontSize: `min(11px, calc((100cqw - 2px) / ${text.length * 0.66}))` }}
        title={text}
      >
        {text}
      </span>
    </div>
  );
}

function repairNodeHref(slug: string, category: "electronics" | "appliances") {
  const service = REPAIR_PAGES.find((item) => item.slug === slug && item.category === category);
  if (!service) throw new Error("Repair card is missing its catalogue destination: " + slug);
  return repairPageHref(service);
}

export function RepairCategoryCard({
  name,
  phase,
  detail,
  slug,
  index,
  category,
  headingLevel = "h3",
}: {
  name: string;
  phase: string;
  detail: string;
  slug: string;
  index: number;
  category: "electronics" | "appliances";
  headingLevel?: "h3" | "h4";
}) {
  const HeadingTag = headingLevel;
  return (
    <Link
      href={repairNodeHref(slug, category)}
      data-service-card={slug}
      aria-label={`${phase}: ${name}, explore ${detail.toLowerCase()}`}
      className="group relative flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-[#c5d5eb] bg-linear-to-b from-white via-white to-[#f6f9ff] px-4 py-3.5 shadow-[inset_0_1px_0_1px_rgba(255,255,255,0.95),0_4px_10px_-3px_rgba(32,64,115,0.10),0_14px_24px_-12px_rgba(32,64,115,0.18)] transition duration-300 hover:-translate-y-1 hover:border-[#84aafa] hover:shadow-[inset_0_1px_0_1px_rgba(255,255,255,0.95),0_6px_14px_-4px_rgba(32,64,115,0.14),0_20px_30px_-14px_rgba(37,99,235,0.22)] active:translate-y-0 active:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_3px_8px_-3px_rgba(32,64,115,0.14)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transform-none motion-reduce:transition-none sm:px-5 sm:py-4"
    >
      <div className="flex min-w-0 items-center justify-between gap-1 border-b border-[#e7edf6] pb-2.5">
        <span className="flex min-w-0 items-center gap-1.5 whitespace-nowrap font-mono text-[8px] tracking-[0.06em] text-[#8394ae] min-[375px]:text-[9px] sm:gap-2 sm:text-[10px]">
          <span className="text-[#a8b7cc]">{String(index + 1).padStart(2, "0")}</span>
          {phase}
        </span>
        <span
          aria-hidden="true"
          className="grid size-6 shrink-0 place-items-center rounded-full border border-[#e1e9f5] bg-[#f8faff] text-[#6685b5] transition group-hover:border-primary group-hover:bg-primary group-hover:text-white sm:size-7"
        >
          <ArrowUpRight size={13} />
        </span>
      </div>
      <div className="relative mx-2 my-2.5 h-20 sm:my-3 sm:h-24">
        <Image
          src={repairCardImage(slug)}
          alt=""
          aria-hidden="true"
          fill
          sizes="(min-width: 1280px) 240px, (min-width: 768px) 180px, (min-width: 640px) 240px, 140px"
          className="object-contain transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
        />
      </div>
      <div className="@container min-h-[58px] min-w-0 border-t border-[#e7edf6] pt-2.5 text-left text-base sm:min-h-[62px] sm:pt-3 sm:text-xl lg:text-2xl">
        <HeadingTag
          className={`${headingLevel === "h4" ? "" : "whitespace-nowrap"} font-medium leading-tight tracking-[-0.025em] text-[#102a3d]`}
        >
          {name}
        </HeadingTag>
        <SingleLineCardLabel text={detail} />
      </div>
    </Link>
  );
}
