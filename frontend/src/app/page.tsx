import Header from "../components/Header";
import Footer from "../components/Footer";
import { getFaculties, getNews } from "../services/api";

// Fetch fresh data on each visit, so do not prerender at build time.
export const dynamic = "force-dynamic";

export default async function Home() {
  const [faculties, news] = await Promise.all([getFaculties(), getNews()]);
  return (
    <div id="top">
      <Header />
      <main>
        <section className="landing">
          <div>
            <h1>Find your programme.<br />Shape your future.</h1>
            <p>Explore learning, research and campus life at our demonstration university.</p>
            <a className="button" href="/faculties">Explore faculties</a>{" "}
            <a className="button" href="/apply">Preview admission sign-up</a>
          </div>
          <img src="/images/students.jpg" width={626} height={417} alt="Four smiling young people with books and bags outside a building" />
        </section>

        <section id="about" className="wrap two">
          <div>
            <h2>Welcome to our university</h2>
            <p>Example State University is a fictional institution created to show how a modern university website can work.</p>
          </div>
          <figure>
            <div className="photo">Vice-Chancellor photo placeholder</div>
            <blockquote>&ldquo;Sample welcome message: we want every student to learn, ask questions and serve their community.&rdquo;</blockquote>
            <figcaption>Vice-Chancellor (sample)</figcaption>
          </figure>
        </section>

        <section id="admissions" className="band">
          <div className="wrap">
            <h2>Admissions</h2>
            <div className="grid">
              <article><h3>Undergraduate</h3><p>Sample entry route for first-degree applicants.</p></article>
              <article><h3>Postgraduate</h3><p>Sample entry route for advanced study and research.</p></article>
              <article><h3>Student and staff portals</h3><p>Coming in a later demo phase. No sign-in is available.</p></article>
            </div>
          </div>
        </section>

        <section id="faculties" className="wrap">
          <h2>Faculties and programmes</h2>
          <div className="grid">
            {faculties.map(([name, text]) => <article key={name}><h3>{name}</h3><p>{text}</p></article>)}
          </div>
        </section>

        <section id="news" className="wrap">
          <h2>News and events</h2>
          <div className="grid">
            {news.map(([tag, title, text]) => <article key={title}><small>{tag}</small><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>

        <section id="campus" className="wrap">
          <h2>Campus life</h2>
          <div className="grid">
            {["Student activities", "Lecture halls", "Library and research"].map((x) =>
              <div key={x} className="photo">{x}: photo placeholder</div>)}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
