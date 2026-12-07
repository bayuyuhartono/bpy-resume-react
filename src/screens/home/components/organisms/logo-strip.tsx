import type { LogoItem } from "@/types/content"

export type LogoStripProps = {
  items: LogoItem[]
}

/** Grid logo + nama; logo abu-abu, berwarna saat hover. */
export function LogoStrip({ items }: LogoStripProps) {
  return (
    <section aria-label="Tech stack" className="border-b">
      <div className="container-page py-8 md:py-14">
        <ul className="bg-border grid grid-cols-2 gap-px border md:grid-cols-[repeat(auto-fit,minmax(170px,1fr))]">
          {items.map((item) => (
            <li
              key={item.name}
              className="group bg-background flex items-center justify-center gap-2.5 px-2.5 py-4.5 text-sm font-bold last:odd:col-span-2 md:gap-3 md:px-4 md:py-6.5 md:text-[17px] md:last:odd:col-span-1"
            >
              <img
                src={item.logo}
                alt=""
                aria-hidden="true"
                className="size-6 opacity-70 grayscale transition group-hover:opacity-100 group-hover:grayscale-0 md:size-7"
              />
              {item.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
