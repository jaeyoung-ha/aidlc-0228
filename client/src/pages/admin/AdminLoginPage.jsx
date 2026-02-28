import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../../components/common/Button';
import '../../styles/admin.css';

export default function AdminLoginPage() {
  const [storeId, setStoreId] = useState('store-001');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!storeId || !username || !password) { setError('모든 필드를 입력해주세요.'); return; }
    if (username.length < 3) { setError('사용자명은 최소 3자 이상이어야 합니다.'); return; }
    if (password.length < 8) { setError('비밀번호는 최소 8자 이상이어야 합니다.'); return; }
    setLoading(true);
    try {
      await login(storeId, username, password);
      localStorage.setItem('adminLoginTime', String(Date.now()));
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.message || '로그인에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1>관리자 로그인</h1>
        <div className="login-form__field">
          <label htmlFor="admin-storeId">매장 ID</label>
          <input id="admin-storeId" value={storeId} onChange={(e) => setStoreId(e.target.value)} data-testid="admin-login-store-id" />
        </div>
        <div className="login-form__field">
          <label htmlFor="admin-username">사용자명</label>
          <input id="admin-username" value={username} onChange={(e) => setUsername(e.target.value)} data-testid="admin-login-username" />
        </div>
        <div className="login-form__field">
          <label htmlFor="admin-password">비밀번호</label>
          <input id="admin-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} data-testid="admin-login-password" />
        </div>
        {error && <p className="login-form__error">{error}</p>}
        <Button type="submit" disabled={loading} style={{ width: '100%' }} data-testid="admin-login-submit-button">
          {loading ? '로그인 중...' : '로그인'}
        </Button>
      </form>
    </div>
  );
}
