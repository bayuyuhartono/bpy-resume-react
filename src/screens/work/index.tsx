import { useState } from "react"
import { AccentMark } from "@/components/atoms/accent-mark"
import { DisplayHeading } from "@/components/atoms/display-heading"
import { SectionLabel } from "@/components/atoms/section-label"
import { ProjectCard } from "@/components/molecules/project-card"
import { SiteFooterBar } from "@/components/molecules/site-footer-bar"
import { SiteHeader } from "@/components/organisms/site-header"
import { SiteLayout } from "@/components/templates/site-layout"
import { workMeta } from "@/content/page-meta"
import { filterProjects, projectNumber } from "@/content/project-helpers"
import { PROJECTS } from "@/content/projects"
import { usePageMeta } from "@/hooks/use-page-meta"
import {
  ROUTES,
  SECTION_IDS,
  WORK_FILTERS,
  type WorkFilter as WorkFilterValue,
} from "@/lib/constants"
import { WorkFilter } from "./components/molecules/work-filter"
import { WorkCta } from "./components/organisms/work-cta"

const COUNTS = Object.fromEntries(
  WORK_FILTERS.map((filter) => [filter, filterProjects(filter).length]),
) as Record<WorkFilterValue, number>

export function WorkScreen() {
  usePageMeta(workMeta())
  const [filter, setFilter] = useState<WorkFilterValue>("All")
  const shown = filterProjects(filter)

  return (
    <SiteLayout
      header={<SiteHeader variant="work" activeSection={SECTION_IDS.work} />}
      footer={<SiteFooterBar className="pt-6" />}
    >
      <section aria-label="All work" className="border-b">
        <div className="container-page flex flex-col gap-7 pt-10 pb-16 md:gap-10 md:pt-[clamp(48px,7vw,104px)] md:pb-[clamp(72px,9vw,128px)]">
          <div className="flex flex-col gap-3.5 md:gap-5">
            <SectionLabel as="p" className="max-md:text-label-xs">
              Selected work · {PROJECTS.length} projects
            </SectionLabel>
            <DisplayHeading
              as="h1"
              size="page"
              className="max-md:text-[96px] max-md:leading-[0.85]"
            >
              All work
              <AccentMark />
            </DisplayHeading>
            <p className="text-subtle-foreground max-w-[720px] text-base leading-[1.6] md:text-[clamp(17px,1.6vw,21px)]">
              Products I've built for my own studio, Pesoros Dev, and for its clients: mobile apps,
              multi-tenant platforms and internal systems.
            </p>
          </div>
          <WorkFilter value={filter} counts={COUNTS} onChange={setFilter} />
          <div className="grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
            {shown.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                layout="grid"
                number={projectNumber(project.slug) ?? ""}
                href={ROUTES.project(project.slug)}
              />
            ))}
          </div>
        </div>
      </section>
      <WorkCta />
    </SiteLayout>
  )
}
