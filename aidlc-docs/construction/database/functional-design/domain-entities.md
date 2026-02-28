# Database Functional Design - Domain Entities

## Entity Relationship Diagram

```
Store 1──* Admin
Store 1──* Table
Store 1──* Category
Store 1──* Menu
Table 1──* TableSession
TableSession 1──* Order
Order 1──* OrderItem
OrderItem *──1 Menu
Category 1──* Menu
```

---

## Entity Definitions

### Store (매장)
| Column | Type | Constraints | Description |
|---|---|---|---|
| id | VARCHAR(50) | PK | 매장 고유 식별자 |
| name | VARCHAR(100) | NOT NULL | 매장명 |
| address | VARCHAR(255) | | 매장 주소 |
| phone | VARCHAR(20) | | 연락처 |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 생성일시 |
| updated_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 수정일시 |

### Admin (관리자)
| Column | Type | Constraints | Description |
|---|---|---|---|
| id | VARCHAR(50) | PK | 관리자 고유 ID |
| store_id | VARCHAR(50) | FK → Store, NOT NULL | 소속 매장 |
| username | VARCHAR(50) | NOT NULL | 사용자명 |
| password_hash | VARCHAR(255) | NOT NULL | bcrypt 해시 비밀번호 |
| role | VARCHAR(20) | NOT NULL, CHECK(manager/staff) | 역할 |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 생성일시 |
| updated_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 수정일시 |

- UNIQUE(store_id, username)

### Table (테이블)
| Column | Type | Constraints | Description |
|---|---|---|---|
| id | VARCHAR(50) | PK | 테이블 고유 ID |
| store_id | VARCHAR(50) | FK → Store, NOT NULL | 소속 매장 |
| table_number | INTEGER | NOT NULL | 테이블 번호 |
| table_password | VARCHAR(255) | NOT NULL | 테이블 비밀번호 (해시) |
| status | VARCHAR(20) | NOT NULL, DEFAULT 'available' | available / occupied |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 생성일시 |
| updated_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 수정일시 |

- UNIQUE(store_id, table_number)

### TableSession (테이블 세션)
| Column | Type | Constraints | Description |
|---|---|---|---|
| id | VARCHAR(50) | PK | 세션 고유 ID |
| table_id | VARCHAR(50) | FK → Table, NOT NULL | 테이블 |
| store_id | VARCHAR(50) | FK → Store, NOT NULL | 매장 |
| started_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 세션 시작 |
| ended_at | TIMESTAMP | | 세션 종료 (이용 완료 시) |
| status | VARCHAR(20) | NOT NULL, DEFAULT 'active' | active / completed |

### Category (카테고리)
| Column | Type | Constraints | Description |
|---|---|---|---|
| id | VARCHAR(50) | PK | 카테고리 고유 ID |
| store_id | VARCHAR(50) | FK → Store, NOT NULL | 소속 매장 |
| name | VARCHAR(100) | NOT NULL | 카테고리명 |
| display_order | INTEGER | NOT NULL, DEFAULT 0 | 노출 순서 |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 생성일시 |

### Menu (메뉴)
| Column | Type | Constraints | Description |
|---|---|---|---|
| id | VARCHAR(50) | PK | 메뉴 고유 ID |
| store_id | VARCHAR(50) | FK → Store, NOT NULL | 소속 매장 |
| category_id | VARCHAR(50) | FK → Category, NOT NULL | 카테고리 |
| name | VARCHAR(100) | NOT NULL | 메뉴명 |
| price | INTEGER | NOT NULL, CHECK(>= 0) | 가격 (원) |
| description | VARCHAR(500) | | 설명 |
| image_url | VARCHAR(500) | | 이미지 URL (S3) |
| display_order | INTEGER | NOT NULL, DEFAULT 0 | 노출 순서 |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 생성일시 |
| updated_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 수정일시 |

### Order (주문)
| Column | Type | Constraints | Description |
|---|---|---|---|
| id | VARCHAR(50) | PK | 주문 고유 ID |
| store_id | VARCHAR(50) | FK → Store, NOT NULL | 매장 |
| table_id | VARCHAR(50) | FK → Table, NOT NULL | 테이블 |
| session_id | VARCHAR(50) | FK → TableSession, NOT NULL | 세션 |
| status | VARCHAR(20) | NOT NULL, DEFAULT 'pending' | pending / preparing / completed |
| total_amount | INTEGER | NOT NULL | 총 금액 |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 주문일시 |
| updated_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 수정일시 |

### OrderItem (주문 항목)
| Column | Type | Constraints | Description |
|---|---|---|---|
| id | VARCHAR(50) | PK | 항목 고유 ID |
| order_id | VARCHAR(50) | FK → Order, NOT NULL | 주문 |
| menu_id | VARCHAR(50) | FK → Menu | 메뉴 (삭제 시 NULL 가능) |
| menu_name | VARCHAR(100) | NOT NULL | 주문 시점 메뉴명 (스냅샷) |
| quantity | INTEGER | NOT NULL, CHECK(> 0) | 수량 |
| unit_price | INTEGER | NOT NULL, CHECK(>= 0) | 주문 시점 단가 (스냅샷) |

---

## Indexes

| Table | Index | Columns | Purpose |
|---|---|---|---|
| Admin | idx_admin_store | store_id | 매장별 관리자 조회 |
| Table | idx_table_store | store_id | 매장별 테이블 조회 |
| TableSession | idx_session_table | table_id, status | 테이블별 활성 세션 조회 |
| Category | idx_category_store | store_id, display_order | 매장별 카테고리 정렬 조회 |
| Menu | idx_menu_store_cat | store_id, category_id, display_order | 매장/카테고리별 메뉴 정렬 |
| Order | idx_order_store | store_id, created_at | 매장별 주문 시간순 조회 |
| Order | idx_order_table_session | table_id, session_id | 테이블/세션별 주문 조회 |
| Order | idx_order_status | store_id, status | 상태별 주문 필터링 |
| OrderItem | idx_orderitem_order | order_id | 주문별 항목 조회 |
