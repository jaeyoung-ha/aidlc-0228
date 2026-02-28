# 테이블오더 서비스 - Component Design

## 시스템 아키텍처 개요

```
+------------------+     +------------------+     +------------------+
|   Customer UI    |     |    Admin UI      |     |   S3 Storage     |
|   (React SPA)    |     |   (React SPA)    |     |  (Menu Images)   |
+--------+---------+     +--------+---------+     +--------+---------+
         |                        |                         |
         |   REST API + Polling   |   REST API + SSE        |
         +----------+-------------+-------------------------+
                    |
         +----------v-----------+
         |   API Server         |
         |  (Node.js/Express)   |
         +----------+-----------+
                    |
         +----------v-----------+
         |   PostgreSQL DB      |
         +----------------------+
```

---

## Component 1: Customer Frontend (customer-web)

**목적**: 고객이 테이블에서 메뉴를 탐색하고 주문하는 웹 애플리케이션

**기술**: React, React Router, localStorage

**책임**:
- 테이블 태블릿 자동 로그인 및 초기 설정 화면
- 카테고리별 메뉴 조회 및 탐색
- 장바구니 관리 (localStorage 기반)
- 주문 생성 및 확인
- 주문 내역 조회 (폴링 기반 상태 업데이트)

**인터페이스**:
- REST API 호출 (Backend API Server)
- localStorage (장바구니, 로그인 정보 저장)

---

## Component 2: Admin Frontend (admin-web)

**목적**: 매장 관리자가 주문을 모니터링하고 매장을 운영하는 웹 애플리케이션

**기술**: React, React Router, EventSource (SSE)

**책임**:
- 관리자 로그인 (매장ID + 사용자명 + 비밀번호)
- 실시간 주문 모니터링 대시보드 (SSE)
- 주문 상태 변경 (대기중/준비중/완료)
- 테이블 관리 (초기 설정, 주문 삭제, 이용 완료, 과거 내역)
- 메뉴 관리 (CRUD, 이미지 업로드)
- 역할 기반 관리자 계정 관리 (점장 전용)

**인터페이스**:
- REST API 호출 (Backend API Server)
- SSE 연결 (실시간 주문 알림)

---

## Component 3: Backend API Server (api-server)

**목적**: 비즈니스 로직 처리, 데이터 관리, 인증/인가

**기술**: Node.js, Express, JWT, bcrypt

**책임**:
- 인증/인가 (JWT 발급, 검증, 역할 기반 접근 제어)
- 매장 관리 API
- 테이블 관리 API (등록, 세션 관리)
- 메뉴 관리 API (CRUD)
- 주문 관리 API (생성, 조회, 상태 변경, 삭제)
- 세션 관리 (테이블 세션 라이프사이클)
- SSE 엔드포인트 (실시간 주문 알림)
- 이미지 업로드 (S3 연동)

**인터페이스**:
- REST API 엔드포인트 제공
- SSE 스트림 제공
- PostgreSQL 데이터베이스 연결
- S3 클라우드 스토리지 연결

---

## Component 4: Database (database)

**목적**: 모든 비즈니스 데이터의 영구 저장

**기술**: PostgreSQL

**책임**:
- 매장(Store) 데이터 저장
- 테이블(Table) 데이터 저장
- 메뉴(Menu) 및 카테고리(Category) 데이터 저장
- 주문(Order) 및 주문 항목(OrderItem) 데이터 저장
- 테이블 세션(TableSession) 데이터 저장
- 주문 이력(OrderHistory) 데이터 저장
- 관리자(Admin) 계정 데이터 저장

---

## Component 5: Cloud Storage (cloud-storage)

**목적**: 메뉴 이미지 파일 저장

**기술**: S3 (또는 호환 스토리지)

**책임**:
- 메뉴 이미지 업로드 및 저장
- 이미지 URL 제공 (공개 읽기)
