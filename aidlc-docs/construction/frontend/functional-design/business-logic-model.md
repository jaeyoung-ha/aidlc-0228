# Frontend Functional Design - Business Logic Model

## 고객 주문 플로우

```
[태블릿 브라우저 열기]
        |
        v
[localStorage에 로그인 정보 있음?]
    Yes --> [자동 로그인 API 호출] --> [성공?]
                                        Yes --> [메뉴 화면]
                                        No  --> [초기 설정 화면]
    No  --> [초기 설정 화면]
        |
        v
[초기 설정: storeId, tableNumber, password 입력]
        |
        v
[로그인 API 호출] --> [성공: localStorage 저장] --> [메뉴 화면]
                  --> [실패: 에러 메시지]
```

### 메뉴 탐색 → 주문 플로우

```
[메뉴 화면 (기본)]
    |
    +--> [카테고리 선택] --> [해당 카테고리 메뉴 표시]
    |
    +--> [메뉴 카드 "담기" 클릭] --> [CartContext.addItem()]
    |                                    |
    |                                    v
    |                              [장바구니 플로팅 버튼 업데이트]
    |
    +--> [장바구니 버튼 클릭] --> [CartPage]
                                    |
                                    +--> [수량 조절] --> [CartContext.updateQuantity()]
                                    +--> [항목 삭제] --> [CartContext.removeItem()]
                                    +--> [주문하기] --> [OrderConfirmPage]
                                                            |
                                                            v
                                                    [주문 확정 클릭]
                                                            |
                                                            v
                                                    [POST /api/orders]
                                                        |         |
                                                    [성공]     [실패]
                                                        |         |
                                                        v         v
                                                [OrderSuccess] [에러 표시]
                                                [5초 대기]    [장바구니 유지]
                                                        |
                                                        v
                                                [메뉴 화면 리다이렉트]
```

---

## 관리자 주문 모니터링 플로우

```
[관리자 로그인]
        |
        v
[DashboardPage]
    |
    +--> [SSE 연결: /api/orders/stream]
    |        |
    |        +--> [new_order 이벤트] --> [테이블 카드 업데이트 + 하이라이트]
    |        +--> [order_updated 이벤트] --> [주문 상태 업데이트]
    |        +--> [order_deleted 이벤트] --> [주문 제거 + 총액 재계산]
    |
    +--> [테이블 카드 클릭] --> [OrderDetailModal 열기]
    |                              |
    |                              +--> [상태 변경: 대기중 -> 준비중 -> 완료]
    |                              +--> [주문 삭제: 확인 팝업 -> DELETE API]
    |
    +--> [테이블 필터] --> [선택된 테이블만 표시]
```

---

## 테이블 세션 관리 플로우

```
[TableManagePage]
    |
    +--> [테이블 목록 표시]
    |
    +--> [이용 완료 클릭] --> [ConfirmDialog]
    |                            |
    |                        [확인] --> [POST /api/tables/:id/complete]
    |                            |         |
    |                        [성공]     [실패]
    |                            |         |
    |                            v         v
    |                    [테이블 리셋]  [에러 표시]
    |
    +--> [과거 내역 클릭] --> [OrderHistoryModal]
                                |
                                +--> [날짜 필터 적용]
                                +--> [닫기 -> 대시보드 복귀]
```

---

## Mock 데이터 전략

Frontend를 먼저 구현하므로, API 호출 대신 mock 데이터를 사용합니다.

### Mock 데이터 구조
- `client/src/mocks/stores.js` - 매장 정보
- `client/src/mocks/tables.js` - 테이블 정보
- `client/src/mocks/categories.js` - 카테고리 목록
- `client/src/mocks/menus.js` - 메뉴 목록
- `client/src/mocks/orders.js` - 주문 목록
- `client/src/mocks/admins.js` - 관리자 목록

### API 클라이언트 추상화
- `client/src/api/client.js`에서 mock/real API 전환 가능하도록 설계
- 환경 변수(`REACT_APP_USE_MOCK=true`)로 mock 모드 제어
- 각 API 모듈에서 mock 함수와 실제 API 함수를 동일 인터페이스로 제공
