import '../App.css';

function Home({ onStart }) {
  return (
    <section className="panel hero-panel">
      <div className="hero-copy">
        <p className="eyebrow">Frontend Practice Project</p>
        <h1>Quiz Game Application</h1>
        <p className="hero-text">
          Challenge yourself with a polished quiz that covers React, JavaScript, HTML, and CSS.
          Answer carefully, track your progress, and finish with a clear score summary.
        </p>
        <button className="primary-btn" onClick={onStart}>
          Start Quiz
        </button>
      </div>
      <div className="hero-card">
        <div className="mini-stat">
          <span>10</span>
          <small>Questions</small>
        </div>
        <div className="mini-stat">
          <span>20s</span>
          <small>Each question</small>
        </div>
        <div className="mini-stat">
          <span>100%</span>
          <small>Focus mode</small>
        </div>
      </div>
    </section>
  );
}

export default Home;
