import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { ArrowCircle } from "@/components/atoms/arrow-circle"
import { SectionHeading } from "@/components/molecules/section-heading"
import { Button } from "@/components/ui/button"
import { SECTION_IDS } from "@/lib/constants"

export type WorkSectionProps = {
  /** Kartu project (ProjectCard) disusun oleh screen. */
  children: ReactNode
  /** Link tombol "View all work" di bawah grid. */
  viewAllHref?: string
}

export function WorkSection({ children, viewAllHref }: WorkSectionProps) {
  return (
    <section id={SECTION_IDS.work} className="scroll-mt-4 border-b">
      <div className="container-page flex flex-col gap-7 py-16 md:gap-12 md:py-[clamp(72px,9vw,128px)]">
        <SectionHeading label="Selected work" lines={["Products I've shipped"]} align="center" />
        <div className="grid gap-5 lg:grid-cols-2">{children}</div>
        {viewAllHref && (
          <div className="flex justify-center">
            <Button
              asChild
              variant="pill-outline"
              size="pill-lg"
              className="w-full max-md:min-h-12 max-md:justify-center! max-md:px-6! md:w-auto"
            >
              <Link to={viewAllHref}>
                <span className="inline-flex items-center gap-2.5">
                  View all work
                  {/* Mobile: panah polos; desktop: lingkaran accent (sesuai design) */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    className="size-3.5 md:hidden"
                  >
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </span>
                <ArrowCircle size="lg" className="hidden md:inline-flex" />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
