import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, MethodCallout, SectionHeading } from "@/components/editorial";
import { PEOPLE } from "@/lib/data/entities";

export const Route = createFileRoute("/people")({
  head: () => ({
    meta: [
      { title: "People — institutional responsibility only · Bay Evidence" },
      { name: "description", content: "Institutional roles that shape Bay Area homelessness response. Bay Evidence documents role, tenure, appointing authority, and decision power — not personality." },
      { property: "og:title", content: "People · Bay Evidence" },
      { property: "og:description", content: "Institutional responsibility only — role, tenure, appointing authority, decision power." },
    ],
  }),
  component: PeopleIndex,
});

function PeopleIndex() {
  return (
    <>
      <PageHeader
        eyebrow="Institutional responsibility"
        title="People"
        lede="Bay Evidence records people only through their institutional roles: role, tenure, appointing authority, decision power, committees, public votes, and policy initiatives. Not personality profiles."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <MethodCallout title="Editorial line">
          The occupants of elected and appointed positions change. Role
          descriptions are documented here; current occupants are marked
          "coverage developing" until independently verified from a primary
          source. We do not publish leadership rosters we have not confirmed.
        </MethodCallout>

        <SectionHeading title="Roles documented" />
        <ul className="divide-y divide-border rule-top rule-bottom">
          {PEOPLE.map((p) => (
            <li key={p.slug} className="py-4">
              <div className="text-xs text-muted-foreground">{p.jurisdiction}</div>
              <div className="mt-1 font-serif text-lg text-foreground">{p.name}</div>
              <div className="mt-1 text-sm text-foreground/85">{p.role}</div>
              {p.appointingAuthority && <div className="mt-1 text-xs text-muted-foreground">Appointing authority: {p.appointingAuthority}</div>}
              {p.decisionPower && <div className="mt-1 text-xs text-muted-foreground">Decision power: {p.decisionPower}</div>}
              {p.notes && <div className="mt-1 text-xs italic text-muted-foreground">{p.notes}</div>}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
