# Frontend Functional Design - Component Structure

## 라우팅 구조

```
/                           → 고객 메뉴 화면 (MenuPage) - 기본 화면
/cart                       → 장바구니 (CartPage)
/order/confirm              → 주문 확인 (OrderConfirmPage)
/order/success/:orderId     → 주문 성공 (OrderSuccessPage, 5초 후 / 리다이렉트)
/orders                     → 주문 내역 (CustomerOrderHistoryPage)
/table-setup                → 테이블 초기 설정 (TableSetupPage)

/admin/login                → 관리자 로그인 (AdminLoginPage)
/admin/dashboard            → 주문 모니터링 대시보드 (DashboardPage)
/admin/tables               → 테이블 관리 (TableManagePage)
/admin/menus                → 메뉴 관리 (MenuManagePage)
/admin/accounts             → 관리자 계정 관리 (AdminManagePage) - 점장 전용
```

---

## 고객용 컴포넌트

### MenuPage
- **상태**: categories[], menus[], selectedCategoryId
- **동작**: 카테고리 탭 클릭 시 해당 메뉴 필터링, 메뉴 카드에서 장바구니 추가
- **하위 컴포넌트**: CategoryTabs, MenuCard, CartFloatingButton

### CartPage
- **상태**: cartItems[] (from CartContext/localStorage)
- **동작**: 수량 증감, 항목 삭제, 장바구니 비우기, 총액 계산
- **하위 컴포넌트**: CartItem, CartSummary, OrderButton

### OrderConfirmPage
- **상태**: cartItems[] (from CartContext), isSubmitting
- **동작**: 주문 내역 최종 확인, 주문 확정 API 호출
- **하위 컴포넌트**: OrderItemList, OrderSummary, ConfirmButton

### OrderSuccessPage
- **상태**: orderId (from URL param), countdown (5초)
- **동작**: 5초 카운트다운 후 메뉴 화면으로 자동 리다이렉트, 장바구니 비우기

### CustomerOrderHistoryPage
- **상태**: orders[], isLoading
- **동작**: 현재 세션 주문 목록 조회, 10초 폴링으로 상태 업데이트
- **하위 컴포넌트**: OrderCard, OrderStatusBadge

### TableSetupPage
- **상태**: storeId, tableNumber, tablePassword, error
- **동작**: 초기 설정 폼 입력, 로그인 API 호출, 성공 시 localStorage 저장 후 메뉴 화면 이동

---

## 관리자용 컴포넌트

### AdminLoginPage
- **상태**: storeId, username, password, error, isLoading
- **동작**: 로그인 폼 입력, 인증 API 호출, JWT 저장, 대시보드 이동

### DashboardPage
- **상태**: tables[], orders (테이블별), selectedTableId, sseConnected
- **동작**: SSE로 실시간 주문 수신, 테이블 카드 그리드 표시, 주문 상태 변경, 주문 삭제
- **하위 컴포넌트**: TableCard, OrderDetailModal, OrderStatusChanger, NewOrderHighlight

### TableManagePage
- **상태**: tables[], selectedTable, showCompleteModal, showHistoryModal, historyOrders[]
- **동작**: 테이블 목록 조회, 초기 설정, 이용 완료 처리, 과거 내역 조회
- **하위 컴포넌트**: TableList, TableSetupForm, CompleteConfirmModal, OrderHistoryModal, DateFilter

### MenuManagePage
- **상태**: categories[], menus[], selectedCategory, editingMenu, showForm
- **동작**: 카테고리/메뉴 CRUD, 이미지 업로드, 노출 순서 드래그 변경
- **하위 컴포넌트**: CategorySidebar, MenuList, MenuForm, ImageUploader, DragSortList

### AdminManagePage (점장 전용)
- **상태**: admins[], editingAdmin, showForm
- **동작**: 관리자 계정 CRUD, 역할 부여
- **하위 컴포넌트**: AdminList, AdminForm, RoleSelector

---

## 공통 컴포넌트

| 컴포넌트 | Props | 설명 |
|---|---|---|
| Button | { children, onClick, variant, disabled, size } | 공통 버튼 (최소 44x44px) |
| Modal | { isOpen, onClose, title, children } | 확인/상세 팝업 |
| Card | { children, onClick, highlighted } | 카드 레이아웃 |
| Loading | { message? } | 로딩 스피너 |
| ErrorMessage | { message, onRetry? } | 에러 표시 |
| Badge | { text, variant } | 상태 뱃지 (대기중/준비중/완료) |
| ConfirmDialog | { message, onConfirm, onCancel } | 확인/취소 다이얼로그 |

---

## Context / State Management

### AuthContext
- **상태**: token, user (admin info), store, isAuthenticated, role
- **메서드**: login(), logout(), isManager()
- **저장**: localStorage (JWT token)

### CartContext
- **상태**: items[], totalAmount
- **메서드**: addItem(), removeItem(), updateQuantity(), clearCart(), getTotal()
- **저장**: localStorage (장바구니 데이터)

### TableAuthContext (고객용)
- **상태**: token, storeId, tableId, tableNumber, sessionId
- **메서드**: tableLogin(), isLoggedIn()
- **저장**: localStorage (테이블 로그인 정보)
