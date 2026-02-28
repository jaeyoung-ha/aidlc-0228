import Card from '../common/Card';
import Badge from '../common/Badge';
import { formatPrice } from '../../utils/formatters';
import '../../styles/admin.css';

export default function TableCard({ table, orders = [], highlighted = false, onClick }) {
  const totalAmount = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingCount = orders.filter((o) => o.status === 'pending').length;

  return (
    <Card highlighted={highlighted} onClick={onClick} className="table-card" data-testid={`table-card-${table.id}`}>
      <div className="table-card__header">
        <span className="table-card__number">테이블 {table.tableNumber}</span>
        <Badge
          text={table.status === 'occupied' ? '이용중' : '비어있음'}
          variant={table.status === 'occupied' ? 'info' : 'default'}
        />
      </div>
      {orders.length > 0 && (
        <>
          <div className="table-card__total">{formatPrice(totalAmount)}</div>
          <div className="table-card__orders">
            주문 {orders.length}건 {pendingCount > 0 && `(대기 ${pendingCount}건)`}
          </div>
        </>
      )}
      {orders.length === 0 && table.status === 'available' && (
        <div className="table-card__status" style={{ color: '#9ca3af' }}>주문 없음</div>
      )}
    </Card>
  );
}
