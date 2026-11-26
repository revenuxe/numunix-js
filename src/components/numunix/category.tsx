"use client";
import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { resolveHref } from "@/lib/route-href";
import { Check, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  REPAIR_HOME_PATHS,
  CATEGORY_STORAGE_KEY,
  selectedRepairCategory,
} from "@/content/category-selection";

export type RepairCategory = "electronics" | "appliances";

const CategoryContext = createContext<{
  category: RepairCategory;
} | null>(null);
const SelectionContext = createContext<{
  category: RepairCategory;
  select: (category: RepairCategory) => void;
} | null>(null);

export function CategorySelectionProvider({ children }: { children: ReactNode }) {
  const [category, setCategory] = useState<RepairCategory>("electronics");
  const select = useCallback((value: RepairCategory) => {
    setCategory(value);
    try {
      localStorage.setItem(CATEGORY_STORAGE_KEY, value);
    } catch {
      /* Storage may be unavailable. */
    }
  }, []);
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(CATEGORY_STORAGE_KEY);
    } catch {
      /* Keep selection in memory when storage is unavailable. */
    }
    select(
      saved
        ? selectedRepairCategory(saved)
        : window.location.pathname.startsWith("/appliances")
          ? "appliances"
          : "electronics",
    );
  }, [select]);
  return (
    <SelectionContext.Provider value={{ category, select }}>{children}</SelectionContext.Provider>
  );
}

export function useCategorySelection() {
  return useContext(SelectionContext);
}

export function CategoryProvider({
  children,
  category,
}: {
  children: ReactNode;
  category: RepairCategory;
}) {
  return <CategoryContext.Provider value={{ category }}>{children}</CategoryContext.Provider>;
}

/** Returns null when the page has no provider (interior pages stay unchanged). */
export function useCategory() {
  const local = useContext(CategoryContext);
  const selection = useContext(SelectionContext);
  return local ?? selection;
}

const OPTIONS: { value: RepairCategory; label: string }[] = [
  { value: "electronics", label: "ELECTRONICS" },
  { value: "appliances", label: "APPLIANCES" },
];

/** Compact category selector for the homepage header. */
export function CategoryToggle({ className = "" }: { className?: string }) {
  const ctx = useCategory();
  const isOverview = usePathname() === "/";
  const selection = useCategorySelection();
  if (!ctx) return null;
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          aria-label="Repair category"
          size="sm"
          className={`h-8 w-[124px] shrink-0 justify-between gap-1.5 border border-primary/60 px-2.5 font-mono text-[10px] tracking-normal shadow-none [&>svg]:size-3 sm:h-9 sm:w-[132px] ${className}`}
        >
          {isOverview
            ? "HOME"
            : OPTIONS.find((option) => option.value === ctx.category)?.label}
          <ChevronDown className="opacity-80" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        onCloseAutoFocus={(event) => event.preventDefault()}
        className="z-[70] min-w-[160px] border-border bg-white text-foreground motion-reduce:animate-none"
      >
        <DropdownMenuItem asChild className="px-3 py-3 font-mono text-[11px]">
          <Link href="/" aria-current={isOverview ? "page" : undefined}>
            HOME{isOverview && <Check className="ml-auto size-3" />}
          </Link>
        </DropdownMenuItem>
        {OPTIONS.map((option) => (
          <DropdownMenuItem
            key={option.value}
            asChild
            className="px-3 py-3 font-mono text-[11px] tracking-normal focus:bg-primary focus:text-primary-foreground"
          >
            <Link
              href={REPAIR_HOME_PATHS[option.value]}
              onClick={() => selection?.select(option.value)}
              aria-current={!isOverview && ctx.category === option.value ? "page" : undefined}
            >
              {option.label}
              {!isOverview && ctx.category === option.value && <Check className="ml-auto size-3" />}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
