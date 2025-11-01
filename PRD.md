# Product Requirements Document (PRD)
## Android News Scraper Application

---

## 1. 프로젝트 개요

### 1.1 제품명
**NewSurfer Mobile** - 안드로이드 뉴스 수집 및 큐레이션 앱

### 1.2 목적
Python/PyQt6 기반 데스크톱 뉴스 스크래퍼를 안드로이드 모바일 앱으로 변환하여 언제 어디서나 최신 뉴스를 수집하고 관리할 수 있는 모바일 환경 제공

### 1.3 대상 사용자
- 뉴스 리서처 및 기자
- 정보 수집이 필요한 비즈니스 전문가
- 특정 키워드 모니터링이 필요한 마케터
- 일반 뉴스 소비자

---

## 2. 기술 스택 분석 및 선정

### 2.1 기술 스택 비교

| 기술 | 장점 | 단점 | 적용 결정 |
|------|------|------|-----------|
| **React Native** | - 크로스 플랫폼 (iOS/Android)<br>- 빠른 개발 속도<br>- 풍부한 라이브러리<br>- Hot Reload<br>- JavaScript/TypeScript 생태계 | - 복잡한 네이티브 기능 제한<br>- 앱 크기 증가 | ✅ **채택** |
| **TypeScript** | - 타입 안정성<br>- 코드 품질 향상<br>- IDE 지원 우수<br>- 유지보수 용이 | - 학습 곡선<br>- 컴파일 과정 필요 | ✅ **채택** |
| **Node.js** | - 백엔드 API 서버 구축<br>- 스크래핑 로직 서버 이전 가능<br>- JavaScript 풀스택 | - 서버 유지보수 필요<br>- 비용 발생 | ⚠️ **선택적 채택** (향후 확장) |
| **Native Android (Kotlin)** | - 최고 성능<br>- 네이티브 API 완전 지원 | - 개발 시간 증가<br>- iOS 별도 개발 필요 | ❌ **미채택** |

### 2.2 최종 기술 스택

**Frontend (Mobile App)**
- **React Native** 0.73+
- **TypeScript** 5.0+
- **React Navigation** - 화면 라우팅
- **Redux Toolkit** + **RTK Query** - 상태 관리 및 API 캐싱
- **React Native Paper** - Material Design UI
- **AsyncStorage** - 로컬 데이터 저장
- **Axios** - HTTP 클라이언트

**Backend (Optional - 향후 확장)**
- **Node.js** + **Express** - API 서버
- **TypeScript** - 타입 안전성
- **Cheerio** - 웹 스크래핑 (서버 사이드)

---

## 3. 핵심 기능 요구사항

### 3.1 뉴스 수집 기능

#### 3.1.1 다중 소스 지원
- ✅ **네이버 뉴스 API**
  - Client ID/Secret 설정
  - 키워드 기반 검색
  - 최신순/정확도순 정렬
  - 40개까지 수집

- ✅ **Google News RSS**
  - 키워드 기반 RSS 파싱
  - 다국어 지원 (한국어 우선)

- ✅ **Daum 뉴스**
  - HTML 파싱 기반 수집
  - 모바일 최적화 URL

#### 3.1.2 검색 옵션
- 키워드 입력 (최대 10개)
- 검색 기간 설정 (1일~30일)
- 소스별 on/off 설정
- 기사 수 제한

### 3.2 UI/UX 기능

#### 3.2.1 뉴스 표시 모드
- **카드형 뷰**
  - 이미지 썸네일
  - 제목, 출처, 시간
  - 선택 체크박스

- **목록형 뷰**
  - 컴팩트한 리스트
  - 빠른 스크롤
  - 제목 중심 표시

#### 3.2.2 네비게이션
- **홈 화면**: 뉴스 검색 및 표시
- **설정 화면**: API 키, 표시 옵션
- **저장된 뉴스**: 북마크 관리
- **내보내기**: 이메일/공유 옵션

#### 3.2.3 인터랙션
- Pull-to-Refresh (새로고침)
- Infinite Scroll (무한 스크롤)
- 스와이프 제스처 (북마크/삭제)
- Dark Mode 지원

### 3.3 데이터 관리

#### 3.3.1 로컬 저장
- AsyncStorage 활용
- 설정 정보 저장
- 북마크 뉴스 저장
- 검색 히스토리

#### 3.3.2 내보내기
- ✅ **이메일 전송**
  - 선택한 뉴스 HTML 형식
  - SMTP 설정 지원

- ✅ **공유 기능**
  - 네이티브 공유 시트
  - 텍스트/링크 공유

- ⚠️ **엑셀 내보내기** (향후)
  - CSV 형식 지원

### 3.4 설정 기능

#### 3.4.1 API 설정
- 네이버 API Client ID/Secret
- Google RSS 피드 URL (선택)

#### 3.4.2 표시 설정
- 카드 스타일 선택
- 기본 뷰 모드 (카드/목록)
- 다크 모드 전환
- 폰트 크기 조정

#### 3.4.3 알림 설정 (향후)
- 키워드 알림
- 정기 업데이트 알림

---

## 4. 비기능 요구사항

### 4.1 성능
- 앱 시작 시간: 2초 이내
- 뉴스 로딩: 5초 이내 (네트워크 정상)
- 스크롤 성능: 60 FPS 유지
- 메모리 사용: 150MB 이하

### 4.2 호환성
- **Android**: 6.0 (API 23) 이상
- **화면 크기**: Phone, Tablet 대응
- **네트워크**: WiFi, 4G/5G

### 4.3 보안
- API 키 암호화 저장
- HTTPS 통신
- 개인정보 보호 (이메일 비밀번호 암호화)

### 4.4 사용성
- 직관적인 UI/UX
- 한국어 우선 (다국어 준비)
- 오프라인 모드 지원 (저장된 뉴스)

---

## 5. 화면 설계

### 5.1 주요 화면

```
┌─────────────────────────┐
│  Home Screen            │
│  ├─ Search Bar          │
│  ├─ Keyword Chips       │
│  ├─ View Toggle         │
│  │  (Card/List)         │
│  └─ News List           │
│     ├─ News Card        │
│     └─ ...              │
└─────────────────────────┘

┌─────────────────────────┐
│  Settings Screen        │
│  ├─ API Settings        │
│  │  ├─ Naver API        │
│  │  └─ Google RSS       │
│  ├─ Display Settings    │
│  │  ├─ Theme            │
│  │  ├─ View Mode        │
│  │  └─ Font Size        │
│  └─ Email Settings      │
└─────────────────────────┘

┌─────────────────────────┐
│  Bookmarks Screen       │
│  └─ Saved News List     │
└─────────────────────────┘

┌─────────────────────────┐
│  Export Screen          │
│  ├─ Select News         │
│  ├─ Email Export        │
│  └─ Share               │
└─────────────────────────┘
```

---

## 6. 개발 단계

### Phase 1: MVP (Minimum Viable Product) - Week 1-2
- [x] React Native 프로젝트 초기화
- [x] 기본 UI 구조 (Navigation)
- [x] 네이버 API 연동
- [x] Google RSS 파싱
- [x] 카드형/목록형 뷰
- [x] 설정 화면
- [x] 로컬 저장소

### Phase 2: 핵심 기능 - Week 3-4
- [ ] Daum 뉴스 크롤링
- [ ] 북마크 기능
- [ ] 이메일 전송
- [ ] 공유 기능
- [ ] Pull-to-Refresh
- [ ] Dark Mode

### Phase 3: 고도화 - Week 5-6
- [ ] 검색 히스토리
- [ ] 필터링/정렬
- [ ] 알림 기능
- [ ] 성능 최적화
- [ ] 오프라인 모드

### Phase 4: 배포 - Week 7-8
- [ ] 테스트 (Unit, Integration)
- [ ] 버그 수정
- [ ] Play Store 준비
- [ ] 릴리즈 빌드

---

## 7. 성공 지표 (KPI)

### 7.1 사용자 지표
- DAU (Daily Active Users): 100명 (첫 달)
- 평균 세션 시간: 5분 이상
- 재방문율: 70% 이상

### 7.2 기능 지표
- 뉴스 수집 성공률: 95% 이상
- 앱 크래시율: 1% 미만
- API 응답 시간: 평균 3초 이내

### 7.3 비즈니스 지표
- Google Play 평점: 4.0 이상
- 리뷰 긍정 비율: 80% 이상

---

## 8. 리스크 및 대응

| 리스크 | 영향도 | 대응 방안 |
|--------|--------|-----------|
| 네이버 API 장애 | 높음 | Google RSS, Daum 대체 소스 활용 |
| 웹 스크래핑 차단 | 중간 | User-Agent 변경, 요청 간격 조정 |
| React Native 성능 이슈 | 중간 | 가상화 리스트, 이미지 최적화 |
| API 키 노출 | 높음 | 암호화 저장, 환경 변수 관리 |

---

## 9. 향후 확장 계획

### 9.1 기능 확장
- AI 기반 뉴스 요약
- YouTube 동영상 자동 생성 (원본 기능)
- RSS 피드 자동 모니터링
- 소셜 미디어 연동

### 9.2 플랫폼 확장
- iOS 앱 출시
- 웹 버전 (React)
- Chrome Extension

### 9.3 비즈니스 모델
- 프리미엄 구독 (무제한 검색)
- API 호출 제한 해제
- 광고 제거

---

## 10. 부록

### 10.1 참고 라이브러리
- `@react-navigation/native` - 네비게이션
- `react-native-paper` - UI 컴포넌트
- `@reduxjs/toolkit` - 상태 관리
- `axios` - HTTP 클라이언트
- `react-native-cheerio` - HTML 파싱
- `@react-native-async-storage/async-storage` - 로컬 저장소
- `react-native-share` - 공유 기능
- `react-native-mailer` - 이메일 전송

### 10.2 디자인 가이드
- Material Design 3 준수
- 한국 사용자 맞춤 UI/UX
- 접근성(Accessibility) 고려

---

**문서 버전**: 1.0
**작성일**: 2025-11-01
**최종 수정일**: 2025-11-01
**작성자**: Claude AI Assistant
