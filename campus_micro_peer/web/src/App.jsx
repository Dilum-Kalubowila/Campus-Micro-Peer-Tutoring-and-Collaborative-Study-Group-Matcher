
import { useState } from "react";

export default function App() {
  const [semester, setSemester] = useState(3);
  return (
    <main className="page">
      <header><strong>Campus Peer Learning</strong><span>Student Portal</span></header>
      <section className="welcome">
        <p className="eyebrow">STUDENT DASHBOARD</p>
        <h1>Welcome to your learning community</h1>
        <p>Browse resources across semesters, request peer help, and study together.</p>
      </section>
      <section>
        <h2>Choose a semester</h2>
        <p className="muted">Your current semester is Semester {semester}. You can browse all semesters, but upload only to your registered semester.</p>
        <div className="grid">
          {Array.from({ length: 8 }, (_, i) => i + 1).map(n => (
            <button className={semester === n ? "semester selected" : "semester"} key={n} onClick={() => setSemester(n)}>
              Semester {n}{semester === n && <small>Current semester</small>}
            </button>
          ))}
        </div>
      </section>
      <section className="cards">
        <article><h3>Learning Materials</h3><p>Browse notes, past papers and learning videos.</p></article>
        <article><h3>Peer Tutoring</h3><p>Ask for help or offer a tutoring session.</p></article>
        <article><h3>Study Groups</h3><p>Find or create a collaborative study group.</p></article>
      </section>
      <footer>Sprint 1 starter interface — connect to the API in a later sprint.</footer>
    </main>
  );
}
