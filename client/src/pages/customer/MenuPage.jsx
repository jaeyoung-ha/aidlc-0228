import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTableAuth } from '../../contexts/TableAuthContext';
import { useCart } from '../../contexts/CartContext';
import { getCategories, getMenus } from '../../api/menu.api';
import CategoryTabs from '../../components/customer/CategoryTabs';
import MenuCard from '../../components/customer/MenuCard';
import Loading from '../../components/common/Loading';
import ErrorMessage from '../../components/common/ErrorMessage';
import { formatPrice } from '../../utils/formatters';
import '../../styles/customer.css';

export default function MenuPage() {
  const { storeId, storeName, isLoggedIn } = useTableAuth();
  const { addItem, totalCount, totalAmount } = useCart();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [menus, setMenus] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const effectiveStoreId = storeId || 'store-001';

  useEffect(() => {
    loadData();
  }, [effectiveStoreId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    loadMenus();
  }, [selectedCategory]); // eslint-disable-line react-hooks/exhaustive-deps

  async function loadData() {
    setLoading(true);
    try {
      const [catRes, menuRes] = await Promise.all([
        getCategories(effectiveStoreId),
        getMenus(effectiveStoreId),
      ]);
      setCategories(catRes.categories);
      setMenus(menuRes.menus);
    } catch (err) {
      setError('메뉴를 불러오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  }

  async function loadMenus() {
    try {
      const res = await getMenus(effectiveStoreId, selectedCategory);
      setMenus(res.menus);
    } catch {
      // 무시
    }
  }

  if (loading) return <div className="customer-layout"><Loading /></div>;
  if (error) return <div className="customer-layout"><ErrorMessage message={error} onRetry={loadData} /></div>;

  return (
    <div className="customer-layout">
      <div className="customer-header">
        <h1>{storeName || '맛있는 한식당'}</h1>
        <button
          className="category-tab"
          onClick={() => navigate('/orders')}
          data-testid="menu-order-history-button"
          style={{ fontSize: '0.8rem' }}
        >
          주문내역
        </button>
      </div>
      <CategoryTabs categories={categories} selectedId={selectedCategory} onSelect={setSelectedCategory} />
      <div className="customer-content">
        {menus.length === 0 ? (
          <div className="empty-state">등록된 메뉴가 없습니다</div>
        ) : (
          <div className="menu-grid">
            {menus.map((menu) => (
              <MenuCard key={menu.id} menu={menu} onAdd={addItem} />
            ))}
          </div>
        )}
      </div>
      {totalCount > 0 && (
        <button className="cart-float" onClick={() => navigate('/cart')} data-testid="cart-floating-button">
          <span>장바구니 ({totalCount})</span>
          <span>{formatPrice(totalAmount)}</span>
        </button>
      )}
    </div>
  );
}
