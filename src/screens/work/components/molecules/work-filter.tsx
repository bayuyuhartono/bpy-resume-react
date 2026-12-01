import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { WORK_FILTERS, type WorkFilter as WorkFilterValue } from "@/lib/constants"

export type WorkFilterProps = {
  value: WorkFilterValue
  /** Jumlah project per filter, ditampilkan di chip. */
  counts: Record<WorkFilterValue, number>
  onChange: (value: WorkFilterValue) => void
}

/** Chip filter project; chip aktif ditandai aria-pressed. */
export function WorkFilter({ value, counts, onChange }: WorkFilterProps) {
  return (
    <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2 md:gap-2.5">
      {WORK_FILTERS.map((filter) => {
        const active = filter === value
        return (
          <Button
            key={filter}
            type="button"
            variant={active ? "pill-light" : "pill-outline"}
            size="pill-sm"
            aria-pressed={active}
            onClick={() => onChange(filter)}
            className={cn(
              "max-md:text-label-sm max-md:px-4 max-md:tracking-[0.12em]",
              !active && "border-input text-subtle-foreground",
            )}
          >
            {filter} ({counts[filter]})
          </Button>
        )
      })}
    </div>
  )
}
