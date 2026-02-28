export function formatPrice(price) {
  return new Intl.NumberFormat('ko-KR').format(price) + '원';
}

export function formatDateTime(isoString) {
  const d = new Date(isoString);
  return d.toLocaleString('ko-KR', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export function formatTime(isoString) {
  const d = new Date(isoString);
  return d.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' });
}

export function formatDate(isoString) {
  const d = new Date(isoString);
  return d.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });
}

export const statusLabels = {
  pending: '대기중',
  preparing: '준비중',
  completed: '완료',
};
