export const mockMenus = [
  // 추천 메뉴
  {
    id: 'menu-1',
    storeId: 'store-001',
    categoryId: 'cat-1',
    name: '김치찌개',
    price: 9000,
    description: '돼지고기와 잘 익은 김치로 끓인 얼큰한 찌개',
    imageUrl: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=400&h=300&fit=crop',
    displayOrder: 1,
  },
  {
    id: 'menu-2',
    storeId: 'store-001',
    categoryId: 'cat-1',
    name: '비빔밥',
    price: 10000,
    description: '신선한 나물과 고추장으로 비벼 먹는 전통 비빔밥',
    imageUrl: 'https://images.unsplash.com/photo-1553163147-622ab57be1c7?w=400&h=300&fit=crop',
    displayOrder: 2,
  },
  {
    id: 'menu-3',
    storeId: 'store-001',
    categoryId: 'cat-1',
    name: '불고기',
    price: 13000,
    description: '달콤한 양념에 재운 소고기 불고기',
    imageUrl: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop',
    displayOrder: 3,
  },
  // 한식
  {
    id: 'menu-4',
    storeId: 'store-001',
    categoryId: 'cat-2',
    name: '된장찌개',
    price: 8000,
    description: '구수한 된장과 두부, 야채가 어우러진 찌개',
    imageUrl: 'https://images.unsplash.com/photo-1607532941433-304659e8198a?w=400&h=300&fit=crop',
    displayOrder: 1,
  },
  {
    id: 'menu-5',
    storeId: 'store-001',
    categoryId: 'cat-2',
    name: '제육볶음',
    price: 11000,
    description: '매콤달콤한 양념의 돼지고기 볶음',
    imageUrl: 'https://images.unsplash.com/photo-1583224964978-2257b960c3d3?w=400&h=300&fit=crop',
    displayOrder: 2,
  },
  {
    id: 'menu-6',
    storeId: 'store-001',
    categoryId: 'cat-2',
    name: '잡채',
    price: 10000,
    description: '당면과 각종 야채, 소고기를 볶은 잡채',
    imageUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&h=300&fit=crop',
    displayOrder: 3,
  },
  {
    id: 'menu-7',
    storeId: 'store-001',
    categoryId: 'cat-2',
    name: '갈비탕',
    price: 14000,
    description: '소갈비를 오래 끓여 우려낸 깊은 맛의 탕',
    imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop',
    displayOrder: 4,
  },
  // 분식
  {
    id: 'menu-8',
    storeId: 'store-001',
    categoryId: 'cat-3',
    name: '떡볶이',
    price: 7000,
    description: '쫄깃한 떡과 매콤한 고추장 소스',
    imageUrl: 'https://images.unsplash.com/photo-1635363638580-c2809d049eee?w=400&h=300&fit=crop',
    displayOrder: 1,
  },
  {
    id: 'menu-9',
    storeId: 'store-001',
    categoryId: 'cat-3',
    name: '김밥',
    price: 5000,
    description: '야채와 단무지가 들어간 클래식 김밥',
    imageUrl: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop',
    displayOrder: 2,
  },
  {
    id: 'menu-10',
    storeId: 'store-001',
    categoryId: 'cat-3',
    name: '라면',
    price: 5000,
    description: '뜨끈한 국물의 한국식 라면',
    imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',
    displayOrder: 3,
  },
  // 음료
  {
    id: 'menu-11',
    storeId: 'store-001',
    categoryId: 'cat-4',
    name: '콜라',
    price: 2000,
    description: '시원한 콜라 500ml',
    imageUrl: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop',
    displayOrder: 1,
  },
  {
    id: 'menu-12',
    storeId: 'store-001',
    categoryId: 'cat-4',
    name: '사이다',
    price: 2000,
    description: '상쾌한 사이다 500ml',
    imageUrl: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=400&h=300&fit=crop',
    displayOrder: 2,
  },
  {
    id: 'menu-13',
    storeId: 'store-001',
    categoryId: 'cat-4',
    name: '식혜',
    price: 3000,
    description: '달콤한 전통 식혜',
    imageUrl: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=300&fit=crop',
    displayOrder: 3,
  },
  // 사이드
  {
    id: 'menu-14',
    storeId: 'store-001',
    categoryId: 'cat-5',
    name: '계란말이',
    price: 6000,
    description: '부드러운 계란말이',
    imageUrl: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400&h=300&fit=crop',
    displayOrder: 1,
  },
  {
    id: 'menu-15',
    storeId: 'store-001',
    categoryId: 'cat-5',
    name: '감자전',
    price: 7000,
    description: '바삭하게 부친 감자전',
    imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop',
    displayOrder: 2,
  },
];

export function getMenusByStore(storeId, categoryId) {
  let filtered = mockMenus.filter((m) => m.storeId === storeId);
  if (categoryId) {
    filtered = filtered.filter((m) => m.categoryId === categoryId);
  }
  return filtered.sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getMenuById(menuId) {
  return mockMenus.find((m) => m.id === menuId) || null;
}
