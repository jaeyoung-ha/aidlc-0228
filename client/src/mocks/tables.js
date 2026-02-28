export const mockTables = [
  { id: 'table-1', storeId: 'store-001', tableNumber: 1, tablePassword: '1234', sessionId: null, status: 'available' },
  { id: 'table-2', storeId: 'store-001', tableNumber: 2, tablePassword: '1234', sessionId: 'session-2', status: 'occupied' },
  { id: 'table-3', storeId: 'store-001', tableNumber: 3, tablePassword: '1234', sessionId: 'session-3', status: 'occupied' },
  { id: 'table-4', storeId: 'store-001', tableNumber: 4, tablePassword: '1234', sessionId: null, status: 'available' },
  { id: 'table-5', storeId: 'store-001', tableNumber: 5, tablePassword: '1234', sessionId: null, status: 'available' },
  { id: 'table-6', storeId: 'store-001', tableNumber: 6, tablePassword: '1234', sessionId: 'session-6', status: 'occupied' },
];

export function getTablesByStore(storeId) {
  return mockTables.filter((t) => t.storeId === storeId);
}

export function getTable(storeId, tableNumber) {
  return mockTables.find((t) => t.storeId === storeId && t.tableNumber === tableNumber) || null;
}
