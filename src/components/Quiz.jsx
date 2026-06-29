import ProgressBar from './ProgressBar';
import QuestionCard from './QuestionCard';
import Timer from './Timer';

function Quiz({
  currentQuestion,
  currentIndex,
  totalQuestions,
  selectedAnswer,
  isAnswered,
  progress,
  timeLeft,
  score,
  onSelectAnswer,
  onNext
}) {
  return (
    <section className="panel quiz-panel">
      <div className="quiz-header">
        <div>
          <p className="eyebrow">Question {currentIndex + 1} of {totalQuestions}</p>
          <h2>Stay focused and pick the best answer.</h2>
        </div>
        <div className="header-badges">
          <Timer timeLeft={timeLeft} />
          <div className="score-pill">Score: {score}</div>
        </div>
      </div>

      <ProgressBar progress={progress} />

      <QuestionCard
        question={currentQuestion}
        selectedAnswer={selectedAnswer}
        isAnswered={isAnswered}
        onSelectAnswer={onSelectAnswer}
      />

      <div className="action-row">
        <p className="helper-text">Select one option to unlock the next step.</p>
        <button className="primary-btn" onClick={onNext} disabled={!isAnswered}>
          Next
        </button>
      </div>
    </section>
  );
}

export default Quiz;
