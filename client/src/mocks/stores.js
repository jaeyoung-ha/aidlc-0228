export const mockStores = [
  {
    id: 'store-001',
    name: '맛있는 한식당',
    address: '서울시 강남구 테헤란로 123',
    phone: '02-1234-5678',
    createdAt: '2026-01-01T00:00:00Z',
  },
];

export function getStore(storeId) {
  return mockStores.find((s) => s.id === storeId) || null;
}
