import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import CartItem from '../../components/customer/CartItem';
import Button from '../../components/common/Button';
import { formatPrice } from '../../utils/formatters';
import '../../styles/customer.css';

export default function CartPage() {
  const { items, totalAmount, updateQuantity, removeItem, clearCart } = useCart();
  const navigate = useNavigate();

  return (
    <div className="customer-layout">
      <div className="customer-header">
        <button className="category-tab" onClick={() => navigate(-1)} data-testid="cart-back-button" style={{ fontSize: '0.9rem' }}>← 뒤로</button>
        <h1>장바구니</h1>
        {items.length > 0 && (
          <button className="category-tab" onClick={clearCart} data-testid="cart-clear-button" style={{ fontSize: '0.8rem', color: '#ef4444' }}>비우기</button>
        )}
      </div>
      <div className="customer-content">
        {items.length === 0 ? (
          <div className="empty-state">
            <p>장바구니가 비어있습니다</p>
            <Button variant="ghost" onClick={() => navigate('/')} data-testid="cart-go-menu-button" style={{ marginTop: 12 }}>메뉴 보기</Button>
          </div>
        ) : (
          <>
            {items.map((item) => (
              <CartItem key={item.menuId} item={item} onUpdateQuantity={updateQuantity} onRemove={removeItem} />
            ))}
            <div style={{ padding: '20px 0', borderTop: '2px solid #111', marginTop: 12, display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem' }}>
              <span>총 금액</span>
              <span>{formatPrice(totalAmount)}</span>
            </div>
          </>
        )}
      </div>
      {items.length > 0 && (
        <button className="cart-float" onClick={() => navigate('/order/confirm')} data-testid="cart-order-button">
          <span>주문하기</span>
          <span>{formatPrice(totalAmount)}</span>
        </button>
      )}
    </div>
  );
}
