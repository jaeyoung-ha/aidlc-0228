import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTableAuth } from '../../contexts/TableAuthContext';
import Button from '../../components/common/Button';
import '../../styles/customer.css';

export default function TableSetupPage() {
  const [storeId, setStoreId] = useState('store-001');
  const [tableNumber, setTableNumber] = useState('');
  const [tablePassword, setTablePassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { tableLogin } = useTableAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!storeId || !tableNumber || !tablePassword) {
      setError('모든 필드를 입력해주세요.');
      return;
    }
    if (tablePassword.length < 4) {
      setError('비밀번호는 최소 4자 이상이어야 합니다.');
      return;
    }
    setLoading(true);
    try {
      await tableLogin(storeId, Number(tableNumber), tablePassword);
      navigate('/');
    } catch (err) {
      setError(err.message || '로그인에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="customer-layout">
      <div className="customer-header">
        <h1>테이블 초기 설정</h1>
      </div>
      <div className="customer-content" style={{ maxWidth: 360, margin: '40px auto' }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="storeId">매장 ID</label>
            <input id="storeId" value={storeId} onChange={(e) => setStoreId(e.target.value)} data-testid="table-setup-store-id" />
          </div>
          <div className="form-group">
            <label htmlFor="tableNumber">테이블 번호</label>
            <input id="tableNumber" type="number" min="1" value={tableNumber} onChange={(e) => setTableNumber(e.target.value)} data-testid="table-setup-table-number" />
          </div>
          <div className="form-group">
            <label htmlFor="tablePassword">비밀번호</label>
            <input id="tablePassword" type="password" value={tablePassword} onChange={(e) => setTablePassword(e.target.value)} data-testid="table-setup-password" />
          </div>
          {error && <p className="form-error" style={{ marginBottom: 12 }}>{error}</p>}
          <Button type="submit" disabled={loading} style={{ width: '100%' }} data-testid="table-setup-submit-button">
            {loading ? '로그인 중...' : '설정 완료'}
          </Button>
        </form>
      </div>
    </div>
  );
}
