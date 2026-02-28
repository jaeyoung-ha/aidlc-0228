import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useSSE } from '../../hooks/useSSE';
import { getTables } from '../../api/table.api';
import { getOrders, updateOrderStatus, deleteOrderApi } from '../../api/order.api';
import TableCard from '../../components/admin/TableCard';
import OrderDetailModal from '../../components/admin/OrderDetailModal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Loading from '../../components/common/Loading';
import '../../styles/admin.css';

export default function DashboardPage() {
  const { store } = useAuth();
  const storeId = store?.id || 'store-001';
  const [tables, setTables] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTableId, setSelectedTableId] = useState(null);
  const [highlightedTableId, setHighlightedTableId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadData = useCallback(async () => {
    try {
      const [tRes, oRes] = await Promise.all([getTables(storeId), getOrders(storeId)]);
      setTables(tRes.tables);
      setOrders(oRes.orders);
    } catch { /* ignore */ } finally { setLoading(false); }
  }, [storeId]);

  useEffect(() => { loadData(); }, [loadData]);

  const handleSSEEvent = useCallback((event) => {
    if (event.type === 'new_order') {
      setOrders((prev) => [event.data, ...prev]);
      setHighlightedTableId(event.data.tableId);
      setTimeout(() => setHighlightedTableId(null), 3000);
    } else if (event.type === 'order_updated') {
      setOrders((prev) => prev.map((o) => o.id === event.data.id ? event.data : o));
    } else if (event.type === 'order_deleted') {
      setOrders((prev) => prev.filter((o) => o.id !== event.data.id));
    }
  }, []);

  const { connected } = useSSE(storeId, handleSSEEvent);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const res = await updateOrderStatus(storeId, orderId, newStatus);
      setOrders((prev) => prev.map((o) => o.id === orderId ? res.order : o));
    } catch { /* ignore */ }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      await deleteOrderApi(storeId, deleteTarget);
      setOrders((prev) => prev.filter((o) => o.id !== deleteTarget));
    } catch { /* ignore */ }
    setDeleteTarget(null);
  };

  const selectedOrders = selectedTableId ? orders.filter((o) => o.tableId === selectedTableId) : [];

  if (loading) return <Loading />;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1 className="admin-page-title" style={{ margin: 0 }}>주문 대시보드</h1>
        <div className="sse-status">
          <span className={`sse-dot ${connected ? 'sse-dot--connected' : 'sse-dot--disconnected'}`} />
          {connected ? '실시간 연결됨' : '연결 끊김'}
        </div>
      </div>
      <div className="dashboard-grid">
        {tables.map((table) => (
          <TableCard
            key={table.id}
            table={table}
            orders={orders.filter((o) => o.tableId === table.id)}
            highlighted={highlightedTableId === table.id}
            onClick={() => setSelectedTableId(table.id)}
          />
        ))}
      </div>
      <OrderDetailModal
        isOpen={!!selectedTableId}
        onClose={() => setSelectedTableId(null)}
        orders={selectedOrders}
        onStatusChange={handleStatusChange}
        onDelete={(id) => { setSelectedTableId(null); setDeleteTarget(id); }}
      />
      <ConfirmDialog
        isOpen={!!deleteTarget}
        message="이 주문을 삭제하시겠습니까?"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
