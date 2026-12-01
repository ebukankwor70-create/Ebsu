import PageShell from "../../components/PageShell";

const items = [
  ["History", "Sample text: this fictional university was imagined to demonstrate a modern campus website."],
  ["Vision", "Sample text: to be a place where learning serves the community."],
  ["Mission", "Sample text: to teach well, support research and encourage public service."],
  ["Leadership", "Sample roles: Vice-Chancellor, Deputy Vice-Chancellors, Registrar, Bursar and Librarian."],
];

export default function About() {
  return (
    <PageShell title="About us" intro="Our story, purpose and leadership (sample content).">
      <section className="wrap"><div className="grid pair">
        {items.map(([h, t]) => <article key={h}><h3>{h}</h3><p>{t}</p></article>)}
      </div></section>
    </PageShell>
  );
}
