function Result({ stats, questions, answers, onPlayAgain, onGoHome }) {
  const getMessage = (percentage) => {
    if (percentage >= 90) return '🏆 Excellent! You clearly know your way around the web stack.';
    if (percentage >= 70) return '👏 Great job! Your fundamentals are looking strong.';
    if (percentage >= 50) return '👍 Good attempt! A little more practice will make it perfect.';
    return '💪 Keep practicing! Every round helps you grow.';
  };

  return (
    <section className="panel result-panel">
      <div className="result-card">
        <p className="eyebrow">Quiz Complete</p>
        <h2>Your Score</h2>
        <div className="score-badge">{stats.score}/100</div>
        <p className="result-message">{getMessage(stats.percentage)}</p>

        <div className="stats-grid">
          <div className="stat-box">
            <strong>{stats.correctCount}</strong>
            <span>Correct</span>
          </div>
          <div className="stat-box">
            <strong>{stats.incorrectCount}</strong>
            <span>Incorrect</span>
          </div>
          <div className="stat-box">
            <strong>{stats.percentage}%</strong>
            <span>Accuracy</span>
          </div>
        </div>

        <div className="review-block">
          <h3>Quick Review</h3>
          {questions.map((question, index) => {
            const entry = answers[index];
            return (
              <div className="review-item" key={question.id}>
                <p>{index + 1}. {question.question}</p>
                <small>
                  Your answer: <strong>{entry?.selectedAnswer || 'No answer'}</strong>
                </small>
                <small>
                  Correct answer: <strong>{question.correctAnswer}</strong>
                </small>
              </div>
            );
          })}
        </div>

        <div className="action-row">
          <button className="secondary-btn" onClick={onGoHome}>Go Home</button>
          <button className="primary-btn" onClick={onPlayAgain}>Play Again</button>
        </div>
      </div>
    </section>
  );
}

export default Result;
