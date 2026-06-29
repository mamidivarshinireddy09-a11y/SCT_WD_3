function QuestionCard({ question, selectedAnswer, isAnswered, onSelectAnswer }) {
  return (
    <div className="question-card">
      <h3>{question.question}</h3>
      <div className="options-grid">
        {question.options.map((option) => {
          const isSelected = selectedAnswer === option;
          return (
            <button
              key={option}
              className={`option-btn ${isSelected ? 'selected' : ''} ${isAnswered && option === question.correctAnswer ? 'correct' : ''}`}
              onClick={() => onSelectAnswer(option)}
              disabled={isAnswered}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default QuestionCard;
