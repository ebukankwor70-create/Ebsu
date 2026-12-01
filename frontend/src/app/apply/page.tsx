import PageShell from "../../components/PageShell";

// Display only: no inputs, passwords, submission or storage.
const sections = [
  ["1. Create an account", [["Full name", "Sample Applicant"], ["Email", "applicant@university.example"]]],
  ["2. Choose a programme", [["Entry route", "Undergraduate"], ["Programme", "Computer Science"]]],
  ["3. Review", [["Documents", "Sample result slip"], ["Status", "Preview only, nothing submitted"]]],
] as const;

export default function Apply() {
  return (
    <PageShell title="Admission sign-up preview" intro="A fictional example. You cannot register or apply, and no details are collected.">
      <section className="wrap"><div className="grid">
        {sections.map(([title, rows]) => (
          <article key={title}>
            <h3>{title}</h3>
            <dl>{rows.map(([k, v]) => <div key={k} className="row"><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </article>
        ))}
      </div></section>
    </PageShell>
  );
}
