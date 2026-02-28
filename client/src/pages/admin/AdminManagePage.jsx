import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { getAdmins, createAdmin, updateAdmin, deleteAdmin } from '../../api/admin.api';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import AdminForm from '../../components/admin/AdminForm';
import Loading from '../../components/common/Loading';
import '../../styles/admin.css';

export default function AdminManagePage() {
  const { store, user } = useAuth();
  const storeId = store?.id || 'store-001';
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => { loadAdmins(); }, [storeId]); // eslint-disable-line

  async function loadAdmins() {
    try {
      const res = await getAdmins(storeId);
      setAdmins(res.admins);
    } catch { /* ignore */ } finally { setLoading(false); }
  }

  const handleSave = async (data) => {
    try {
      if (editingAdmin) {
        await updateAdmin(storeId, editingAdmin.id, data);
      } else {
        await createAdmin(storeId, data);
      }
      setShowForm(false);
      setEditingAdmin(null);
      loadAdmins();
    } catch { /* ignore */ }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteAdmin(storeId, deleteTarget);
      loadAdmins();
    } catch { /* ignore */ }
    setDeleteTarget(null);
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1 className="admin-page-title" style={{ margin: 0 }}>계정 관리</h1>
        <Button onClick={() => { setEditingAdmin(null); setShowForm(true); }} data-testid="admin-add-button">계정 추가</Button>
      </div>
      <div className="table-list">
        {admins.map((admin) => (
          <Card key={admin.id} data-testid={`admin-card-${admin.id}`}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontWeight: 700 }}>{admin.username}</span>
              <Badge text={admin.role === 'manager' ? '점장' : '직원'} variant={admin.role === 'manager' ? 'info' : 'default'} />
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button size="small" variant="secondary" onClick={() => { setEditingAdmin(admin); setShowForm(true); }} data-testid={`admin-edit-${admin.id}`}>수정</Button>
              {admin.id !== user?.id && (
                <Button size="small" variant="danger" onClick={() => setDeleteTarget(admin.id)} data-testid={`admin-delete-${admin.id}`}>삭제</Button>
              )}
            </div>
          </Card>
        ))}
      </div>

      <Modal isOpen={showForm} onClose={() => { setShowForm(false); setEditingAdmin(null); }} title={editingAdmin ? '계정 수정' : '계정 등록'}>
        <AdminForm admin={editingAdmin} onSave={handleSave} onCancel={() => { setShowForm(false); setEditingAdmin(null); }} />
      </Modal>

      <ConfirmDialog isOpen={!!deleteTarget} message="이 계정을 삭제하시겠습니까?" onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
