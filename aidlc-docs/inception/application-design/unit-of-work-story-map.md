# 테이블오더 서비스 - Unit-Story Mapping

## Unit 1: Database Schema

| Story ID | Story 제목 | 관련도 |
|---|---|---|
| (전체) | 모든 스토리의 데이터 기반 | 기반 인프라 |

**설명**: 모든 User Story가 데이터베이스에 의존하므로, 전체 스키마를 한 번에 생성합니다.

---

## Unit 2: Backend API

| Story ID | Story 제목 | 관련 모듈 |
|---|---|---|
| US-C01 | 테이블 태블릿 자동 로그인 | Auth, Table |
| US-C02 | 메뉴 조회 및 탐색 | Menu |
| US-C03 | 장바구니 관리 | (클라이언트 전용 - API 불필요) |
| US-C04 | 주문 생성 | Order, Session |
| US-C05 | 주문 내역 조회 | Order |
| US-A01 | 매장 관리자 인증 | Auth |
| US-A02 | 역할 기반 관리자 계정 관리 | Admin, Auth |
| US-A03 | 실시간 주문 모니터링 | Order, SSE |
| US-A04 | 테이블 태블릿 초기 설정 | Table |
| US-A05 | 주문 삭제 (직권 수정) | Order |
| US-A06 | 테이블 세션 관리 (이용 완료) | Session, History |
| US-A07 | 과거 주문 내역 조회 | History |
| US-A08 | 메뉴 관리 | Menu, Image |

---

## Unit 3: Frontend

| Story ID | Story 제목 | 관련 페이지 |
|---|---|---|
| US-C01 | 테이블 태블릿 자동 로그인 | TableSetupPage |
| US-C02 | 메뉴 조회 및 탐색 | MenuPage |
| US-C03 | 장바구니 관리 | CartPage |
| US-C04 | 주문 생성 | OrderConfirmPage |
| US-C05 | 주문 내역 조회 | OrderHistoryPage (customer) |
| US-A01 | 매장 관리자 인증 | LoginPage |
| US-A02 | 역할 기반 관리자 계정 관리 | AdminManagePage |
| US-A03 | 실시간 주문 모니터링 | DashboardPage |
| US-A04 | 테이블 태블릿 초기 설정 | TableManagePage |
| US-A05 | 주문 삭제 (직권 수정) | DashboardPage |
| US-A06 | 테이블 세션 관리 (이용 완료) | TableManagePage |
| US-A07 | 과거 주문 내역 조회 | OrderHistoryPage (admin) |
| US-A08 | 메뉴 관리 | MenuManagePage |

---

## 커버리지 확인

- 전체 13개 User Story 중 13개 매핑 완료 (100%)
- US-C03 (장바구니)은 클라이언트 전용 기능으로 Backend API 불필요, Frontend에서 localStorage로 처리
