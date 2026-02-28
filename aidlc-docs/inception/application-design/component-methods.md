# 테이블오더 서비스 - Component Methods

> 참고: 상세 비즈니스 로직은 Functional Design (CONSTRUCTION) 단계에서 정의됩니다.

---

## API Server - Auth Module

| Method | Input | Output | 설명 |
|---|---|---|---|
| `POST /api/auth/admin/login` | { storeId, username, password } | { token, admin, store } | 관리자 로그인 |
| `POST /api/auth/table/login` | { storeId, tableNumber, tablePassword } | { token, table, store } | 테이블 태블릿 로그인 |
| `POST /api/auth/verify` | Authorization header | { valid, decoded } | 토큰 검증 |

---

## API Server - Store Module

| Method | Input | Output | 설명 |
|---|---|---|---|
| `GET /api/stores/:storeId` | storeId (param) | { store } | 매장 정보 조회 |

---

## API Server - Table Module

| Method | Input | Output | 설명 |
|---|---|---|---|
| `GET /api/stores/:storeId/tables` | storeId (param) | { tables[] } | 매장 테이블 목록 |
| `POST /api/stores/:storeId/tables` | { tableNumber, tablePassword } | { table } | 테이블 등록/설정 |
| `PUT /api/stores/:storeId/tables/:tableId` | { tablePassword? } | { table } | 테이블 정보 수정 |
| `POST /api/stores/:storeId/tables/:tableId/complete` | tableId (param) | { success, completedAt } | 테이블 이용 완료 |

---

## API Server - Menu Module

| Method | Input | Output | 설명 |
|---|---|---|---|
| `GET /api/stores/:storeId/categories` | storeId (param) | { categories[] } | 카테고리 목록 |
| `POST /api/stores/:storeId/categories` | { name, displayOrder } | { category } | 카테고리 등록 |
| `PUT /api/stores/:storeId/categories/:categoryId` | { name?, displayOrder? } | { category } | 카테고리 수정 |
| `DELETE /api/stores/:storeId/categories/:categoryId` | categoryId (param) | { success } | 카테고리 삭제 |
| `GET /api/stores/:storeId/menus` | storeId, categoryId? (query) | { menus[] } | 메뉴 목록 |
| `POST /api/stores/:storeId/menus` | { name, price, description, categoryId, imageUrl, displayOrder } | { menu } | 메뉴 등록 |
| `PUT /api/stores/:storeId/menus/:menuId` | { name?, price?, ... } | { menu } | 메뉴 수정 |
| `DELETE /api/stores/:storeId/menus/:menuId` | menuId (param) | { success } | 메뉴 삭제 |
| `PUT /api/stores/:storeId/menus/reorder` | { menuIds[] } | { success } | 메뉴 순서 변경 |
| `POST /api/stores/:storeId/menus/:menuId/image` | multipart/form-data (image) | { imageUrl } | 메뉴 이미지 업로드 |

---

## API Server - Order Module

| Method | Input | Output | 설명 |
|---|---|---|---|
| `POST /api/stores/:storeId/orders` | { tableId, items[{menuId, quantity}] } | { order } | 주문 생성 |
| `GET /api/stores/:storeId/orders` | storeId, tableId?, status? (query) | { orders[] } | 주문 목록 조회 |
| `GET /api/stores/:storeId/orders/:orderId` | orderId (param) | { order, items[] } | 주문 상세 조회 |
| `PUT /api/stores/:storeId/orders/:orderId/status` | { status } | { order } | 주문 상태 변경 |
| `DELETE /api/stores/:storeId/orders/:orderId` | orderId (param) | { success } | 주문 삭제 |
| `GET /api/stores/:storeId/tables/:tableId/orders` | tableId, sessionId? (query) | { orders[] } | 테이블별 주문 조회 |
| `GET /api/stores/:storeId/tables/:tableId/order-history` | tableId, date? (query) | { history[] } | 과거 주문 내역 |

---

## API Server - SSE Module

| Method | Input | Output | 설명 |
|---|---|---|---|
| `GET /api/stores/:storeId/orders/stream` | storeId (param), Authorization header | SSE stream | 실시간 주문 스트림 |

---

## API Server - Admin Module

| Method | Input | Output | 설명 |
|---|---|---|---|
| `GET /api/stores/:storeId/admins` | storeId (param) | { admins[] } | 관리자 목록 |
| `POST /api/stores/:storeId/admins` | { username, password, role } | { admin } | 관리자 등록 |
| `PUT /api/stores/:storeId/admins/:adminId` | { password?, role? } | { admin } | 관리자 수정 |
| `DELETE /api/stores/:storeId/admins/:adminId` | adminId (param) | { success } | 관리자 삭제 |
