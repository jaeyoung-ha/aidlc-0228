import './Loading.css';

export default function Loading({ message = '로딩 중...' }) {
  return (
    <div className="loading" role="status" aria-label={message}>
      <div className="loading-spinner" />
      <p className="loading-message">{message}</p>
    </div>
  );
}
