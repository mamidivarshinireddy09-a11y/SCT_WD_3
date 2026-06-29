function ProgressBar({ progress }) {
  return (
    <div className="progress-shell" aria-label="Quiz progress">
      <div className="progress-fill" style={{ width: `${progress}%` }} />
    </div>
  );
}

export default ProgressBar;
