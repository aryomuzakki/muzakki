import { cn } from "@/lib/utils";
import { categoryLabels, projectCategories } from "@/lib/projects";

interface ProjectFiltersProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  className?: string;
}

/** Category buttons. */
export const ProjectFilters = ({
  activeCategory,
  onCategoryChange,
  className,
}: ProjectFiltersProps) => (
  <div role="group" aria-label="Project type" className={cn("tw-flex tw-flex-wrap tw-gap-3", className)}>
    {projectCategories.map(category => {
      const isActive = activeCategory === category;
      return (
        <button
          key={category}
          type="button"
          aria-pressed={isActive}
          onClick={() => onCategoryChange(category)}
          className={cn(
            "tw-rounded-full tw-border tw-px-5 tw-py-2 tw-text-sm tw-font-semibold tw-transition-all tw-duration-300",
            isActive
              ? "tw-border-primary-500 tw-bg-primary-500 tw-text-primary-950 tw-shadow-lg tw-shadow-primary-500/25"
              : "tw-border-primary-800 tw-bg-primary-900/30 tw-text-primary-300 hover:tw-border-primary-700 hover:tw-bg-primary-800/50 hover:tw-text-primary-100",
          )}
        >
          {categoryLabels[category] ?? category}
        </button>
      );
    })}
  </div>
);
