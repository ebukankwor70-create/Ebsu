import PageShell from "../../components/PageShell";
import { getFaculties } from "../../services/api";

// Fetch fresh data on each visit, so do not prerender at build time.
export const dynamic = "force-dynamic";

export default async function Faculties() {
  const faculties = await getFaculties();
  return (
    <PageShell title="Faculties" intro="Browse sample faculties and their subject areas.">
      <section className="wrap"><div className="grid">
        {faculties.map(([name, text]) => <article key={name}><h3>Faculty of {name}</h3><p>{text}</p></article>)}
      </div></section>
    </PageShell>
  );
}
