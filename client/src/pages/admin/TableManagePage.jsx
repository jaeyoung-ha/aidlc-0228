import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { getTables, createTable, completeTable } from '../../api/table.api';
import { getOrderHistory } from '../../api/order.api';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Badge from '../../components/common/Badge';
import Loading from '../../components/common/Loading';
import { formatPrice, formatDateTime } from '../../utils/formatters';
import '../../styles/admin.css';

export default function TableManagePage() {
  const { store, isManager } = useAuth();
  const storeId = store?.id || 'store-001';
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSetup, setShowSetup] = useState(false);
  const [setupForm, setSetupForm] = useState({ tableNumber: '', tablePassword: '' });
  const [completeTarget, setCompleteTarget] = useState(null);
  const [historyTarget, setHistoryTarget] = useState(null);
  const [historyOrders, setHistoryOrders] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  useEffect(() => { loadTables(); }, [storeId]); // eslint-disable-line

  async function loadTables() {
    try {
      const res = await getTables(storeId);
      setTables(res.tables);
    } catch { /* ignore */ } finally { setLoading(false); }
  }

  const handleSetup = async (e) => {
    e.preventDefault();
    try {
      await createTable(storeId, { tableNumber: Number(setupForm.tableNumber), tablePassword: setupForm.tablePassword });
      setShowSetup(false);
      setSetupForm({ tableNumber: '', tablePassword: '' });
      loadTables();
    } catch { /* ignore */ }
  };

  const handleComplete = async () => {
    if (!completeTarget) return;
    try {
      await completeTable(storeId, completeTarget);
      loadTables();
    } catch { /* ignore */ }
    setCompleteTarget(null);
  };

  const handleShowHistory = async (tableId) => {
    setHistoryTarget(tableId);
    setHistoryLoading(true);
    try {
      const res = await getOrderHistory(storeId, tableId);
      setHistoryOrders(res.history);
    } catch { setHistoryOrders([]); }
    finally { setHistoryLoading(false); }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1 className="admin-page-title" style={{ margin: 0 }}>테이블 관리</h1>
        {isManager() && <Button onClick={() => setShowSetup(true)} data-testid="table-add-button">테이블 추가</Button>}
      </div>
      <div className="table-list">
        {tables.map((table) => (
          <Card key={table.id} data-testid={`table-manage-${table.id}`}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontWeight: 700 }}>테이블 {table.tableNumber}</span>
              <Badge text={table.status === 'occupied' ? '이용중' : '비어있음'} variant={table.status === 'occupied' ? 'info' : 'default'} />
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              {table.status === 'occupied' && (
                <Button size="small" variant="secondary" onClick={() => setCompleteTarget(table.id)} data-testid={`table-complete-${table.id}`}>이용 완료</Button>
              )}
              <Button size="small" variant="ghost" onClick={() => handleShowHistory(table.id)} data-testid={`table-history-${table.id}`}>과거 내역</Button>
            </div>
          </Card>
        ))}
      </div>

      {/* 테이블 추가 모달 */}
      <Modal isOpen={showSetup} onClose={() => setShowSetup(false)} title="테이블 초기 설정">
        <form onSubmit={handleSetup}>
          <div className="form-group">
            <label>테이블 번호</label>
            <input type="number" min="1" value={setupForm.tableNumber} onChange={(e) => setSetupForm((p) => ({ ...p, tableNumber: e.target.value }))} data-testid="table-setup-number" />
          </div>
          <div className="form-group">
            <label>비밀번호</label>
            <input type="password" value={setupForm.tablePassword} onChange={(e) => setSetupForm((p) => ({ ...p, tablePassword: e.target.value }))} data-testid="table-setup-pw" />
          </div>
          <div className="form-actions">
            <Button variant="secondary" onClick={() => setShowSetup(false)}>취소</Button>
            <Button type="submit" data-testid="table-setup-save">저장</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={!!completeTarget} message="이 테이블의 이용을 완료하시겠습니까? 현재 주문이 과거 내역으로 이동됩니다." onConfirm={handleComplete} onCancel={() => setCompleteTarget(null)} />

      {/* 과거 내역 모달 */}
      <Modal isOpen={!!historyTarget} onClose={() => setHistoryTarget(null)} title="과거 주문 내역">
        {historyLoading ? <Loading /> : historyOrders.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#6b7280' }}>과거 주문 내역이 없습니다</p>
        ) : (
          historyOrders.map((order) => (
            <div key={order.id} style={{ padding: '12px 0', borderBottom: '1px solid #e5e7eb' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 600 }}>{order.id}</span>
                <span style={{ fontSize: '0.85rem', color: '#6b7280' }}>{formatDateTime(order.createdAt)}</span>
              </div>
              {order.items.map((item, idx) => (
                <div key={idx} style={{ fontSize: '0.85rem' }}>{item.menuName} x {item.quantity}</div>
              ))}
              <div style={{ fontWeight: 600, textAlign: 'right' }}>{formatPrice(order.totalAmount)}</div>
            </div>
          ))
        )}
      </Modal>
    </div>
  );
}
