import { createFileRoute } from "@tanstack/react-router";
import { TrustHeader, trustMeta } from "./trust-center";

export const Route = createFileRoute("/trust-center/accreditations")({
  head: () => trustMeta("Accreditations", "Nepal Tourism Board registration, Department of Tourism license and TAAN membership, with certificate numbers you can verify."),
  component: Accreditations,
});

const certs = [
  { body: "Nepal Tourism Board", title: "Registered Tourism Operator", number: "NTB-REG-2006-01457", issued: "Registered 2006 · renewed annually" },
  { body: "Department of Tourism, Government of Nepal", title: "Trekking Agency License", number: "DOT-TA-1874/063", issued: "Valid through Ashadh 2083 (July 2026)" },
  { body: "Trekking Agencies' Association of Nepal", title: "TAAN Member Agency", number: "TAAN-M-1129", issued: "Member since 2007" },
];

function Accreditations() {
  return (
    <>
      <TrustHeader eyebrow="Accreditations" title="Licensed & Accredited" intro="Himavat Journeys is a fully licensed Nepali operator. Our registrations are public, and we encourage you to check them." />
      <section className="mx-auto grid max-w-6xl gap-8 px-6 pb-16 md:grid-cols-3">
        {certs.map((c) => (
          <article key={c.number} className="flex flex-col border border-brass/50 bg-card p-8 text-center">
            <div aria-hidden className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-brass font-serif text-2xl italic text-brass">{c.body.split(" ").filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).join("").slice(0, 4)}</div>
            <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-brass">{c.body}</p>
            <h2 className="mt-3 text-2xl">{c.title}</h2>
            <p className="mt-6 text-[9px] uppercase tracking-[0.25em] text-muted-foreground">Certificate no.</p>
            <p className="mt-1 font-mono text-sm">{c.number}</p>
            <p className="mt-4 text-xs text-muted-foreground">{c.issued}</p>
          </article>
        ))}
      </section>
      <aside className="mx-auto mb-20 max-w-3xl border-l-2 border-brass bg-secondary px-8 py-6">
        <h2 className="font-serif text-2xl">Verify us</h2>
        <p className="mt-3 text-[15px] text-foreground/80">You can confirm our registration directly with the Nepal Tourism Board, the Department of Tourism or TAAN using the certificate numbers above. If you would like copies of our current certificates, email journeys@himavat.com and we will send them the same day.</p>
      </aside>
    </>
  );
}
