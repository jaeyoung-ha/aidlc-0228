import { useEffect, useRef, useState, useCallback } from 'react';
import { USE_MOCK } from '../api/client';
import { mockOrders } from '../mocks/orders';

export function useSSE(storeId, onEvent) {
  const [connected, setConnected] = useState(false);
  const eventSourceRef = useRef(null);
  const onEventRef = useRef(onEvent);

  useEffect(() => {
    onEventRef.current = onEvent;
  }, [onEvent]);

  useEffect(() => {
    if (!storeId) return;

    if (USE_MOCK) {
      // Mock SSE: 5초마다 랜덤 이벤트 시뮬레이션
      setConnected(true);
      const id = setInterval(() => {
        const types = ['new_order', 'order_updated'];
        const type = types[Math.floor(Math.random() * types.length)];
        if (type === 'new_order' && mockOrders.length > 0) {
          const order = mockOrders[mockOrders.length - 1];
          onEventRef.current({ type: 'new_order', data: order });
        } else if (mockOrders.length > 0) {
          const order = mockOrders[0];
          onEventRef.current({ type: 'order_updated', data: order });
        }
      }, 5000);
      return () => {
        clearInterval(id);
        setConnected(false);
      };
    }

    // Real SSE
    const token = localStorage.getItem('adminToken');
    const es = new EventSource(`/api/stores/${storeId}/orders/stream?token=${token}`);
    eventSourceRef.current = es;

    es.onopen = () => setConnected(true);
    es.onerror = () => {
      setConnected(false);
      // 자동 재연결은 EventSource가 기본 제공
    };
    es.addEventListener('new_order', (e) => {
      onEventRef.current({ type: 'new_order', data: JSON.parse(e.data) });
    });
    es.addEventListener('order_updated', (e) => {
      onEventRef.current({ type: 'order_updated', data: JSON.parse(e.data) });
    });
    es.addEventListener('order_deleted', (e) => {
      onEventRef.current({ type: 'order_deleted', data: JSON.parse(e.data) });
    });

    return () => {
      es.close();
      setConnected(false);
    };
  }, [storeId]);

  return { connected };
}
