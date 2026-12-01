import { SectionLabel } from "@/components/atoms/section-label"
import { SectionHeading } from "@/components/molecules/section-heading"
import { cn } from "@/lib/utils"
import type { Project } from "@/types/content"

export type ProjectGalleryProps = NonNullable<Project["gallery"]>

/** Galeri screenshot "In use" (venue Stagy, halaman artis Ples+ Core, …). */
export function ProjectGallery({ label, heading, shots }: ProjectGalleryProps) {
  return (
    <section aria-label={heading} className="border-b">
      <div className="container-page flex flex-col gap-6 py-14 md:gap-12 md:py-[clamp(72px,9vw,128px)]">
        <SectionHeading label={label} lines={[heading]} />
        <div className="grid gap-5 lg:grid-cols-2">
          {shots.map((shot) => (
            <figure
              key={shot.label}
              className={cn(
                "bg-card m-0 flex flex-col overflow-hidden",
                shot.wide && "lg:col-span-2",
              )}
            >
              <img
                src={shot.image}
                alt={shot.alt}
                loading="lazy"
                className={cn(
                  "block aspect-[30/19] w-full object-cover",
                  shot.position === "top-left" && "object-top-left",
                )}
              />
              <figcaption className="flex flex-col gap-1.5 px-5 py-4.5 md:px-6 md:py-5">
                <SectionLabel size="sm">{shot.label}</SectionLabel>
                <span className="text-muted-foreground text-[15px] md:text-base">
                  {shot.caption}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
