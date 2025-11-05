import Link from "next/link";
import SignupForm from "../components/SignupForm";

export default function Page() {
  return (
    <>
      <header className="header">
        <div className="container nav">
          <Link href="#" className="brand" aria-label="NovaLearn home">
            <span className="logo" aria-hidden />
            NovaLearn
          </Link>
          <nav className="nav-links" aria-label="Primary">
            <Link href="#features">Features</Link>
            <Link href="#curriculum">Curriculum</Link>
            <Link href="#testimonials">Results</Link>
            <Link href="#pricing">Pricing</Link>
          </nav>
          <div className="nav-cta">
            <Link href="#early-access" className="btn btn-primary">Get early access</Link>
          </div>
        </div>
      </header>

      <main>
        <section className="section">
          <div className="container hero">
            <div>
              <div className="badge"><span>?</span> AI-powered ? Mastery-based</div>
              <h1 className="h1">Personalized learning that meets every student where they are</h1>
              <p className="lead">NovaLearn blends adaptive practice, human feedback, and rich projects so learners build true mastery?not just test-taking skills.</p>
              <div style={{ display: "flex", gap: 12, marginTop: 18, flexWrap: "wrap" }}>
                <Link href="#early-access" className="btn btn-primary">Join the waitlist</Link>
                <Link href="#features" className="btn btn-outline">See how it works</Link>
              </div>
              <div style={{ display: "flex", gap: 18, alignItems: "center", marginTop: 16, color: "var(--color-muted)", fontSize: 14 }}>
                <span>Trusted by schools and bootcamps</span>
                <span aria-hidden>?</span>
                <span>Math ? Science ? Language Arts</span>
              </div>
            </div>
            <div className="hero-visual">
              <div className="mock card" role="img" aria-label="Product preview of adaptive practice and progress dashboard" />
            </div>
          </div>
        </section>

        <section id="features" className="section">
          <div className="container">
            <div className="center">
              <div className="kicker">Why NovaLearn</div>
              <h2 style={{ fontSize: "28px", margin: "10px 0 0" }}>Everything you need to accelerate learning</h2>
              <p className="lead" style={{ marginTop: 8 }}>An end-to-end platform that adapts to each learner and frees teachers to do their best work.</p>
            </div>
            <div className="grid features" style={{ marginTop: 28 }}>
              <div className="card feature">
                <div className="badge" style={{ background: "rgba(158,240,255,.14)" }}>Adaptive</div>
                <h3>Personalized paths</h3>
                <p>Dynamic sequencing ensures each learner tackles just-right challenges?neither bored nor overwhelmed.</p>
              </div>
              <div className="card feature">
                <div className="badge" style={{ background: "rgba(106,123,255,.14)" }}>Insights</div>
                <h3>Real-time progress</h3>
                <p>Mastery dashboards surface misconceptions early and celebrate growth with clear, actionable metrics.</p>
              </div>
              <div className="card feature">
                <div className="badge" style={{ background: "rgba(106,255,200,.14)", borderColor: "rgba(106,255,200,.35)", color: "#b4ffda" }}>Projects</div>
                <h3>Authentic work</h3>
                <p>Portfolio-worthy projects and guided reflections move beyond rote recall to deep understanding.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="curriculum" className="section">
          <div className="container">
            <div className="card" style={{ padding: 24 }}>
              <div className="grid" style={{ gap: 18, gridTemplateColumns: "1fr", alignItems: "center" }}>
                <div>
                  <div className="kicker">Curriculum</div>
                  <h3 style={{ marginTop: 8 }}>From foundational skills to advanced problem solving</h3>
                  <p className="lead" style={{ marginTop: 6 }}>Standards-aligned content with enrichment pathways in math, science, and language arts?created with educators and iterated from classroom data.</p>
                  <ul style={{ marginTop: 10, color: "var(--color-muted)" }}>
                    <li>? Spiral review and spaced practice</li>
                    <li>? Concept videos, hints, and scaffolds</li>
                    <li>? Inquiry-based projects and rubrics</li>
                  </ul>
                </div>
                <div className="mock" />
              </div>
            </div>
          </div>
        </section>

        <section id="testimonials" className="section">
          <div className="container">
            <div className="center" style={{ marginBottom: 16 }}>
              <div className="kicker">Results</div>
              <h2 style={{ fontSize: "28px", margin: 0 }}>Loved by learners and teachers</h2>
            </div>
            <div className="grid testimonials">
              <figure className="card quote">
                ?Students who struggled are now leading small groups. The growth data is real.?
                <br /><strong>? 8th Grade Math Teacher</strong>
              </figure>
              <figure className="card quote">
                ?I finally see where my child is and what to do next?without the tears.?
                <br /><strong>? Parent of a 6th Grader</strong>
              </figure>
              <figure className="card quote">
                ?The projects are the highlight of our week. Kids are building and explaining.?
                <br /><strong>? STEM Coordinator</strong>
              </figure>
            </div>
          </div>
        </section>

        <section id="pricing" className="section">
          <div className="container center">
            <div className="kicker">Pricing</div>
            <h2 style={{ fontSize: "28px", margin: 0 }}>Free for early adopters</h2>
            <p className="lead">Founding schools and programs receive preferred pricing and white-glove onboarding.</p>
            <div className="grid" style={{ gridTemplateColumns: "1fr", gap: 18, marginTop: 12 }}>
              <div className="card" style={{ padding: 24 }}>
                <h3>Schools & Districts</h3>
                <p className="lead">Site licenses with teacher PD, rostering, and analytics.</p>
                <Link href="#early-access" className="btn btn-primary">Talk to us</Link>
              </div>
              <div className="card" style={{ padding: 24 }}>
                <h3>Educators & Tutors</h3>
                <p className="lead">Affordable plans for small groups and tutoring.</p>
                <Link href="#early-access" className="btn btn-outline">Join waitlist</Link>
              </div>
            </div>
          </div>
        </section>

        <section id="early-access" className="section-sm">
          <div className="container">
            <div className="card" style={{ padding: 24 }}>
              <div className="grid" style={{ gridTemplateColumns: "1.2fr .8fr", alignItems: "center" }}>
                <div>
                  <div className="kicker">Get Early Access</div>
                  <h3 style={{ marginTop: 8 }}>Be the first to try NovaLearn</h3>
                  <p className="lead" style={{ marginTop: 6 }}>We?re onboarding a limited set of partners this semester. Join the waitlist and we?ll reach out.</p>
                  <SignupForm />
                </div>
                <div className="mock" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-sm">
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
          <div>
            <span className="brand"><span className="logo" aria-hidden /> NovaLearn</span>
            <div style={{ color: "var(--color-muted)", fontSize: 13 }}>? {new Date().getFullYear()} NovaLearn, Inc. All rights reserved.</div>
          </div>
          <div style={{ display: "flex", gap: 14 }}>
            <Link href="#">Terms</Link>
            <Link href="#">Privacy</Link>
            <Link href="#">Contact</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
