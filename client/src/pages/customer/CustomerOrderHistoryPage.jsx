import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTableAuth } from '../../contexts/TableAuthContext';
import { usePolling } from '../../hooks/usePolling';
import { getTableOrders } from '../../api/order.api';
import OrderStatusBadge from '../../components/customer/OrderStatusBadge';
import Loading from '../../components/common/Loading';
import { formatPrice, formatTime } from '../../utils/formatters';
import '../../styles/customer.css';

export default function CustomerOrderHistoryPage() {
  const { storeId, tableId, sessionId } = useTableAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const effectiveStoreId = storeId || 'store-001';
  const effectiveTableId = tableId || 'table-2';
  const effectiveSessionId = sessionId || 'session-2';

  const fetchOrders = useCallback(async () => {
    try {
      const res = await getTableOrders(effectiveStoreId, effectiveTableId, effectiveSessionId);
      setOrders(res.orders);
    } catch {
      // 무시
    } finally {
      setLoading(false);
    }
  }, [effectiveStoreId, effectiveTableId, effectiveSessionId]);

  usePolling(fetchOrders, 10000);

  if (loading) return <div className="customer-layout"><Loading /></div>;

  return (
    <div className="customer-layout">
      <div className="customer-header">
        <button className="category-tab" onClick={() => navigate('/')} data-testid="order-history-back-button" style={{ fontSize: '0.9rem' }}>← 메뉴</button>
        <h1>주문 내역</h1>
        <div />
      </div>
      <div className="customer-content">
        {orders.length === 0 ? (
          <div className="empty-state">주문 내역이 없습니다</div>
        ) : (
          orders.map((order) => (
            <div key={order.id} style={{ padding: '16px 0', borderBottom: '1px solid #e5e7eb' }} data-testid={`order-history-${order.id}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontWeight: 600 }}>{order.id}</span>
                <OrderStatusBadge status={order.status} />
              </div>
              <div style={{ fontSize: '0.85rem', color: '#6b7280', marginBottom: 4 }}>{formatTime(order.createdAt)}</div>
              {order.items.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', padding: '2px 0' }}>
                  <span>{item.menuName} x {item.quantity}</span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
              <div style={{ textAlign: 'right', fontWeight: 700, marginTop: 6 }}>{formatPrice(order.totalAmount)}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
