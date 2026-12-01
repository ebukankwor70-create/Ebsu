import { nav } from "./content";

export default function Header() {
  return (
    <header>
      <p className="notice">Demo website: fictional university, sample content only.</p>
      <div className="bar">
        <a href="#top" className="brand"><span className="mark">EX</span>Example State University</a>
        <nav aria-label="Main">
          {nav.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <details className="menu">
          <summary>Menu</summary>
          <div>{nav.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
        </details>
      </div>
    </header>
  );
}
