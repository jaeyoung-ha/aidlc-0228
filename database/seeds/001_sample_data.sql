-- 테이블오더 서비스 - Sample Seed Data
-- Frontend mock 데이터와 일치

-- Store
INSERT INTO store (id, name, address, phone) VALUES
('store-001', '맛있는 한식당', '서울시 강남구 테헤란로 123', '02-1234-5678');

-- Admin (password: password1234 → bcrypt hash)
-- 실제 운영 시 bcrypt 해시 사용. 아래는 '$2b$10$...' 형태의 placeholder
INSERT INTO admin (id, store_id, username, password_hash, role) VALUES
('admin-1', 'store-001', 'manager', '$2b$10$placeholder_hash_for_password1234_manager', 'manager'),
('admin-2', 'store-001', 'staff1', '$2b$10$placeholder_hash_for_password1234_staff1', 'staff'),
('admin-3', 'store-001', 'staff2', '$2b$10$placeholder_hash_for_password1234_staff2', 'staff');

-- Table
INSERT INTO "table" (id, store_id, table_number, table_password, status) VALUES
('table-1', 'store-001', 1, '1234', 'available'),
('table-2', 'store-001', 2, '1234', 'occupied'),
('table-3', 'store-001', 3, '1234', 'occupied'),
('table-4', 'store-001', 4, '1234', 'available'),
('table-5', 'store-001', 5, '1234', 'available'),
('table-6', 'store-001', 6, '1234', 'occupied');

-- Category
INSERT INTO category (id, store_id, name, display_order) VALUES
('cat-1', 'store-001', '추천 메뉴', 1),
('cat-2', 'store-001', '한식', 2),
('cat-3', 'store-001', '분식', 3),
('cat-4', 'store-001', '음료', 4),
('cat-5', 'store-001', '사이드', 5);

-- Menu (추천 메뉴)
INSERT INTO menu (id, store_id, category_id, name, price, description, image_url, display_order) VALUES
('menu-1', 'store-001', 'cat-1', '김치찌개', 9000, '돼지고기와 잘 익은 김치로 끓인 얼큰한 찌개', 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=400&h=300&fit=crop', 1),
('menu-2', 'store-001', 'cat-1', '비빔밥', 10000, '신선한 나물과 고추장으로 비벼 먹는 전통 비빔밥', 'https://images.unsplash.com/photo-1553163147-622ab57be1c7?w=400&h=300&fit=crop', 2),
('menu-3', 'store-001', 'cat-1', '불고기', 13000, '달콤한 양념에 재운 소고기 불고기', 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop', 3);

-- Menu (한식)
INSERT INTO menu (id, store_id, category_id, name, price, description, image_url, display_order) VALUES
('menu-4', 'store-001', 'cat-2', '된장찌개', 8000, '구수한 된장과 두부, 야채가 어우러진 찌개', 'https://images.unsplash.com/photo-1607532941433-304659e8198a?w=400&h=300&fit=crop', 1),
('menu-5', 'store-001', 'cat-2', '제육볶음', 11000, '매콤달콤한 양념의 돼지고기 볶음', 'https://images.unsplash.com/photo-1583224964978-2257b960c3d3?w=400&h=300&fit=crop', 2),
('menu-6', 'store-001', 'cat-2', '잡채', 10000, '당면과 각종 야채, 소고기를 볶은 잡채', 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&h=300&fit=crop', 3),
('menu-7', 'store-001', 'cat-2', '갈비탕', 14000, '소갈비를 오래 끓여 우려낸 깊은 맛의 탕', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop', 4);

-- Menu (분식)
INSERT INTO menu (id, store_id, category_id, name, price, description, image_url, display_order) VALUES
('menu-8', 'store-001', 'cat-3', '떡볶이', 7000, '쫄깃한 떡과 매콤한 고추장 소스', 'https://images.unsplash.com/photo-1635363638580-c2809d049eee?w=400&h=300&fit=crop', 1),
('menu-9', 'store-001', 'cat-3', '김밥', 5000, '야채와 단무지가 들어간 클래식 김밥', 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop', 2),
('menu-10', 'store-001', 'cat-3', '라면', 5000, '뜨끈한 국물의 한국식 라면', 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop', 3);

-- Menu (음료)
INSERT INTO menu (id, store_id, category_id, name, price, description, image_url, display_order) VALUES
('menu-11', 'store-001', 'cat-4', '콜라', 2000, '시원한 콜라 500ml', 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop', 1),
('menu-12', 'store-001', 'cat-4', '사이다', 2000, '상쾌한 사이다 500ml', 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=400&h=300&fit=crop', 2),
('menu-13', 'store-001', 'cat-4', '식혜', 3000, '달콤한 전통 식혜', 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=300&fit=crop', 3);

-- Menu (사이드)
INSERT INTO menu (id, store_id, category_id, name, price, description, image_url, display_order) VALUES
('menu-14', 'store-001', 'cat-5', '계란말이', 6000, '부드러운 계란말이', 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400&h=300&fit=crop', 1),
('menu-15', 'store-001', 'cat-5', '감자전', 7000, '바삭하게 부친 감자전', 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop', 2);

-- TableSession (활성 세션)
INSERT INTO table_session (id, table_id, store_id, status) VALUES
('session-2', 'table-2', 'store-001', 'active'),
('session-3', 'table-3', 'store-001', 'active'),
('session-6', 'table-6', 'store-001', 'active');

-- Order (샘플 주문)
INSERT INTO "order" (id, store_id, table_id, session_id, status, total_amount, created_at) VALUES
('order-1', 'store-001', 'table-2', 'session-2', 'pending', 22000, '2026-02-28 11:30:00'),
('order-2', 'store-001', 'table-3', 'session-3', 'preparing', 23000, '2026-02-28 11:25:00'),
('order-3', 'store-001', 'table-6', 'session-6', 'completed', 13000, '2026-02-28 11:00:00');

-- OrderItem
INSERT INTO order_item (id, order_id, menu_id, menu_name, quantity, unit_price) VALUES
('item-1', 'order-1', 'menu-1', '김치찌개', 2, 9000),
('item-2', 'order-1', 'menu-11', '콜라', 2, 2000),
('item-3', 'order-2', 'menu-2', '비빔밥', 1, 10000),
('item-4', 'order-2', 'menu-5', '제육볶음', 1, 11000),
('item-5', 'order-2', 'menu-12', '사이다', 1, 2000),
('item-6', 'order-3', 'menu-3', '불고기', 1, 13000);
