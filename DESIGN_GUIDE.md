# 디자인 편집 가이드

이 프로젝트는 CSS 파일로 디자인을 편집할 수 있습니다.

## CSS 파일 구조

```
frontend/src/
├── index.css                    # 전역 스타일 (기본 스타일, 버튼, 입력 필드)
└── styles/
    ├── Onboarding.css          # 온보딩 화면
    ├── Signup.css              # 회원가입 페이지
    ├── Login.css               # 로그인 페이지
    ├── FamilySignup.css        # 가족 가입 페이지
    ├── Feed.css                # 홈 피드 페이지
    ├── CreatePost.css          # 글쓰기 페이지
    ├── Friends.css             # 친구소식 페이지
    ├── BottomNav.css           # 하단 네비게이션 바
    └── Layout.css              # 레이아웃 컴포넌트
```

## 주요 편집 가능한 요소

### 1. 색상 변경

모든 CSS 파일에서 색상을 자유롭게 변경할 수 있습니다:

```css
/* 예시: 메인 컬러 변경 */
.senior-button-primary {
  background-color: #007bff;  /* 파란색 → 원하는 색으로 변경 */
  color: white;
}

/* 예시: 배경색 변경 */
body {
  background-color: #f5f5f5;  /* 회색 → 원하는 색으로 변경 */
}
```

### 2. 글자 크기 변경

시니어 친화적인 큰 글자를 원하면:

```css
.feed-title {
  font-size: 28px;  /* 더 크게: 32px, 36px 등으로 변경 */
}

.post-content p {
  font-size: 20px;  /* 더 크게: 24px, 28px 등으로 변경 */
}
```

### 3. 버튼 크기 변경

```css
.senior-button {
  font-size: 20px;
  padding: 16px 32px;  /* 더 큰 버튼: 20px 40px 등 */
  min-height: 60px;    /* 더 높게: 70px, 80px 등 */
  min-width: 200px;    /* 더 넓게: 250px, 300px 등 */
}
```

### 4. 간격 조정

```css
.feed-container {
  padding-bottom: 20px;  /* 여백 조정 */
}

.post-card {
  padding: 20px;  /* 카드 내부 여백 */
  margin-bottom: 16px;  /* 카드 간격 */
}
```

### 5. 반응형 디자인 (모바일)

```css
@media (max-width: 480px) {
  .feed-title {
    font-size: 24px;  /* 모바일에서 더 작게 */
  }
}
```

## 시니어 친화적 디자인 팁

### ✅ 권장 사항

1. **큰 글자**: 최소 18px 이상, 중요 텍스트는 20-24px
2. **높은 대비**: 배경과 텍스트 색상 대비를 높게
3. **큰 버튼**: 최소 60px 높이, 명확한 텍스트
4. **명확한 구분**: 경계선, 여백 사용
5. **단순한 색상**: 너무 많은 색상 피하기

### ❌ 피해야 할 것

1. 작은 글자 (16px 미만)
2. 낮은 대비 색상
3. 작은 버튼 (50px 미만)
4. 복잡한 레이아웃
5. 빠르게 변하는 애니메이션

## 편집 예시

### 예시 1: 메인 컬러를 주황색으로 변경

`frontend/src/index.css`에서:

```css
.senior-button-primary {
  background-color: #ff6b35;  /* 파란색 → 주황색 */
  color: white;
}

.senior-button-primary:hover {
  background-color: #e55a2b;  /* 더 어두운 주황색 */
}
```

### 예시 2: 글자 크기 더 크게

`frontend/src/styles/Feed.css`에서:

```css
.feed-title {
  font-size: 32px;  /* 28px → 32px */
}

.post-content p {
  font-size: 24px;  /* 20px → 24px */
}
```

### 예시 3: 버튼 더 크게

`frontend/src/styles/CreatePost.css`에서:

```css
.mode-button {
  min-height: 150px;  /* 120px → 150px */
  padding: 40px;      /* 32px → 40px */
}

.mode-label {
  font-size: 28px;    /* 24px → 28px */
}
```

## 실시간 반영

CSS 파일을 수정하면:

1. 파일 저장 (Ctrl+S / Cmd+S)
2. 개발 서버가 자동으로 감지
3. 브라우저에서 바로 확인 가능 (Hot Reload)

## 디자인 시스템 변수 (선택 사항)

더 체계적인 관리를 원하면 CSS 변수 사용:

```css
:root {
  --primary-color: #007bff;
  --secondary-color: #6c757d;
  --font-size-large: 24px;
  --font-size-medium: 20px;
  --font-size-small: 18px;
  --button-height: 60px;
  --border-radius: 12px;
}

.senior-button-primary {
  background-color: var(--primary-color);
  font-size: var(--font-size-medium);
  min-height: var(--button-height);
}
```

## 팁

- 브라우저 개발자 도구(F12)로 실시간으로 CSS 테스트 가능
- 변경 사항이 바로 반영되므로 쉽게 실험 가능
- 각 페이지별로 CSS 파일이 분리되어 있어 관리가 쉬움

