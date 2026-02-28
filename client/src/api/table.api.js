import apiClient, { USE_MOCK } from './client';
import { getTablesByStore, mockTables } from '../mocks/tables';

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export async function getTables(storeId) {
  if (USE_MOCK) {
    await delay(200);
    return { tables: getTablesByStore(storeId) };
  }
  const { data } = await apiClient.get(`/stores/${storeId}/tables`);
  return data;
}

export async function createTable(storeId, payload) {
  if (USE_MOCK) {
    await delay(300);
    const table = { id: `table-${Date.now()}`, storeId, status: 'available', sessionId: null, ...payload };
    mockTables.push(table);
    return { table };
  }
  const { data } = await apiClient.post(`/stores/${storeId}/tables`, payload);
  return data;
}

export async function updateTable(storeId, tableId, payload) {
  if (USE_MOCK) {
    await delay(300);
    const table = mockTables.find((t) => t.id === tableId);
    if (table) Object.assign(table, payload);
    return { table };
  }
  const { data } = await apiClient.put(`/stores/${storeId}/tables/${tableId}`, payload);
  return data;
}

export async function completeTable(storeId, tableId) {
  if (USE_MOCK) {
    await delay(400);
    const table = mockTables.find((t) => t.id === tableId);
    if (table) {
      table.sessionId = null;
      table.status = 'available';
    }
    return { success: true, completedAt: new Date().toISOString() };
  }
  const { data } = await apiClient.post(`/stores/${storeId}/tables/${tableId}/complete`);
  return data;
}
