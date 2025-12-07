# 요청사항 및 질문 답변

## 요청 1: 로그아웃 기능 추가 ✅

로그아웃 기능이 **Feed 페이지 헤더**에 추가되었습니다!

### 구현 내용
- 피드 페이지 상단 오른쪽에 "로그아웃" 버튼 추가
- 클릭 시 localStorage의 토큰, userId, phoneNumber 삭제
- 로그인 페이지로 자동 이동

### 사용 방법
1. 피드 페이지(홈) 상단 오른쪽의 "로그아웃" 버튼 클릭
2. 자동으로 로그인 페이지로 이동

---

## 요청 2: 디자인을 배포용으로 완성 ✅

디자인이 배포 가능한 수준으로 완성되었습니다!

### 완성된 디자인 특징

#### 1. 일관된 디자인 시스템
- CSS 변수로 색상, 간격, 타이포그래피 통일
- 모든 페이지에서 동일한 디자인 언어 사용

#### 2. 세련된 시각적 요소
- 그라데이션 배경 및 버튼
- 부드러운 그림자 효과
- 모던한 카드 디자인
- 애니메이션 효과

#### 3. 시니어 친화적 UI
- 큰 글자 크기 (18px 이상)
- 높은 색상 대비
- 큰 버튼 (56px 이상)
- 명확한 구분선과 여백

#### 4. 반응형 디자인
- 모바일/태블릿/데스크톱 대응
- 화면 크기에 따라 자동 조정

---

## 질문 1: DB가 추가되면 어떻게 하나요?

### 현재 상태
- **인메모리 저장**: 서버 메모리에 데이터 저장
- 서버 재시작 시 모든 데이터 삭제

### DB 추가 방법

자세한 가이드는 **`DATABASE_GUIDE.md`** 파일을 참고하세요!

#### 간단 요약:

1. **MongoDB 선택 시** (추천)
   ```bash
   npm install mongoose
   ```
   - 스키마 정의
   - 연결 설정
   - 컨트롤러 수정

2. **PostgreSQL 선택 시**
   ```bash
   npm install @prisma/client
   npx prisma init
   ```
   - Prisma 스키마 정의
   - 마이그레이션 실행

3. **변경 사항**
   - 인메모리 배열 제거
   - DB 모델 사용으로 변경
   - 쿼리 메서드 사용

### 변경 예시

**변경 전 (인메모리):**
```javascript
const posts = []
posts.push(newPost)
```

**변경 후 (MongoDB):**
```javascript
import Post from '../models/Post.js'
await Post.create(newPost)
```

자세한 내용은 `DATABASE_GUIDE.md` 참고!

---

## 질문 2: 현재는 데이터를 어떻게 다루나요?

### 현재 데이터 저장 방식

자세한 설명은 **`CURRENT_DATA_STORAGE.md`** 파일을 참고하세요!

#### 요약:

1. **사용자 데이터 (Users)**
   - 위치: `backend/controllers/authController.js`
   - 저장: `const users = []` (배열)
   - 서버 메모리에 저장

2. **게시글 데이터 (Posts)**
   - 위치: `backend/controllers/postController.js`
   - 저장: `const posts = []` (배열)
   - 서버 메모리에 저장

3. **댓글 데이터 (Comments)**
   - 위치: `backend/controllers/postController.js`
   - 저장: `const comments = []` (배열)
   - 서버 메모리에 저장

4. **좋아요 데이터 (Likes)**
   - 위치: `backend/controllers/postController.js`
   - 저장: `const likes = []` (배열)
   - 서버 메모리에 저장

5. **인증번호 (Verification Codes)**
   - 위치: `backend/controllers/authController.js`
   - 저장: `new Map()` (Map 자료구조)
   - 3분 후 자동 만료

### 데이터 처리 방법

```javascript
// 조회
const post = posts.find(p => p.id === postId)

// 생성
posts.push(newPost)

// 수정
const index = posts.findIndex(p => p.id === postId)
posts[index] = { ...posts[index], content: "수정된 내용" }

// 삭제
posts.splice(index, 1)
```

### 제한사항

⚠️ **중요**: 
- 서버 재시작 시 모든 데이터 삭제
- 여러 서버 인스턴스 불가
- 영구 저장 불가

**프로덕션 환경에서는 반드시 데이터베이스가 필요합니다!**

---

## 추가 정보

- `DATABASE_GUIDE.md` - DB 추가 상세 가이드
- `CURRENT_DATA_STORAGE.md` - 현재 데이터 저장 방식 상세 설명
- `DEPLOYMENT_READY.md` - 배포 준비 체크리스트
- `README.md` - 전체 프로젝트 설명

