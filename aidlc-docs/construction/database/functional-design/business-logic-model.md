# Database Functional Design - Business Logic Model

## 데이터 생명주기

### 주문 생명주기
```
[주문 생성] → status: pending
      |
      v
[준비 시작] → status: preparing
      |
      v
[완료 처리] → status: completed
      |
      v
[이용 완료] → 세션 종료, 주문은 DB에 유지 (session status: completed)
```

### 테이블 세션 생명주기
```
[테이블 비어있음] → Table.status: available, 활성 세션 없음
      |
      v
[첫 주문 생성] → TableSession 생성 (status: active), Table.status: occupied
      |
      v
[추가 주문] → 같은 세션에 주문 추가
      |
      v
[이용 완료] → TableSession.status: completed, ended_at 기록
              Table.status: available
              (주문 데이터는 삭제하지 않고 세션으로 구분)
```

---

## 핵심 데이터 규칙

### DR-01: 주문 스냅샷
- OrderItem에 menu_name, unit_price를 저장 (주문 시점 스냅샷)
- 메뉴 가격이 변경되어도 기존 주문 금액에 영향 없음

### DR-02: 세션 기반 주문 분리
- 고객 주문 내역 조회 시 현재 활성 세션(status: active)의 주문만 반환
- 이용 완료 후 세션이 completed가 되면 고객 화면에서 이전 주문 미표시

### DR-03: 과거 내역 조회
- OrderHistory 별도 테이블 불필요 (세션 status로 구분)
- 관리자가 과거 내역 조회 시 completed 세션의 주문을 조회

### DR-04: Soft Delete 미적용
- 주문 삭제 시 실제 DELETE (MVP 단계)
- 메뉴/카테고리 삭제 시 실제 DELETE (OrderItem.menu_id는 NULL 허용)

### DR-05: Multi-tenant 데이터 격리
- 모든 주요 테이블에 store_id 포함
- 모든 쿼리에 store_id 조건 필수

---

## 시드 데이터 전략

Frontend mock 데이터와 일치하는 시드 데이터 생성:
- 1개 매장 (store-001: 맛있는 한식당)
- 6개 테이블 (table-1 ~ table-6)
- 5개 카테고리 (추천, 한식, 분식, 음료, 사이드)
- 15개 메뉴 (Frontend mock과 동일)
- 3개 관리자 (manager, staff1, staff2)
- 샘플 세션 및 주문 데이터
