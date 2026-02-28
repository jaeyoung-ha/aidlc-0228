import Modal from '../common/Modal';
import OrderCard from './OrderCard';

export default function OrderDetailModal({ isOpen, onClose, orders, onStatusChange, onDelete }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="주문 상세">
      {orders.length === 0 ? (
        <p style={{ color: '#6b7280', textAlign: 'center' }}>주문이 없습니다</p>
      ) : (
        orders.map((order) => (
          <OrderCard key={order.id} order={order} onStatusChange={onStatusChange} onDelete={onDelete} />
        ))
      )}
    </Modal>
  );
}
