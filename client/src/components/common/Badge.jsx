import './Badge.css';

const variantMap = {
  pending: 'warning',
  preparing: 'info',
  completed: 'success',
};

export default function Badge({ text, variant, status }) {
  const resolvedVariant = variant || variantMap[status] || 'default';
  return <span className={`badge badge--${resolvedVariant}`}>{text}</span>;
}
