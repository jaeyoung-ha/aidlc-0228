import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../../styles/customer.css';

export default function OrderSuccessPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate('/');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="customer-layout">
      <div className="customer-content">
        <div className="order-success">
          <div className="order-success__icon">✅</div>
          <h2>주문이 완료되었습니다</h2>
          <div className="order-success__id" data-testid="order-success-id">주문번호: {orderId}</div>
          <p className="order-success__countdown">{countdown}초 후 메뉴 화면으로 이동합니다</p>
        </div>
      </div>
    </div>
  );
}
