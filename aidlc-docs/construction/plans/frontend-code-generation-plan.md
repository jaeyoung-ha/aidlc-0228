# Code Generation Plan - Frontend Unit (web-client)

## Unit Context
- **Unit Name**: Frontend (web-client)
- **Type**: SPA (React)
- **구현 방식**: Mock 데이터 기반 (Backend 미구현 상태)
- **Code Location**: `client/` (workspace root)
- **관련 Stories**: US-C01~C05, US-A01~A08 (13개 전체)

## Dependencies
- Backend API: 미구현 → Mock 데이터로 대체
- Database: 미구현 → Mock 데이터로 대체
- S3: 미구현 → 로컬 이미지 또는 placeholder로 대체

## Tech Stack
- React 18 + Vite
- React Router v6
- Axios (API client, mock 모드 지원)
- CSS Modules 또는 기본 CSS
- localStorage (상태 영속화)

---

## Generation Steps

### Step 1: Project Setup
- [x] Vite + React 프로젝트 초기화 (`client/`)
- [x] package.json 의존성 정의 (react, react-router-dom, axios)
- [x] Vite 설정 (proxy, 환경변수)
- [x] 기본 디렉토리 구조 생성

### Step 2: Mock Data
- [x] `client/src/mocks/stores.js` - 매장 mock 데이터
- [x] `client/src/mocks/tables.js` - 테이블 mock 데이터
- [x] `client/src/mocks/categories.js` - 카테고리 mock 데이터
- [x] `client/src/mocks/menus.js` - 메뉴 mock 데이터
- [x] `client/src/mocks/orders.js` - 주문 mock 데이터 + 상태 변경 헬퍼
- [x] `client/src/mocks/admins.js` - 관리자 mock 데이터

### Step 3: API Client Layer (Mock 모드)
- [x] `client/src/api/client.js` - axios 인스턴스 + mock/real 전환 로직
- [x] `client/src/api/auth.api.js` - 인증 API (mock 구현)
- [x] `client/src/api/menu.api.js` - 메뉴 API (mock 구현)
- [x] `client/src/api/order.api.js` - 주문 API (mock 구현)
- [x] `client/src/api/table.api.js` - 테이블 API (mock 구현)
- [x] `client/src/api/admin.api.js` - 관리자 API (mock 구현)

### Step 4: Contexts & Hooks
- [x] `client/src/contexts/AuthContext.jsx` - 관리자 인증 Context (BR-A01, BR-A02)
- [x] `client/src/contexts/TableAuthContext.jsx` - 고객 테이블 인증 Context (BR-C01)
- [x] `client/src/contexts/CartContext.jsx` - 장바구니 Context (BR-C03)
- [x] `client/src/hooks/usePolling.js` - 폴링 hook (10초 간격, BR-C05)
- [x] `client/src/hooks/useSSE.js` - SSE hook (mock 모드에서는 setInterval 시뮬레이션)

### Step 5: Common Components
- [x] `client/src/components/common/Button.jsx` - 공통 버튼 (44x44px 최소)
- [x] `client/src/components/common/Modal.jsx` - 모달 컴포넌트
- [x] `client/src/components/common/Card.jsx` - 카드 레이아웃
- [x] `client/src/components/common/Loading.jsx` - 로딩 스피너
- [x] `client/src/components/common/ErrorMessage.jsx` - 에러 표시
- [x] `client/src/components/common/Badge.jsx` - 상태 뱃지
- [x] `client/src/components/common/ConfirmDialog.jsx` - 확인/취소 다이얼로그

### Step 6: Utility & Styles
- [x] `client/src/utils/localStorage.js` - localStorage 헬퍼
- [x] `client/src/utils/formatters.js` - 가격 포맷, 날짜 포맷
- [x] `client/src/styles/global.css` - 글로벌 스타일, CSS 변수
- [x] `client/src/styles/customer.css` - 고객용 스타일
- [x] `client/src/styles/admin.css` - 관리자용 스타일

### Step 7: Customer Pages (US-C01~C05)
- [x] `client/src/pages/customer/TableSetupPage.jsx` - 초기 설정 (US-C01)
- [x] `client/src/components/customer/CategoryTabs.jsx` - 카테고리 탭
- [x] `client/src/components/customer/MenuCard.jsx` - 메뉴 카드
- [x] `client/src/pages/customer/MenuPage.jsx` - 메뉴 화면 (US-C02)
- [x] `client/src/components/customer/CartItem.jsx` - 장바구니 항목
- [x] `client/src/pages/customer/CartPage.jsx` - 장바구니 (US-C03)
- [x] `client/src/pages/customer/OrderConfirmPage.jsx` - 주문 확인 (US-C04)
- [x] `client/src/pages/customer/OrderSuccessPage.jsx` - 주문 성공 (US-C04)
- [x] `client/src/components/customer/OrderStatusBadge.jsx` - 주문 상태 뱃지
- [x] `client/src/pages/customer/CustomerOrderHistoryPage.jsx` - 주문 내역 (US-C05)

### Step 8: Admin Pages (US-A01~A08)
- [x] `client/src/pages/admin/AdminLoginPage.jsx` - 관리자 로그인 (US-A01)
- [x] `client/src/components/admin/AdminLayout.jsx` - 관리자 레이아웃 + 네비게이션 (BR-A02 역할 기반)
- [x] `client/src/components/admin/TableCard.jsx` - 테이블 카드
- [x] `client/src/components/admin/OrderCard.jsx` - 주문 카드
- [x] `client/src/components/admin/OrderDetailModal.jsx` - 주문 상세 모달
- [x] `client/src/pages/admin/DashboardPage.jsx` - 대시보드 (US-A03, US-A05)
- [x] `client/src/pages/admin/TableManagePage.jsx` - 테이블 관리 (US-A04, US-A06, US-A07)
- [x] `client/src/components/admin/MenuForm.jsx` - 메뉴 등록/수정 폼
- [x] `client/src/pages/admin/MenuManagePage.jsx` - 메뉴 관리 (US-A08)
- [x] `client/src/components/admin/AdminForm.jsx` - 관리자 등록/수정 폼
- [x] `client/src/pages/admin/AdminManagePage.jsx` - 계정 관리 (US-A02)

### Step 9: App Routing & Entry Point
- [x] `client/src/App.jsx` - 라우팅 설정 (React Router v6)
- [x] `client/src/index.jsx` - 앱 진입점
- [x] `client/index.html` - HTML 템플릿

### Step 10: Code Summary Documentation
- [x] `aidlc-docs/construction/frontend/code/code-summary.md` - 생성된 코드 요약 문서

---

## Story Traceability

| Story | 구현 Step | 주요 파일 |
|---|---|---|
| US-C01 | Step 4, 7 | TableSetupPage, TableAuthContext |
| US-C02 | Step 7 | MenuPage, CategoryTabs, MenuCard |
| US-C03 | Step 4, 7 | CartPage, CartItem, CartContext |
| US-C04 | Step 7 | OrderConfirmPage, OrderSuccessPage |
| US-C05 | Step 4, 7 | CustomerOrderHistoryPage, usePolling |
| US-A01 | Step 4, 8 | AdminLoginPage, AuthContext |
| US-A02 | Step 8 | AdminManagePage, AdminForm |
| US-A03 | Step 4, 8 | DashboardPage, useSSE, TableCard |
| US-A04 | Step 8 | TableManagePage |
| US-A05 | Step 8 | DashboardPage, OrderDetailModal |
| US-A06 | Step 8 | TableManagePage |
| US-A07 | Step 8 | TableManagePage |
| US-A08 | Step 8 | MenuManagePage, MenuForm |

## Automation Testing Support
- 모든 interactive 요소에 `data-testid` 속성 추가
- 네이밍 규칙: `{component}-{element-role}` (예: `login-form-submit-button`)
