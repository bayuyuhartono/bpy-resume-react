import { Link } from "react-router-dom"
import { AccentMark } from "@/components/atoms/accent-mark"
import { ArrowCircle } from "@/components/atoms/arrow-circle"
import { DisplayHeading } from "@/components/atoms/display-heading"
import { Button } from "@/components/ui/button"
import { ROUTES, SECTION_IDS } from "@/lib/constants"

/** Ajakan kontak di bawah daftar project. */
export function WorkCta() {
  return (
    <section aria-label="Contact" className="border-b">
      <div className="container-page flex flex-col gap-6 py-14 md:flex-row md:flex-wrap md:items-end md:justify-between md:gap-8 md:py-[clamp(56px,7vw,96px)]">
        <DisplayHeading size="section" className="max-md:text-[56px]">
          Have a project in mind
          <AccentMark variant="text">?</AccentMark>
        </DisplayHeading>
        <Button asChild variant="pill" size="pill-lg" className="w-full md:w-auto">
          <Link to={ROUTES.section(SECTION_IDS.contact)}>
            Get in touch
            <ArrowCircle tone="inverse" size="lg" />
          </Link>
        </Button>
      </div>
    </section>
  )
}
