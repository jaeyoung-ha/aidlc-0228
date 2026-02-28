# 테이블오더 서비스 - Unit of Work Dependencies

## Dependency Matrix

| Unit | 의존 대상 | 의존 유형 | 설명 |
|---|---|---|---|
| Database Schema | (없음) | - | 독립적, 가장 먼저 구현 |
| Backend API | Database Schema | 빌드 타임 | DB 스키마가 존재해야 API 동작 |
| Backend API | S3 (외부) | 런타임 | 이미지 업로드 시 S3 필요 |
| Frontend | Backend API | 런타임 | API 엔드포인트 호출 |

## 구현 순서 (Critical Path)

```
Frontend (Unit 3) - mock 데이터 기반 UI 구현
        |
        v
Database Schema (Unit 1)
        |
        v
Backend API (Unit 2)
        |
        v
Frontend API 연동 - mock → 실제 API 전환
```

## 순서 근거

1. **Frontend 먼저**: UI/UX를 먼저 구현하여 사용자 경험을 빠르게 확인. mock 데이터로 독립적 개발 가능.
2. **Database Schema 다음**: Backend 구현 전 데이터 구조 확정.
3. **Backend API 다음**: 확정된 스키마 기반으로 API 구현.
4. **Frontend API 연동 마지막**: mock 데이터를 실제 API 호출로 전환.

## 병렬화 가능성

- Database + Backend 초기 설정은 동시 진행 가능 (같은 Unit으로 묶음)
- Frontend의 UI 컴포넌트(순수 UI)는 Backend 완성 전에 시작 가능하나, API 연동은 Backend 완성 후
- 실질적으로 순차 진행이 효율적 (모놀리식 구조)
