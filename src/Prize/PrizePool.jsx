import "./PrizePool.css";

export default function PrizePool() {
  return (
    <section className="prizepool-root" id="prizepool">
      <div className="prizepool-box">
        <header className="prizepool-header">
          <h1 className="prizepool-title">PRIZEPOOL</h1>
          <p className="prizepool-subtitle">
            Compete. Innovate. Win Big.
          </p>
        </header>

        <div className="prizepool-amount">
          <span className="currency">₹</span>
          <span className="amount">100000</span>
        </div>

        <p className="prizepool-note">
          The total prize pool will be distributed among top-performing teams
          based on innovation, impact, and execution.
        </p>
      </div>
    </section>
  );
}
