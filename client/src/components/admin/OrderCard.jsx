import Button from '../common/Button';
import OrderStatusBadge from '../customer/OrderStatusBadge';
import { formatPrice, formatTime } from '../../utils/formatters';
import '../../styles/admin.css';

export default function OrderCard({ order, onStatusChange, onDelete }) {
  const nextStatus = { pending: 'preparing', preparing: 'completed' };

  return (
    <div className="order-card" data-testid={`order-card-${order.id}`}>
      <div className="order-card__header">
        <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{order.id}</span>
        <OrderStatusBadge status={order.status} />
      </div>
      <div style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: 4 }}>{formatTime(order.createdAt)}</div>
      <div className="order-card__items">
        {order.items.map((item, idx) => (
          <div key={idx}>{item.menuName} x {item.quantity}</div>
        ))}
      </div>
      <div style={{ fontWeight: 600, marginTop: 6 }}>{formatPrice(order.totalAmount)}</div>
      <div className="order-card__actions">
        {nextStatus[order.status] && (
          <Button
            size="small"
            onClick={() => onStatusChange(order.id, nextStatus[order.status])}
            data-testid={`order-status-change-${order.id}`}
          >
            {nextStatus[order.status] === 'preparing' ? '준비 시작' : '완료 처리'}
          </Button>
        )}
        <Button size="small" variant="danger" onClick={() => onDelete(order.id)} data-testid={`order-delete-${order.id}`}>
          삭제
        </Button>
      </div>
    </div>
  );
}
