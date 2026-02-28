let orderIdCounter = 3;

export const mockOrders = [
  {
    id: 'order-1',
    storeId: 'store-001',
    tableId: 'table-2',
    sessionId: 'session-2',
    status: 'pending',
    items: [
      { menuId: 'menu-1', menuName: '김치찌개', price: 9000, quantity: 2 },
      { menuId: 'menu-11', menuName: '콜라', price: 2000, quantity: 2 },
    ],
    totalAmount: 22000,
    createdAt: '2026-02-28T11:30:00Z',
  },
  {
    id: 'order-2',
    storeId: 'store-001',
    tableId: 'table-3',
    sessionId: 'session-3',
    status: 'preparing',
    items: [
      { menuId: 'menu-2', menuName: '비빔밥', price: 10000, quantity: 1 },
      { menuId: 'menu-5', menuName: '제육볶음', price: 11000, quantity: 1 },
      { menuId: 'menu-12', menuName: '사이다', price: 2000, quantity: 1 },
    ],
    totalAmount: 23000,
    createdAt: '2026-02-28T11:25:00Z',
  },
  {
    id: 'order-3',
    storeId: 'store-001',
    tableId: 'table-6',
    sessionId: 'session-6',
    status: 'completed',
    items: [
      { menuId: 'menu-3', menuName: '불고기', price: 13000, quantity: 1 },
    ],
    totalAmount: 13000,
    createdAt: '2026-02-28T11:00:00Z',
  },
];

export function getOrdersByStore(storeId, { tableId, status, sessionId } = {}) {
  let filtered = mockOrders.filter((o) => o.storeId === storeId);
  if (tableId) filtered = filtered.filter((o) => o.tableId === tableId);
  if (status) filtered = filtered.filter((o) => o.status === status);
  if (sessionId) filtered = filtered.filter((o) => o.sessionId === sessionId);
  return filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export function createOrder(storeId, tableId, sessionId, items) {
  orderIdCounter++;
  const order = {
    id: `order-${orderIdCounter}`,
    storeId,
    tableId,
    sessionId,
    status: 'pending',
    items: items.map((item) => ({ ...item })),
    totalAmount: items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    createdAt: new Date().toISOString(),
  };
  mockOrders.push(order);
  return order;
}

export function updateOrderStatus(orderId, newStatus) {
  const order = mockOrders.find((o) => o.id === orderId);
  if (!order) return null;
  const flow = { pending: 'preparing', preparing: 'completed' };
  if (flow[order.status] === newStatus) {
    order.status = newStatus;
    return order;
  }
  return null;
}

export function deleteOrder(orderId) {
  const idx = mockOrders.findIndex((o) => o.id === orderId);
  if (idx === -1) return false;
  mockOrders.splice(idx, 1);
  return true;
}
