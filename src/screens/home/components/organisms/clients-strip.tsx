import type { Client } from "@/types/content"

export type ClientsStripProps = {
  clients: Client[]
}

export function ClientsStrip({ clients }: ClientsStripProps) {
  return (
    <section aria-label="Clients" className="border-b">
      <div className="container-page py-8 md:py-14">
        <ul className="bg-border grid grid-cols-2 gap-px border md:grid-cols-[repeat(auto-fit,minmax(170px,1fr))]">
          {clients.map((client) => (
            <li
              key={client.name}
              className="bg-background flex min-h-16 items-center justify-center gap-2 px-2.5 py-4.5 text-sm font-bold last:odd:col-span-2 md:min-h-21 md:gap-2.5 md:px-4 md:py-6.5 md:text-[17px] md:last:odd:col-span-1"
            >
              {client.logo ? (
                <img
                  src={client.logo}
                  alt={client.name}
                  loading="lazy"
                  className="h-7 w-auto max-w-[70%] object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0 md:h-9"
                />
              ) : (
                <>
                  <span aria-hidden="true" className="bg-primary size-2 rotate-45 md:size-2.5" />
                  {client.name}
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
