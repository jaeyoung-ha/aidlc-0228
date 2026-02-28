import apiClient, { USE_MOCK } from './client';
import { authenticateAdmin } from '../mocks/admins';
import { getTable } from '../mocks/tables';

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

// 관리자 로그인
export async function adminLogin(storeId, username, password) {
  if (USE_MOCK) {
    await delay(300);
    const admin = authenticateAdmin(storeId, username, password);
    if (!admin) throw new Error('아이디 또는 비밀번호가 올바르지 않습니다.');
    const token = `mock-admin-token-${admin.id}-${Date.now()}`;
    return { token, admin: { id: admin.id, username: admin.username, role: admin.role }, store: { id: storeId, name: '맛있는 한식당' } };
  }
  const { data } = await apiClient.post('/auth/admin/login', { storeId, username, password });
  return data;
}

// 테이블 로그인
export async function tableLogin(storeId, tableNumber, tablePassword) {
  if (USE_MOCK) {
    await delay(300);
    const table = getTable(storeId, tableNumber);
    if (!table || table.tablePassword !== tablePassword) throw new Error('테이블 정보가 올바르지 않습니다.');
    const token = `mock-table-token-${table.id}-${Date.now()}`;
    const sessionId = table.sessionId || `session-new-${Date.now()}`;
    return { token, table: { id: table.id, tableNumber: table.tableNumber, sessionId }, store: { id: storeId, name: '맛있는 한식당' } };
  }
  const { data } = await apiClient.post('/auth/table/login', { storeId, tableNumber, tablePassword });
  return data;
}

// 토큰 검증
export async function verifyToken() {
  if (USE_MOCK) {
    await delay(100);
    const token = localStorage.getItem('token');
    if (!token) throw new Error('토큰이 없습니다.');
    return { valid: true };
  }
  const { data } = await apiClient.post('/auth/verify');
  return data;
}
