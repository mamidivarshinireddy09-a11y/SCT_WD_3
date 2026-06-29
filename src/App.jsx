import { useEffect, useMemo, useState } from 'react';
import Home from './components/Home';
import Quiz from './components/Quiz';
import Result from './components/Result';
import { questions as questionBank } from './data/questions';
import './App.css';

const TOTAL_TIME = 20;

function shuffleQuestions(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildResultStats(answerList) {
  const correctCount = answerList.filter((entry) => entry?.isCorrect).length;
  const incorrectCount = answerList.filter((entry) => entry && !entry.isCorrect).length;
  const percentage = answerList.length ? Math.round((correctCount / answerList.length) * 100) : 0;

  return {
    correctCount,
    incorrectCount,
    percentage,
    score: correctCount * 10,
    answers: answerList
  };
}

function App() {
  const [screen, setScreen] = useState('home');
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [resultStats, setResultStats] = useState(null);

  const currentQuestion = questions[currentIndex];
  const progress = questions.length ? ((currentIndex + 1) / questions.length) * 100 : 0;
  const score = useMemo(() => answers.filter((entry) => entry?.isCorrect).length * 10, [answers]);

  function startQuiz() {
    const shuffled = shuffleQuestions(questionBank).slice(0, 10);
    setQuestions(shuffled);
    setAnswers([]);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setTimeLeft(TOTAL_TIME);
    setResultStats(null);
    setScreen('quiz');
  }

  function goHome() {
    setScreen('home');
    setQuestions([]);
    setCurrentIndex(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setTimeLeft(TOTAL_TIME);
    setResultStats(null);
  }

  function handleSelectAnswer(option) {
    if (isAnswered) return;

    setSelectedAnswer(option);
    setIsAnswered(true);
    setAnswers((prev) => {
      const next = [...prev];
      next[currentIndex] = {
        selectedAnswer: option,
        isCorrect: option === currentQuestion.correctAnswer,
        timedOut: false
      };
      return next;
    });
  }

  function handleNextQuestion() {
    if (!isAnswered) return;

    const record = {
      selectedAnswer,
      isCorrect: selectedAnswer === currentQuestion.correctAnswer,
      timedOut: false
    };

    const nextAnswers = [...answers];
    nextAnswers[currentIndex] = record;

    if (currentIndex < questions.length - 1) {
      setAnswers(nextAnswers);
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setTimeLeft(TOTAL_TIME);
      return;
    }

    setAnswers(nextAnswers);
    setResultStats(buildResultStats(nextAnswers));
    setScreen('result');
  }

  function handleTimeUp() {
    if (isAnswered) return;

    const record = {
      selectedAnswer: null,
      isCorrect: false,
      timedOut: true
    };

    const nextAnswers = [...answers];
    nextAnswers[currentIndex] = record;

    if (currentIndex < questions.length - 1) {
      setAnswers(nextAnswers);
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setTimeLeft(TOTAL_TIME);
      return;
    }

    setAnswers(nextAnswers);
    setResultStats(buildResultStats(nextAnswers));
    setScreen('result');
  }

  useEffect(() => {
    if (screen !== 'quiz' || isAnswered || !questions.length) return undefined;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [screen, isAnswered, questions.length, currentIndex]);

  useEffect(() => {
    if (screen === 'quiz' && timeLeft === 0 && !isAnswered) {
      handleTimeUp();
    }
  }, [screen, timeLeft, isAnswered]);

  return (
    <div className="app-shell">
      {screen === 'home' && <Home onStart={startQuiz} />}
      {screen === 'quiz' && currentQuestion && (
        <Quiz
          currentQuestion={currentQuestion}
          currentIndex={currentIndex}
          totalQuestions={questions.length}
          selectedAnswer={selectedAnswer}
          isAnswered={isAnswered}
          progress={progress}
          timeLeft={timeLeft}
          score={score}
          onSelectAnswer={handleSelectAnswer}
          onNext={handleNextQuestion}
        />
      )}
      {screen === 'result' && resultStats && (
        <Result
          stats={resultStats}
          questions={questions}
          answers={answers}
          onPlayAgain={startQuiz}
          onGoHome={goHome}
        />
      )}
    </div>
  );
}

export default App;
