# Code Summary - Database Unit

## 생성된 파일

### Migration
- `database/migrations/001_initial_schema.sql` - 전체 데이터베이스 스키마

### Seed Data
- `database/seeds/001_sample_data.sql` - 샘플 시드 데이터

---

## 스키마 요약

### 테이블 (8개)
| 테이블 | 설명 | PK 타입 |
|---|---|---|
| store | 매장 정보 | VARCHAR(50) |
| admin | 관리자 계정 | VARCHAR(50) |
| "table" | 테이블 정보 | VARCHAR(50) |
| table_session | 테이블 세션 | VARCHAR(50) |
| category | 메뉴 카테고리 | VARCHAR(50) |
| menu | 메뉴 항목 | VARCHAR(50) |
| "order" | 주문 | VARCHAR(50) |
| order_item | 주문 항목 | VARCHAR(50) |

### 인덱스 (10개)
- `idx_admin_store` - admin(store_id)
- `idx_table_store` - "table"(store_id)
- `idx_session_table` - table_session(table_id, status)
- `idx_session_store` - table_session(store_id)
- `idx_category_store` - category(store_id, display_order)
- `idx_menu_store_cat` - menu(store_id, category_id, display_order)
- `idx_order_store` - "order"(store_id, created_at DESC)
- `idx_order_table_session` - "order"(table_id, session_id)
- `idx_order_status` - "order"(store_id, status)
- `idx_orderitem_order` - order_item(order_id)

### 트리거
- `update_updated_at()` 함수 - store, admin, "table", menu, "order" 테이블에 적용

### 제약조건
- FK: 모든 테이블 간 참조 무결성 (ON DELETE CASCADE / SET NULL)
- CHECK: role IN ('manager','staff'), status IN ('available','occupied'), status IN ('active','completed'), status IN ('pending','preparing','completed'), price >= 0, quantity > 0
- UNIQUE: (store_id, username), (store_id, table_number)

---

## 시드 데이터 요약
- 매장 1개 (맛있는 한식당)
- 관리자 3명 (manager 1, staff 2)
- 테이블 6개 (available 3, occupied 3)
- 카테고리 5개 (추천, 한식, 분식, 음료, 사이드)
- 메뉴 15개 (Unsplash 이미지 URL 포함)
- 활성 세션 3개
- 주문 3개 (pending, preparing, completed 각 1)
- 주문 항목 6개

Frontend mock 데이터와 ID/이름/가격 일치 확인 완료.

---

## Story 매핑
Database Unit은 전체 User Story의 데이터 기반 인프라로, 모든 Story(US-C01~C05, US-A01~A08)를 지원합니다.
