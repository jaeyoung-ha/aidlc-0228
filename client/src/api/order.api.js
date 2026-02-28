import apiClient, { USE_MOCK } from './client';
import { getOrdersByStore, createOrder as mockCreate, updateOrderStatus as mockUpdateStatus, deleteOrder as mockDelete } from '../mocks/orders';

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export async function getOrders(storeId, filters = {}) {
  if (USE_MOCK) {
    await delay(200);
    return { orders: getOrdersByStore(storeId, filters) };
  }
  const { data } = await apiClient.get(`/stores/${storeId}/orders`, { params: filters });
  return data;
}

export async function getTableOrders(storeId, tableId, sessionId) {
  if (USE_MOCK) {
    await delay(200);
    return { orders: getOrdersByStore(storeId, { tableId, sessionId }) };
  }
  const { data } = await apiClient.get(`/stores/${storeId}/tables/${tableId}/orders`, { params: { sessionId } });
  return data;
}

export async function createOrder(storeId, tableId, sessionId, items) {
  if (USE_MOCK) {
    await delay(400);
    const order = mockCreate(storeId, tableId, sessionId, items);
    return { order };
  }
  const { data } = await apiClient.post(`/stores/${storeId}/orders`, { tableId, items });
  return data;
}

export async function updateOrderStatus(storeId, orderId, status) {
  if (USE_MOCK) {
    await delay(300);
    const order = mockUpdateStatus(orderId, status);
    if (!order) throw new Error('상태 변경에 실패했습니다.');
    return { order };
  }
  const { data } = await apiClient.put(`/stores/${storeId}/orders/${orderId}/status`, { status });
  return data;
}

export async function deleteOrderApi(storeId, orderId) {
  if (USE_MOCK) {
    await delay(300);
    const success = mockDelete(orderId);
    if (!success) throw new Error('주문 삭제에 실패했습니다.');
    return { success };
  }
  const { data } = await apiClient.delete(`/stores/${storeId}/orders/${orderId}`);
  return data;
}

export async function getOrderHistory(storeId, tableId, date) {
  if (USE_MOCK) {
    await delay(300);
    return { history: getOrdersByStore(storeId, { tableId }) };
  }
  const { data } = await apiClient.get(`/stores/${storeId}/tables/${tableId}/order-history`, { params: { date } });
  return data;
}
