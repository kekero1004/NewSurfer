# NewSurfer Mobile

안드로이드용 뉴스 스크래핑 및 큐레이션 애플리케이션

## 📱 프로젝트 개요

NewSurfer Mobile은 Python/PyQt6 기반 데스크톱 뉴스 스크래퍼를 React Native와 TypeScript를 활용하여 안드로이드 모바일 앱으로 변환한 프로젝트입니다.

## ✨ 주요 기능

### 🔍 뉴스 수집
- **다중 소스 지원**: 네이버 뉴스 API, Google News RSS, Daum 뉴스
- **키워드 기반 검색**: 최대 10개 키워드 동시 검색
- **실시간 업데이트**: Pull-to-Refresh 지원

### 📊 뉴스 표시
- **카드형 뷰**: 시각적으로 보기 좋은 카드 레이아웃
- **목록형 뷰**: 빠른 스크롤에 최적화된 리스트 뷰
- **북마크 기능**: 관심 기사 저장 및 관리

### 📤 내보내기 & 공유
- **텍스트 공유**: 선택한 기사를 텍스트 형식으로 공유
- **HTML 내보내기**: 보기 좋은 HTML 리포트 생성
- **소셜 공유**: 네이티브 공유 기능 지원

### ⚙️ 설정
- **API 키 관리**: 네이버 API 키 설정
- **화면 설정**: 테마, 뷰 모드, 폰트 크기 조정
- **뉴스 설정**: 검색 기간, 기사 수 설정

## 🛠 기술 스택

### Frontend
- **React Native** 0.73+ - 크로스 플랫폼 모바일 프레임워크
- **TypeScript** 5.0+ - 타입 안전성
- **React Navigation** - 화면 라우팅
- **Redux Toolkit** - 상태 관리
- **React Native Paper** - Material Design UI

### 개발 도구
- **Metro** - React Native 번들러
- **Babel** - JavaScript 트랜스파일러
- **ESLint** - 코드 린팅

## 📦 설치 및 실행

### 사전 요구사항

- Node.js 18+
- npm 9+
- Android Studio (Android SDK 포함)
- Java Development Kit (JDK) 17+

### 1. 의존성 설치

```bash
npm install
# 또는
yarn install
```

### 2. Android 개발 환경 설정

```bash
# Android SDK 경로 설정 (필요시)
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

### 3. Metro 서버 시작

```bash
npm start
# 또는
yarn start
```

### 4. Android 앱 실행

```bash
# 새 터미널에서
npm run android
# 또는
yarn android
```

## 🔑 API 키 설정

### 네이버 뉴스 API

1. [네이버 개발자 센터](https://developers.naver.com) 접속
2. **애플리케이션 등록** → **검색 API** 선택
3. Client ID와 Client Secret 발급
4. 앱 내 **설정** 화면에서 API 키 입력

## 📂 프로젝트 구조

```
NewSurfer/
├── src/
│   ├── components/       # UI 컴포넌트
│   │   ├── NewsCard.tsx
│   │   ├── NewsListItem.tsx
│   │   └── SearchBar.tsx
│   ├── navigation/       # 네비게이션 설정
│   │   └── RootNavigator.tsx
│   ├── screens/          # 화면 컴포넌트
│   │   ├── HomeScreen.tsx
│   │   ├── BookmarksScreen.tsx
│   │   ├── ExportScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── services/         # API 및 비즈니스 로직
│   │   ├── api.ts
│   │   └── newsScraper.ts
│   ├── store/            # Redux 상태 관리
│   │   ├── index.ts
│   │   └── newsSlice.ts
│   ├── types/            # TypeScript 타입 정의
│   │   ├── config.ts
│   │   ├── navigation.ts
│   │   └── news.ts
│   ├── utils/            # 유틸리티 함수
│   │   └── storage.ts
│   └── theme.ts          # 앱 테마 설정
├── android/              # Android 네이티브 코드
├── App.tsx               # 메인 앱 진입점
├── index.js              # React Native 엔트리
├── package.json          # 의존성 관리
├── tsconfig.json         # TypeScript 설정
├── babel.config.js       # Babel 설정
└── PRD.md                # 제품 요구사항 문서
```

## 🎨 화면 구성

### 홈 화면
- 키워드 검색
- 뉴스 목록 (카드형/목록형)
- 실시간 검색 결과

### 북마크 화면
- 저장된 뉴스 관리
- 북마크 추가/삭제

### 내보내기 화면
- 뉴스 선택 및 공유
- 텍스트/HTML 내보내기

### 설정 화면
- API 키 관리
- 화면 설정
- 뉴스 검색 옵션

## 🚀 빌드

### 디버그 빌드

```bash
cd android
./gradlew assembleDebug
```

APK 파일 위치: `android/app/build/outputs/apk/debug/app-debug.apk`

### 릴리즈 빌드

```bash
cd android
./gradlew assembleRelease
```

## 📝 개발 로드맵

### Phase 1: MVP ✅
- [x] React Native 프로젝트 초기화
- [x] 기본 UI 구조
- [x] 네이버 API 연동
- [x] Google RSS 파싱
- [x] 카드형/목록형 뷰
- [x] 설정 화면
- [x] 로컬 저장소

### Phase 2: 핵심 기능
- [ ] Daum 뉴스 크롤링
- [ ] 북마크 기능
- [ ] 이메일 전송
- [ ] 공유 기능 고도화
- [ ] Pull-to-Refresh
- [ ] Dark Mode

### Phase 3: 고도화
- [ ] 검색 히스토리
- [ ] 필터링/정렬
- [ ] 푸시 알림
- [ ] 성능 최적화
- [ ] 오프라인 모드

### Phase 4: 배포
- [ ] 단위 테스트
- [ ] 통합 테스트
- [ ] 버그 수정
- [ ] Play Store 출시

## 🤝 기여

이 프로젝트는 오픈소스로 운영됩니다. 기여를 환영합니다!

## 📄 라이선스

MIT License

## 📞 문의

프로젝트 관련 문의사항은 이슈를 등록해주세요.

---

**NewSurfer Mobile** - 당신의 뉴스 큐레이터 📰
