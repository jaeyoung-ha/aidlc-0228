import './Button.css';

export default function Button({ children, onClick, variant = 'primary', disabled = false, size = 'medium', type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={`btn btn--${variant} btn--${size}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
