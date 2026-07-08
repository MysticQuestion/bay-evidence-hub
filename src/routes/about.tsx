import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { COUNTIES } from "@/lib/sources";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About · BAHEC" },
      { name: "description", content: "About the Bay Area Homelessness Evidence Center: scope, geographic definition, and editorial stance." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A public research microsite"
        lede="BAHEC is an independent evidence hub. It indexes and classifies existing published research, data, and reporting — it does not produce original claims about people experiencing homelessness."
      />
      <div className="mx-auto max-w-3xl px-6 py-10 space-y-8 leading-relaxed text-foreground/90">
        <section>
          <h2 className="font-serif text-2xl mb-2">Scope</h2>
          <p>
            Homelessness in the nine-county Bay Area from 2016 to the present,
            situated against California and federal baselines. Related national
            and peer-city evidence is indexed when it materially informs Bay
            Area analysis.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl mb-2">Geographic definition</h2>
          <p>The nine counties covered:</p>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
            {COUNTIES.map((c) => (
              <li key={c} className="rounded border border-border px-3 py-2 font-serif text-base">
                {c}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-2xl mb-2">Editorial stance</h2>
          <p>
            BAHEC labels every source's institutional position and tiers the
            underlying evidence. It does not rank causes, prescribe policy, or
            speak for people experiencing homelessness. Where consensus in the
            evidence exists (for example: PIT counts undercount unsheltered
            populations), BAHEC reports the consensus and links the primary
            sources.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl mb-2">Not affiliated</h2>
          <p>
            BAHEC is not affiliated with any government agency, service
            provider, university, or advocacy organization named in the
            library.
          </p>
        </section>
      </div>
    </>
  );
}
