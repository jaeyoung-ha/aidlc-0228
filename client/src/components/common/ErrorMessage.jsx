import Button from './Button';
import './ErrorMessage.css';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-message" role="alert">
      <p className="error-text">{message}</p>
      {onRetry && <Button variant="secondary" size="small" onClick={onRetry} data-testid="error-retry-button">다시 시도</Button>}
    </div>
  );
}
