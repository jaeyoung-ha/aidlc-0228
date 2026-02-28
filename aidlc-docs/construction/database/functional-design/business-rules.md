# Database Functional Design - Business Rules

## 데이터 무결성 규칙

### BR-D01: Store 참조 무결성
- 모든 하위 엔티티(Admin, Table, Category, Menu, Order)는 유효한 store_id 필수
- Store 삭제 시 CASCADE (MVP에서는 Store 삭제 기능 없음)

### BR-D02: 주문 상태 전이
- 허용 전이: pending → preparing → completed
- 역방향 전이 불가 (DB 레벨에서는 제약 없음, 서비스 레이어에서 제어)

### BR-D03: 테이블 번호 유일성
- 동일 매장 내 테이블 번호 중복 불가 (UNIQUE(store_id, table_number))

### BR-D04: 관리자 사용자명 유일성
- 동일 매장 내 사용자명 중복 불가 (UNIQUE(store_id, username))

### BR-D05: 가격 제약
- Menu.price >= 0 (정수, 원 단위)
- OrderItem.unit_price >= 0
- OrderItem.quantity > 0
- Order.total_amount >= 0

### BR-D06: 세션 활성 제약
- 하나의 테이블에 동시에 하나의 active 세션만 존재 가능
- 서비스 레이어에서 제어 (새 세션 생성 전 기존 active 세션 확인)

### BR-D07: 타임스탬프 자동 관리
- created_at: INSERT 시 자동 설정 (DEFAULT NOW())
- updated_at: UPDATE 시 자동 갱신 (트리거 또는 서비스 레이어)
