/** The consulting page this section and the docs callout point at. */
export const CONSULTING_URL = "https://griffen.codes/consulting/";

/**
 * Setup help, between the price and the close, for anyone who would rather not do the build alone.
 * The one paper-ground field on the page: the house lights come up before the close.
 */
const OFFERS = [
  {
    title: "A first conversation",
    body: "Your room, your fixtures and what you want them to do: what to buy, and whether Lights Pi is the right fit.",
  },
  {
    title: "Setup on your rig",
    body: "Lights Pi and QLC+ installed on your Pi, your fixtures patched, your first scenes built, and an AI agent connected over MCP if you want one.",
  },
  {
    title: "Help afterwards",
    body: "Time for questions as you add fixtures, plan a show, or want a second pair of eyes on the rig.",
  },
];

export function Help() {
  return (
    <section className="bg-paper text-ink px-[var(--gutter)] py-[clamp(88px,10vw,160px)]" aria-labelledby="help-title">
      <div className="grid w-full grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-12">
        <div className="md:col-span-5">
          <h2 id="help-title" className="font-display text-ink rise" style={{ fontSize: "var(--step-head)", textWrap: "balance" }}>
            Want a hand setting it up?
          </h2>
          <p className="mt-6 max-w-[30rem] text-ink rise" style={{ fontSize: "var(--step-lead)", lineHeight: 1.45, ["--d" as string]: "80ms" }}>
            Griffen Fargo, who builds Lights Pi, offers personalized setup, installation and consulting for people who
            want it running in their own space.
          </p>
          <p className="mt-5 max-w-[30rem] text-paper-muted rise" style={{ fontSize: "var(--step-body)", lineHeight: 1.55, ["--d" as string]: "120ms" }}>
            The software stays free and open either way.
          </p>
          <a
            href={CONSULTING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex min-h-[52px] items-center gap-3 bg-ink text-paper px-6 font-semibold transition-[background-color,color,transform] duration-200 hover:bg-amber-tungsten hover:text-ink hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink rise"
            style={{ fontSize: "var(--step-body)", ["--d" as string]: "160ms" }}
          >
            Ask about setup help <span aria-hidden="true">→</span>
          </a>
        </div>

        <ul className="md:col-span-6 md:col-start-7 flex flex-col gap-10 md:pt-3">
          {OFFERS.map((offer, i) => (
            <li key={offer.title} className="rise" style={{ ["--d" as string]: `${120 + i * 80}ms` }}>
              <h3 className="font-display text-ink" style={{ fontSize: "var(--step-lead)" }}>
                {offer.title}
              </h3>
              <p className="mt-2 max-w-[34rem] text-ink" style={{ fontSize: "var(--step-body)", lineHeight: 1.55 }}>
                {offer.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
