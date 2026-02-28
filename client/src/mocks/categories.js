export const mockCategories = [
  { id: 'cat-1', storeId: 'store-001', name: '추천 메뉴', displayOrder: 1 },
  { id: 'cat-2', storeId: 'store-001', name: '한식', displayOrder: 2 },
  { id: 'cat-3', storeId: 'store-001', name: '분식', displayOrder: 3 },
  { id: 'cat-4', storeId: 'store-001', name: '음료', displayOrder: 4 },
  { id: 'cat-5', storeId: 'store-001', name: '사이드', displayOrder: 5 },
];

export function getCategoriesByStore(storeId) {
  return mockCategories
    .filter((c) => c.storeId === storeId)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}
