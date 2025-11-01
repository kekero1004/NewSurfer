# NewSurfer Mobile - 설치 및 설정 가이드

## 📋 목차

1. [개발 환경 설정](#개발-환경-설정)
2. [프로젝트 설치](#프로젝트-설치)
3. [Android 개발 환경](#android-개발-환경)
4. [API 키 설정](#api-키-설정)
5. [빌드 및 실행](#빌드-및-실행)
6. [문제 해결](#문제-해결)

---

## 🛠 개발 환경 설정

### 1. Node.js 설치

**필수 버전**: Node.js 18 이상

```bash
# Node.js 버전 확인
node --version

# npm 버전 확인
npm --version
```

[Node.js 다운로드](https://nodejs.org/)

### 2. Java Development Kit (JDK) 설치

**필수 버전**: JDK 17

```bash
# JDK 버전 확인
java -version
javac -version
```

**설치 방법**:
- Windows: [Oracle JDK 다운로드](https://www.oracle.com/java/technologies/downloads/)
- macOS: `brew install openjdk@17`
- Linux: `sudo apt install openjdk-17-jdk`

### 3. Android Studio 설치

1. [Android Studio 다운로드](https://developer.android.com/studio)
2. Android Studio 설치
3. **SDK Manager**에서 다음 항목 설치:
   - Android SDK Platform 34
   - Android SDK Build-Tools 34.0.0
   - Android SDK Platform-Tools
   - Android Emulator

### 4. 환경 변수 설정

**Windows**:
```cmd
setx ANDROID_HOME "%LOCALAPPDATA%\Android\Sdk"
setx PATH "%PATH%;%ANDROID_HOME%\platform-tools;%ANDROID_HOME%\tools;%ANDROID_HOME%\emulator"
```

**macOS/Linux**:
```bash
# ~/.bashrc 또는 ~/.zshrc에 추가
export ANDROID_HOME=$HOME/Library/Android/sdk  # macOS
# 또는
export ANDROID_HOME=$HOME/Android/Sdk  # Linux

export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
```

---

## 📦 프로젝트 설치

### 1. 저장소 클론 (또는 현재 디렉토리 사용)

```bash
cd NewSurfer
```

### 2. 의존성 설치

```bash
npm install

# 또는 yarn 사용
yarn install
```

**설치되는 주요 패키지**:
- React Native 0.73.2
- React Navigation
- Redux Toolkit
- React Native Paper
- AsyncStorage
- React Native Share

### 3. CocoaPods 설치 (iOS 지원시)

```bash
cd ios
pod install
cd ..
```

---

## 🤖 Android 개발 환경

### 1. Android 에뮬레이터 설정

**Android Studio에서**:
1. **AVD Manager** (Tools → Device Manager)
2. **Create Virtual Device**
3. 권장 설정:
   - Device: Pixel 5 또는 Pixel 6
   - System Image: Android 13 (API Level 33) 또는 Android 14 (API Level 34)
   - RAM: 2048 MB 이상
   - Internal Storage: 2048 MB 이상

### 2. 실제 기기 연결

**개발자 옵션 활성화**:
1. 설정 → 휴대전화 정보 → 빌드 번호 7번 탭
2. 설정 → 개발자 옵션 → USB 디버깅 활성화

**연결 확인**:
```bash
adb devices
```

### 3. Gradle 설정

프로젝트의 `android/gradle.properties` 파일이 올바르게 설정되어 있는지 확인:

```properties
android.useAndroidX=true
android.enableJetifier=true
hermesEnabled=true
newArchEnabled=false
```

---

## 🔑 API 키 설정

### 네이버 뉴스 API

#### 1단계: API 키 발급

1. [네이버 개발자 센터](https://developers.naver.com) 접속
2. **로그인** 또는 **회원가입**
3. **Application → 애플리케이션 등록** 클릭
4. 애플리케이션 정보 입력:
   - 애플리케이션 이름: `NewSurfer Mobile`
   - 사용 API: **검색** 선택
   - 비로그인 오픈 API 서비스 환경:
     - Android 앱 패키지 이름: `com.newsurfer`
5. **등록하기** 클릭

#### 2단계: Client ID/Secret 확인

1. 등록한 애플리케이션 선택
2. **Client ID** 복사
3. **Client Secret** 복사

#### 3단계: 앱에서 API 키 설정

**방법 1: 앱 내 설정 화면 사용 (권장)**
1. 앱 실행
2. 홈 화면 우측 하단 **설정(⚙️)** 버튼 클릭
3. **API 설정** 섹션에서:
   - 네이버 Client ID 입력
   - 네이버 Client Secret 입력
4. **API 설정 저장** 버튼 클릭

**방법 2: 설정 파일 직접 생성**

프로젝트 루트에 `naver_config.txt` 파일 생성:
```txt
X-Naver-Client-Id=YOUR_CLIENT_ID
X-Naver-Client-Secret=YOUR_CLIENT_SECRET
```

**⚠️ 주의**: API 키는 절대 Git에 커밋하지 마세요!

---

## 🚀 빌드 및 실행

### 개발 모드 실행

#### 1단계: Metro 서버 시작

```bash
npm start

# 또는
yarn start
```

Metro 서버가 실행되면 다음과 같은 출력이 표시됩니다:
```
               ######                ######
             ###     ####        ####     ###
            ##          ###    ###          ##
            ##             ####             ##
            ##             ####             ##
            ##           ##    ##           ##
            ##         ###      ###         ##
             ##  ########################  ##
          ######    ###            ###    ######
      ###     ##    ##              ##    ##     ###
   ###         ## ###      ####      ### ##         ###
  ##           ####      ########      ####           ##
 ##             ###     ##########     ###             ##
  ##           ####      ########      ####           ##
   ###         ## ###      ####      ### ##         ###
      ###     ##    ##              ##    ##     ###
          ######    ###            ###    ######
             ##  ########################  ##
            ##         ###      ###         ##
            ##           ##    ##           ##
            ##             ####             ##
            ##             ####             ##
            ##          ###    ###          ##
             ###     ####        ####     ###
               ######                ######

               Welcome to React Native!
               Learn once, write anywhere
```

#### 2단계: Android 앱 실행

**새 터미널 열기**:

```bash
npm run android

# 또는
yarn android
```

**또는 Android Studio에서 직접 실행**:
1. Android Studio에서 `android/` 폴더 열기
2. Run → Run 'app'

### 릴리즈 빌드

```bash
cd android
./gradlew clean
./gradlew assembleRelease
```

**APK 파일 위치**:
```
android/app/build/outputs/apk/release/app-release.apk
```

### 앱 설치

```bash
adb install android/app/build/outputs/apk/release/app-release.apk
```

---

## 🐛 문제 해결

### 1. "Unable to load script" 오류

**원인**: Metro 서버가 실행되지 않음

**해결**:
```bash
# Metro 서버 재시작
npm start -- --reset-cache

# 앱 재빌드
npm run android
```

### 2. "SDK location not found" 오류

**원인**: ANDROID_HOME 환경 변수 미설정

**해결**:
```bash
# 환경 변수 확인
echo $ANDROID_HOME

# 설정되지 않았다면 ~/.bashrc 또는 ~/.zshrc에 추가
export ANDROID_HOME=$HOME/Android/Sdk
source ~/.bashrc
```

### 3. Gradle 빌드 오류

**해결**:
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### 4. 네이버 API "401 Unauthorized" 오류

**원인**: API 키가 잘못되었거나 설정되지 않음

**해결**:
1. 네이버 개발자 센터에서 API 키 확인
2. 앱 설정에서 API 키 재입력
3. 앱 재시작

### 5. "Module not found" 오류

**해결**:
```bash
# node_modules 삭제 및 재설치
rm -rf node_modules
npm install

# iOS의 경우 추가
cd ios
pod install
cd ..
```

### 6. Android 에뮬레이터가 느림

**해결**:
1. AVD Manager에서 RAM 증가 (2048 MB → 4096 MB)
2. Graphics 설정을 Hardware로 변경
3. CPU 코어 수 증가

### 7. "INSTALL_FAILED_INSUFFICIENT_STORAGE" 오류

**해결**:
- 에뮬레이터 Internal Storage 증가
- 또는 실제 기기에서 저장 공간 확보

---

## 📱 앱 사용 가이드

### 첫 실행 시

1. **네이버 API 키 설정**
   - 설정 화면에서 API 키 입력
   - 저장 후 앱 재시작

2. **첫 뉴스 검색**
   - 홈 화면에서 키워드 입력
   - 검색 버튼 클릭 또는 Enter

3. **뷰 모드 전환**
   - 카드형 ↔ 목록형 전환
   - 상단 토글 버튼 사용

4. **북마크 저장**
   - 뉴스 카드의 북마크 아이콘 클릭
   - 북마크 탭에서 확인

5. **뉴스 공유**
   - 공유 탭에서 기사 선택
   - 텍스트 또는 HTML로 공유

---

## 📚 추가 리소스

- [React Native 공식 문서](https://reactnative.dev/)
- [React Navigation 가이드](https://reactnavigation.org/)
- [Redux Toolkit 문서](https://redux-toolkit.js.org/)
- [React Native Paper](https://callstack.github.io/react-native-paper/)
- [네이버 개발자 센터](https://developers.naver.com/)

---

## 🤝 도움이 필요하신가요?

- 이슈 등록: GitHub Issues
- 문서 확인: README.md, PRD.md

---

**Happy Coding! 🎉**
