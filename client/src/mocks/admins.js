export const mockAdmins = [
  { id: 'admin-1', storeId: 'store-001', username: 'manager', password: 'password1234', role: 'manager', createdAt: '2026-01-01T00:00:00Z' },
  { id: 'admin-2', storeId: 'store-001', username: 'staff1', password: 'password1234', role: 'staff', createdAt: '2026-01-15T00:00:00Z' },
  { id: 'admin-3', storeId: 'store-001', username: 'staff2', password: 'password1234', role: 'staff', createdAt: '2026-02-01T00:00:00Z' },
];

export function getAdminsByStore(storeId) {
  return mockAdmins.filter((a) => a.storeId === storeId);
}

export function authenticateAdmin(storeId, username, password) {
  return mockAdmins.find(
    (a) => a.storeId === storeId && a.username === username && a.password === password
  ) || null;
}
