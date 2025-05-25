import './ValidationError.scss';

export default function ValidationError() {
  const message = "Total Working Days should be equal to or more than Total Dev Days per 1 Developer";

  return (
    <div className="alert-warning">
      <span className="circle-icon">!</span>
      {message}
    </div>
  );
}

