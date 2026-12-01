import { screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { PROJECTS } from "@/content/projects"
import { renderWithProviders } from "@/test/render"
import { WorkScreen } from "."

function projectLinks() {
  const region = screen.getByRole("region", { name: "All work" })
  return within(region)
    .getAllByRole("link")
    .filter((link) => link.getAttribute("href")?.startsWith("/work/"))
}

describe("WorkScreen", () => {
  it("menampilkan semua project dengan nomor berurutan", () => {
    renderWithProviders(<WorkScreen />)
    expect(screen.getByRole("heading", { level: 1, name: /all work/i })).toBeInTheDocument()
    const links = projectLinks()
    expect(links).toHaveLength(PROJECTS.length)
    PROJECTS.forEach((project, i) => {
      expect(links[i]).toHaveAttribute("href", `/work/${project.slug}`)
      expect(links[i]).toHaveTextContent(`${String(i + 1).padStart(2, "0")} —`)
    })
  })

  it("chip filter menyaring project dan menandai chip aktif", async () => {
    const user = userEvent.setup()
    renderWithProviders(<WorkScreen />)
    const all = screen.getByRole("button", { name: `All (${PROJECTS.length})` })
    expect(all).toHaveAttribute("aria-pressed", "true")

    const mobile = screen.getByRole("button", { name: "Mobile (1)" })
    await user.click(mobile)
    expect(mobile).toHaveAttribute("aria-pressed", "true")
    expect(all).toHaveAttribute("aria-pressed", "false")
    expect(projectLinks().map((link) => link.getAttribute("href"))).toEqual(["/work/juragan99"])
  })

  it("CTA mengarah ke section contact di Home", () => {
    renderWithProviders(<WorkScreen />)
    expect(screen.getByRole("link", { name: /get in touch/i })).toHaveAttribute("href", "/#contact")
  })
})
