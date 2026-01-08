import "./Round.css";

export default function Rounds() {
  return (
    <section className="rounds-root" id="rounds">
      <div className="golden-box">
        {/* HEADER */}
        <header className="rounds-header">
          <h1 className="title">प्रयत्न 3.0</h1>
          <h2 className="journey">
            Prayatna 3.0 unfolds in 2 dynamic rounds:
          </h2>
        </header>

        {/* CONTENT */}
        <div className="rounds-layout">
          <div className="rounds-cards">
            <div className="round-card">
              <h3 className="round-title">
                🏆 ROUND I: Online Submission of Ideas
              </h3>
              <p className="round-info">
                Participants submit innovative ideas through PowerPoint
                presentations. Submissions are evaluated on innovation,
                feasibility, and real-world impact.
              </p>
            </div>

            <div className="round-card">
              <h3 className="round-title">
                🏆 ROUND II: Onsite Hackathon
              </h3>
              <p className="round-info">
                An offline round conducted at the AITR campus, Indore. The top
                50 shortlisted teams build their solutions through continuous
                coding and mentoring.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
