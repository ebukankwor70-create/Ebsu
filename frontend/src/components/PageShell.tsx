import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

export default function PageShell({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <>
      <Header />
      <main>
        <section className="hero small"><h1>{title}</h1><p>{intro}</p></section>
        {children}
      </main>
      <Footer />
    </>
  );
}
