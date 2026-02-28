import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { useTableAuth } from '../../contexts/TableAuthContext';
import { createOrder } from '../../api/order.api';
import Button from '../../components/common/Button';
import { formatPrice } from '../../utils/formatters';
import '../../styles/customer.css';

export default function OrderConfirmPage() {
  const { items, totalAmount, clearCart } = useCart();
  const { storeId, tableId, sessionId } = useTableAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const effectiveStoreId = storeId || 'store-001';
  const effectiveTableId = tableId || 'table-1';
  const effectiveSessionId = sessionId || `session-${Date.now()}`;

  const handleConfirm = async () => {
    setSubmitting(true);
    setError('');
    try {
      const orderItems = items.map((i) => ({ menuId: i.menuId, menuName: i.menuName, price: i.price, quantity: i.quantity }));
      const result = await createOrder(effectiveStoreId, effectiveTableId, effectiveSessionId, orderItems);
      clearCart();
      navigate(`/order/success/${result.order.id}`);
    } catch (err) {
      setError(err.message || '주문에 실패했습니다. 다시 시도해주세요.');
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="customer-layout">
      <div className="customer-header">
        <button className="category-tab" onClick={() => navigate(-1)} data-testid="confirm-back-button" style={{ fontSize: '0.9rem' }}>← 뒤로</button>
        <h1>주문 확인</h1>
        <div />
      </div>
      <div className="customer-content">
        {items.map((item) => (
          <div key={item.menuId} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #e5e7eb' }}>
            <div>
              <div style={{ fontWeight: 600 }}>{item.menuName}</div>
              <div style={{ color: '#6b7280', fontSize: '0.85rem' }}>수량: {item.quantity}</div>
            </div>
            <div style={{ fontWeight: 600 }}>{formatPrice(item.price * item.quantity)}</div>
          </div>
        ))}
        <div style={{ padding: '20px 0', borderTop: '2px solid #111', marginTop: 12, display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.2rem' }}>
          <span>총 결제 금액</span>
          <span style={{ color: '#2563eb' }}>{formatPrice(totalAmount)}</span>
        </div>
        {error && <p style={{ color: '#ef4444', textAlign: 'center', margin: '12px 0' }}>{error}</p>}
        <Button
          style={{ width: '100%', marginTop: 20 }}
          disabled={submitting}
          onClick={handleConfirm}
          data-testid="confirm-order-button"
          size="large"
        >
          {submitting ? '주문 중...' : '주문 확정'}
        </Button>
      </div>
    </div>
  );
}
