import apiClient, { USE_MOCK } from './client';
import { getAdminsByStore, mockAdmins } from '../mocks/admins';

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export async function getAdmins(storeId) {
  if (USE_MOCK) {
    await delay(200);
    return { admins: getAdminsByStore(storeId).map(({ password, ...a }) => a) };
  }
  const { data } = await apiClient.get(`/stores/${storeId}/admins`);
  return data;
}

export async function createAdmin(storeId, payload) {
  if (USE_MOCK) {
    await delay(300);
    const admin = { id: `admin-${Date.now()}`, storeId, createdAt: new Date().toISOString(), ...payload };
    mockAdmins.push(admin);
    const { password, ...safe } = admin;
    return { admin: safe };
  }
  const { data } = await apiClient.post(`/stores/${storeId}/admins`, payload);
  return data;
}

export async function updateAdmin(storeId, adminId, payload) {
  if (USE_MOCK) {
    await delay(300);
    const admin = mockAdmins.find((a) => a.id === adminId);
    if (admin) Object.assign(admin, payload);
    const { password, ...safe } = admin;
    return { admin: safe };
  }
  const { data } = await apiClient.put(`/stores/${storeId}/admins/${adminId}`, payload);
  return data;
}

export async function deleteAdmin(storeId, adminId) {
  if (USE_MOCK) {
    await delay(300);
    const idx = mockAdmins.findIndex((a) => a.id === adminId);
    if (idx === -1) throw new Error('관리자를 찾을 수 없습니다.');
    mockAdmins.splice(idx, 1);
    return { success: true };
  }
  const { data } = await apiClient.delete(`/stores/${storeId}/admins/${adminId}`);
  return data;
}
