# 테이블오더 서비스 - Units of Work

## 분해 전략

이 프로젝트는 모놀리식 아키텍처로, 3개의 논리적 Unit으로 분해합니다:
1. **Backend API** - Node.js/Express 서버 (모든 비즈니스 로직, API, SSE)
2. **Frontend** - React 애플리케이션 (고객용 + 관리자용 통합)
3. **Database** - PostgreSQL 스키마 및 마이그레이션

Backend를 먼저 구현하고, 이후 Frontend를 구현하는 순서로 진행합니다.
Database는 Backend와 함께 초기에 설정합니다.

---

## Unit 1: Database Schema (database)

**유형**: Database
**설명**: PostgreSQL 데이터베이스 스키마 정의 및 초기 데이터

**범위**:
- 테이블 스키마 정의 (Store, Table, TableSession, Category, Menu, Order, OrderItem, OrderHistory, Admin)
- 인덱스 정의
- 초기 시드 데이터 (테스트용 매장, 메뉴)

**코드 구조**:
```
database/
  migrations/
    001_initial_schema.sql
  seeds/
    001_sample_data.sql
```

---

## Unit 2: Backend API (api-server)

**유형**: Service (Node.js/Express)
**설명**: REST API 서버, 비즈니스 로직, SSE, 인증/인가

**범위**:
- Express 서버 설정
- 미들웨어 (인증, 검증, 에러 핸들링, CORS)
- Auth 모듈 (관리자 로그인, 테이블 로그인, JWT)
- Order 모듈 (주문 CRUD, 상태 변경)
- Menu 모듈 (메뉴/카테고리 CRUD)
- Table 모듈 (테이블 관리, 세션 관리)
- Admin 모듈 (관리자 계정 CRUD)
- SSE 모듈 (실시간 주문 스트림)
- Image 모듈 (S3 업로드)
- History 모듈 (과거 주문 이력)

**코드 구조**:
```
server/
  src/
    app.js                  # Express 앱 설정
    server.js               # 서버 시작점
    config/
      database.js           # DB 연결 설정
      s3.js                 # S3 설정
    middleware/
      auth.js               # JWT 인증 미들웨어
      roleGuard.js          # 역할 기반 접근 제어
      validation.js         # 입력값 검증
      errorHandler.js       # 글로벌 에러 핸들러
    routes/
      auth.routes.js
      store.routes.js
      table.routes.js
      menu.routes.js
      order.routes.js
      admin.routes.js
      sse.routes.js
    services/
      auth.service.js
      order.service.js
      menu.service.js
      table.service.js
      session.service.js
      sse.service.js
      history.service.js
      admin.service.js
      image.service.js
    models/
      index.js              # 모델 export
    package.json
```

---

## Unit 3: Frontend (web-client)

**유형**: SPA (React)
**설명**: 고객용 + 관리자용 통합 React 애플리케이션

**범위**:
- 고객용 페이지 (메뉴, 장바구니, 주문, 주문내역)
- 관리자용 페이지 (로그인, 대시보드, 테이블관리, 메뉴관리, 계정관리)
- 공통 컴포넌트 (레이아웃, 버튼, 모달 등)
- API 클라이언트 (axios)
- 상태 관리 (React Context 또는 zustand)
- 라우팅 (React Router)

**코드 구조**:
```
client/
  src/
    App.jsx
    index.jsx
    api/
      client.js             # axios 인스턴스
      auth.api.js
      menu.api.js
      order.api.js
      table.api.js
      admin.api.js
    pages/
      customer/
        MenuPage.jsx
        CartPage.jsx
        OrderConfirmPage.jsx
        OrderHistoryPage.jsx
        TableSetupPage.jsx
      admin/
        LoginPage.jsx
        DashboardPage.jsx
        TableManagePage.jsx
        MenuManagePage.jsx
        AdminManagePage.jsx
        OrderHistoryPage.jsx
    components/
      common/
        Button.jsx
        Modal.jsx
        Card.jsx
        Loading.jsx
      customer/
        MenuCard.jsx
        CartItem.jsx
        CategoryTabs.jsx
        OrderStatusBadge.jsx
      admin/
        TableCard.jsx
        OrderCard.jsx
        MenuForm.jsx
    hooks/
      useAuth.js
      useCart.js
      useSSE.js
      usePolling.js
    contexts/
      AuthContext.jsx
      CartContext.jsx
    utils/
      localStorage.js
      formatters.js
    package.json
```

---

## 구현 순서

1. **Frontend** → React 앱 구현 (고객용 → 관리자용, mock 데이터 기반)
2. **Database Schema** → 스키마 생성, 시드 데이터
3. **Backend API** → API 서버 구현 (Auth → Table → Menu → Order → SSE → Admin → History → Image)
4. **Frontend API 연동** → mock 데이터를 실제 API 호출로 전환
