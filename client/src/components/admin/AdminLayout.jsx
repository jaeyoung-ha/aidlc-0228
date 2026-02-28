import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../common/Button';
import '../../styles/admin.css';

export default function AdminLayout() {
  const { user, store, isAuthenticated, logout, isManager } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    navigate('/admin/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const links = [
    { to: '/admin/dashboard', label: '📊 대시보드', roles: ['manager', 'staff'] },
    { to: '/admin/tables', label: '🪑 테이블 관리', roles: ['manager', 'staff'] },
    { to: '/admin/menus', label: '🍽️ 메뉴 관리', roles: ['manager'] },
    { to: '/admin/accounts', label: '👤 계정 관리', roles: ['manager'] },
  ];

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar__logo">🏪 {store?.name || '매장'}</div>
        <nav className="admin-sidebar__nav">
          {links
            .filter((link) => link.roles.includes(user?.role))
            .map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `admin-sidebar__link ${isActive ? 'admin-sidebar__link--active' : ''}`}
                data-testid={`admin-nav-${link.to.split('/').pop()}`}
              >
                {link.label}
              </NavLink>
            ))}
        </nav>
        <div className="admin-sidebar__logout">
          <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: 8 }}>
            {user?.username} ({user?.role === 'manager' ? '점장' : '직원'})
          </div>
          <Button variant="ghost" size="small" onClick={handleLogout} data-testid="admin-logout-button" style={{ color: '#94a3b8', width: '100%' }}>
            로그아웃
          </Button>
        </div>
      </aside>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
