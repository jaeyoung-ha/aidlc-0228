# 테이블오더 서비스 - Component Dependencies

---

## Dependency Matrix

| Component | 의존 대상 | 통신 방식 | 설명 |
|---|---|---|---|
| Customer Frontend | API Server | REST API (HTTP) | 메뉴 조회, 주문 생성/조회 |
| Customer Frontend | localStorage | 로컬 저장 | 장바구니, 로그인 정보 |
| Admin Frontend | API Server | REST API (HTTP) | 모든 관리 기능 |
| Admin Frontend | API Server | SSE (HTTP) | 실시간 주문 알림 |
| API Server | PostgreSQL | TCP (pg driver) | 데이터 CRUD |
| API Server | S3 Storage | HTTPS (AWS SDK) | 이미지 업로드 |

---

## Data Flow

### 고객 주문 플로우
```
Customer UI --> [REST] API Server --> PostgreSQL
                    |
                    +--> SSEService --> Admin UI (실시간 알림)
```

### 관리자 주문 모니터링 플로우
```
Admin UI <--[SSE]-- API Server <-- PostgreSQL
Admin UI --[REST]--> API Server --> PostgreSQL
```

### 메뉴 이미지 업로드 플로우
```
Admin UI --[multipart]--> API Server --[AWS SDK]--> S3
                                          |
Customer UI <--[img src URL]-------------+
```

### 테이블 세션 플로우
```
Customer UI --[첫 주문]--> API Server --> SessionService --> PostgreSQL (세션 생성)
Admin UI --[이용 완료]--> API Server --> SessionService --> PostgreSQL (세션 종료)
                                            |
                                            +--> HistoryService --> PostgreSQL (이력 이동)
```

---

## 서비스 간 내부 의존성

```
AuthService (독립)
    |
    v
OrderService --> SessionService (세션 확인/생성)
    |         --> SSEService (이벤트 발행)
    |
MenuService --> ImageService (이미지 업로드)
    |
TableService (독립)
    |
SessionService --> HistoryService (이력 이동)
    |
AdminService (독립)
```

---

## 통신 패턴

| 패턴 | 사용처 | 설명 |
|---|---|---|
| Request-Response | 모든 REST API | 동기 HTTP 요청/응답 |
| Server-Sent Events | 관리자 주문 모니터링 | 서버→클라이언트 단방향 실시간 스트림 |
| Polling | 고객 주문 상태 | 10초 간격 주기적 조회 |
| Local Storage | 고객 장바구니/로그인 | 클라이언트 측 영구 저장 |
