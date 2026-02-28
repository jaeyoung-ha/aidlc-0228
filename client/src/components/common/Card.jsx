import './Card.css';

export default function Card({ children, onClick, highlighted = false, className = '', ...props }) {
  return (
    <div
      className={`card ${highlighted ? 'card--highlighted' : ''} ${onClick ? 'card--clickable' : ''} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
}
