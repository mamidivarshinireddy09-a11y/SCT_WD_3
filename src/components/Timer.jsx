function Timer({ timeLeft }) {
  return (
    <div className="timer-pill">
      <span>⏱</span>
      <strong>{timeLeft}s</strong>
    </div>
  );
}

export default Timer;
