import { CONSULTING_URL } from "@/components/home/Help"

/** Docs pages a first-time builder lands on; these carry the setup-help note. */
export const SETUP_HELP_SLUGS = new Set(["quick-start", "system-requirements", "troubleshooting"])

const body = { fontSize: "var(--step-body)", lineHeight: 1.55 } as const

/** A short note at the foot of install pages: personalized setup help is available. */
export function DocsSetupHelp() {
  return (
    <aside className="mt-16 bg-paper text-ink p-[clamp(24px,4vw,40px)] max-w-[44rem]" aria-labelledby="setup-help-title">
      <h2 id="setup-help-title" className="font-display text-ink" style={{ fontSize: "var(--step-lead)" }}>
        Want a hand setting it up?
      </h2>
      <p className="mt-3 text-ink" style={body}>
        Griffen Fargo, who builds Lights Pi, offers personalized setup, installation and consulting: planning the rig,
        getting it running on your hardware, and help afterwards.
      </p>
      <a
        href={CONSULTING_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex min-h-[48px] items-center gap-3 bg-ink text-paper px-5 font-semibold transition-colors hover:bg-amber-tungsten hover:text-ink"
        style={body}
      >
        Ask about setup help <span aria-hidden="true">→</span>
      </a>
    </aside>
  )
}
