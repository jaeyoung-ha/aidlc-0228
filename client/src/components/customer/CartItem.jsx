import { formatPrice } from '../../utils/formatters';
import '../../styles/customer.css';

export default function CartItem({ item, onUpdateQuantity, onRemove }) {
  return (
    <div className="cart-item" data-testid={`cart-item-${item.menuId}`}>
      {item.imageUrl && (
        <img className="cart-item__image" src={item.imageUrl} alt={item.menuName} />
      )}
      <div className="cart-item__info">
        <div className="cart-item__name">{item.menuName}</div>
        <div className="cart-item__price">{formatPrice(item.price * item.quantity)}</div>
      </div>
      <div className="cart-item__controls">
        <button
          className="cart-item__btn"
          onClick={() => onUpdateQuantity(item.menuId, item.quantity - 1)}
          data-testid={`cart-decrease-${item.menuId}`}
          aria-label="수량 감소"
        >
          −
        </button>
        <span className="cart-item__qty">{item.quantity}</span>
        <button
          className="cart-item__btn"
          onClick={() => onUpdateQuantity(item.menuId, item.quantity + 1)}
          data-testid={`cart-increase-${item.menuId}`}
          aria-label="수량 증가"
        >
          +
        </button>
        <button
          className="cart-item__btn"
          onClick={() => onRemove(item.menuId)}
          data-testid={`cart-remove-${item.menuId}`}
          aria-label="삭제"
          style={{ color: '#ef4444' }}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
