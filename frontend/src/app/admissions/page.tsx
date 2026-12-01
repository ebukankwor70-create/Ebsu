import PageShell from "../../components/PageShell";

const routes = [
  ["Undergraduate", "Sample requirements: secondary school results and an entrance assessment."],
  ["Direct Entry", "Sample requirements: an approved prior qualification."],
  ["Postgraduate", "Sample requirements: a first degree and academic references."],
];
const steps = ["Choose a programme", "Review the entry requirements", "Prepare your documents", "Apply (not available in this demo)"];

export default function Admissions() {
  return (
    <PageShell title="Admissions" intro="Sample entry routes. This demo does not accept applications.">
      <section className="wrap">
        <p><a className="button" href="/apply">Preview admission sign-up</a></p>
        <br />
        <h2>Entry routes</h2>
        <div className="grid">{routes.map(([h, t]) => <article key={h}><h3>{h}</h3><p>{t}</p></article>)}</div>
      </section>
      <section className="band"><div className="wrap">
        <h2>How an application would work</h2>
        <ol className="steps">{steps.map((s) => <li key={s}>{s}</li>)}</ol>
      </div></section>
    </PageShell>
  );
}
