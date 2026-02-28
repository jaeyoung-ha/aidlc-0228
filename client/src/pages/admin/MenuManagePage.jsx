import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { getCategories, getMenus, createMenu, updateMenu, deleteMenu } from '../../api/menu.api';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import MenuForm from '../../components/admin/MenuForm';
import Loading from '../../components/common/Loading';
import { formatPrice } from '../../utils/formatters';
import '../../styles/admin.css';

export default function MenuManagePage() {
  const { store } = useAuth();
  const storeId = store?.id || 'store-001';
  const [categories, setCategories] = useState([]);
  const [menus, setMenus] = useState([]);
  const [selectedCat, setSelectedCat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingMenu, setEditingMenu] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => { loadData(); }, [storeId]); // eslint-disable-line

  async function loadData() {
    try {
      const [cRes, mRes] = await Promise.all([getCategories(storeId), getMenus(storeId)]);
      setCategories(cRes.categories);
      setMenus(mRes.menus);
    } catch { /* ignore */ } finally { setLoading(false); }
  }

  async function loadMenus(catId) {
    try {
      const res = await getMenus(storeId, catId);
      setMenus(res.menus);
    } catch { /* ignore */ }
  }

  const handleCatSelect = (catId) => {
    setSelectedCat(catId);
    loadMenus(catId);
  };

  const handleSave = async (data) => {
    try {
      if (editingMenu) {
        await updateMenu(storeId, editingMenu.id, data);
      } else {
        await createMenu(storeId, data);
      }
      setShowForm(false);
      setEditingMenu(null);
      loadMenus(selectedCat);
    } catch { /* ignore */ }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteMenu(storeId, deleteTarget);
      loadMenus(selectedCat);
    } catch { /* ignore */ }
    setDeleteTarget(null);
  };

  const filteredMenus = selectedCat ? menus.filter((m) => m.categoryId === selectedCat) : menus;

  if (loading) return <Loading />;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1 className="admin-page-title" style={{ margin: 0 }}>메뉴 관리</h1>
        <Button onClick={() => { setEditingMenu(null); setShowForm(true); }} data-testid="menu-add-button">메뉴 추가</Button>
      </div>
      <div className="menu-manage">
        <div className="menu-manage__sidebar">
          <div
            style={{ padding: '8px 12px', cursor: 'pointer', borderRadius: 6, background: !selectedCat ? '#eff6ff' : 'transparent', marginBottom: 4 }}
            onClick={() => handleCatSelect(null)}
            data-testid="menu-cat-all"
          >
            전체
          </div>
          {categories.map((cat) => (
            <div
              key={cat.id}
              style={{ padding: '8px 12px', cursor: 'pointer', borderRadius: 6, background: selectedCat === cat.id ? '#eff6ff' : 'transparent', marginBottom: 4 }}
              onClick={() => handleCatSelect(cat.id)}
              data-testid={`menu-cat-${cat.id}`}
            >
              {cat.name}
            </div>
          ))}
        </div>
        <div className="menu-manage__content">
          <div className="menu-manage__list">
            {filteredMenus.map((menu) => (
              <Card key={menu.id} data-testid={`menu-manage-${menu.id}`}>
                {menu.imageUrl && <img src={menu.imageUrl} alt={menu.name} style={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 8, marginBottom: 8 }} />}
                <div style={{ fontWeight: 600 }}>{menu.name}</div>
                <div style={{ color: '#2563eb', fontWeight: 600 }}>{formatPrice(menu.price)}</div>
                <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                  <Button size="small" variant="secondary" onClick={() => { setEditingMenu(menu); setShowForm(true); }} data-testid={`menu-edit-${menu.id}`}>수정</Button>
                  <Button size="small" variant="danger" onClick={() => setDeleteTarget(menu.id)} data-testid={`menu-delete-${menu.id}`}>삭제</Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <Modal isOpen={showForm} onClose={() => { setShowForm(false); setEditingMenu(null); }} title={editingMenu ? '메뉴 수정' : '메뉴 등록'}>
        <MenuForm menu={editingMenu} categories={categories} onSave={handleSave} onCancel={() => { setShowForm(false); setEditingMenu(null); }} />
      </Modal>

      <ConfirmDialog isOpen={!!deleteTarget} message="이 메뉴를 삭제하시겠습니까?" onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
