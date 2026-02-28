# 테이블오더 서비스 - 요구사항 명확화 질문

아래 질문들에 대해 [Answer]: 태그 뒤에 선택지 문자를 입력해 주세요.

---

## Question 1
프로젝트의 기술 스택(Tech Stack)은 어떻게 구성하시겠습니까?

A) React (Frontend) + Node.js/Express (Backend) + PostgreSQL (DB)
B) React (Frontend) + Node.js/Express (Backend) + MySQL (DB)
C) Next.js (Full-stack) + PostgreSQL (DB)
D) Vue.js (Frontend) + Node.js/Express (Backend) + PostgreSQL (DB)
X) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 2
프로젝트의 배포 환경은 어떻게 계획하고 계십니까?

A) 로컬 개발 환경만 (Docker Compose 등)
B) 클라우드 배포 (AWS, GCP, Azure 등)
C) 자체 서버 (On-premises)
D) 배포 환경은 나중에 결정, 우선 로컬 개발에 집중
X) Other (please describe after [Answer]: tag below)

[Answer]: B

---

## Question 3
매장(Store) 관리 구조는 어떻게 되나요? 이 시스템은 단일 매장용인가요, 다중 매장(Multi-tenant)을 지원해야 하나요?

A) 단일 매장 전용 시스템 (하나의 매장만 운영)
B) 다중 매장 지원 (여러 매장이 각각 독립적으로 운영, 매장별 데이터 분리)
C) 다중 매장 + 중앙 관리 (본사에서 여러 매장을 통합 관리)
X) Other (please describe after [Answer]: tag below)

[Answer]: C

---

## Question 4
메뉴 이미지 관리는 어떻게 처리하시겠습니까? 요구사항에 "이미지 URL"이 언급되어 있는데, 이미지 저장 방식을 확인합니다.

A) 외부 이미지 URL만 사용 (이미지 호스팅은 별도 서비스 이용)
B) 서버에 직접 이미지 업로드 및 저장 (로컬 파일 시스템)
C) 클라우드 스토리지에 업로드 (S3, GCS 등)
D) MVP에서는 외부 URL만 사용, 추후 업로드 기능 추가
X) Other (please describe after [Answer]: tag below)

[Answer]: C

---

## Question 5
테이블 태블릿의 자동 로그인에서 "테이블 비밀번호"는 어떤 용도인가요?

A) 관리자가 태블릿 초기 설정 시 사용하는 인증 수단 (태블릿-서버 간 인증)
B) 고객이 테이블에 앉을 때 입력하는 비밀번호 (고객 인증)
C) 태블릿 기기 자체의 잠금 비밀번호 (기기 보안)
X) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 6
동시 접속 사용자 규모는 어느 정도를 예상하시나요? (성능 요구사항 결정에 필요)

A) 소규모 (1개 매장, 테이블 10개 이하)
B) 중규모 (1~5개 매장, 테이블 총 50개 이하)
C) 대규모 (5개 이상 매장, 테이블 총 100개 이상)
D) MVP에서는 소규모로 시작, 추후 확장
X) Other (please describe after [Answer]: tag below)

[Answer]: D

---

## Question 7
관리자 계정 관리는 어떻게 하시겠습니까?

A) 매장당 1개의 관리자 계정 (고정)
B) 매장당 여러 관리자 계정 (역할 구분 없음)
C) 매장당 여러 관리자 계정 (역할별 권한 구분: 점장, 직원 등)
D) MVP에서는 매장당 1개 관리자 계정, 추후 확장
X) Other (please describe after [Answer]: tag below)

[Answer]: C

---

## Question 8
주문 상태 실시간 업데이트(SSE)의 범위는 어디까지인가요?

A) 관리자 화면에서만 실시간 업데이트 (고객 화면은 수동 새로고침)
B) 관리자 화면 + 고객 화면 모두 실시간 업데이트
C) 관리자 화면은 실시간, 고객 화면은 주기적 폴링 (예: 10초마다)
X) Other (please describe after [Answer]: tag below)

[Answer]: C

---

## Question 9
테이블 세션의 라이프사이클에서, 세션 시작은 "첫 주문 시"로 명시되어 있습니다. 세션이 없는 상태에서 고객이 메뉴를 보고 장바구니에 담는 것은 가능한가요?

A) 가능 - 세션 없이도 메뉴 조회/장바구니 사용 가능, 주문 확정 시 세션 자동 생성
B) 불가능 - 관리자가 먼저 테이블 세션을 시작해야 고객이 이용 가능
C) 메뉴 조회만 가능, 장바구니/주문은 세션 시작 후에만 가능
X) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 10
API 설계 스타일은 어떤 것을 선호하시나요?

A) REST API
B) GraphQL
C) REST API + GraphQL 혼합
X) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 11: Security Extensions
이 프로젝트에 보안 extension 규칙을 적용해야 하나요?

A) Yes — 모든 SECURITY 규칙을 blocking constraint로 적용 (프로덕션 수준 애플리케이션에 권장)
B) No — 모든 SECURITY 규칙 건너뛰기 (PoC, 프로토타입, 실험적 프로젝트에 적합)
X) Other (please describe after [Answer]: tag below)

[Answer]: B

---
