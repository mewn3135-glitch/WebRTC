# 현재 데이터 저장 방식 설명

## 📦 현재 저장 방식: 인메모리 (In-Memory)

현재 프로젝트는 데이터베이스를 사용하지 않고, **서버의 메모리에 데이터를 저장**하는 방식입니다.

---

## 🗂️ 데이터 저장 위치

### 1. 사용자 데이터 (Users)

**위치:** `backend/controllers/authController.js`

```javascript
// 인메모리 배열
const users = []
```

**저장되는 데이터:**
- 사용자 ID
- 전화번호
- 이름
- 모드 (senior/normal)
- 생성 시간

**예시:**
```javascript
users = [
  {
    id: "uuid-1234",
    phoneNumber: "01012345678",
    name: "사용자5678",
    mode: "senior",
    createdAt: "2024-12-07T..."
  }
]
```

---

### 2. 인증번호 데이터 (Verification Codes)

**위치:** `backend/controllers/authController.js`

```javascript
// Map 자료구조 사용
const verificationCodes = new Map()
```

**저장 형식:**
- 키: 전화번호 (예: "01012345678")
- 값: `{ code: "123456", expiresAt: 1234567890 }`

**예시:**
```javascript
verificationCodes = Map {
  "01012345678" => { 
    code: "123456", 
    expiresAt: 1733580000000 
  }
}
```

**특징:**
- 3분 후 자동 만료
- 인증 완료 시 삭제
- 서버 재시작 시 모든 인증번호 초기화

---

### 3. 게시글 데이터 (Posts)

**위치:** `backend/controllers/postController.js`

```javascript
// 인메모리 배열
const posts = []
```

**저장되는 데이터:**
- 게시글 ID
- 사용자 ID
- 내용
- 이미지 URL
- 작성자 이름
- 생성/수정 시간

**예시:**
```javascript
posts = [
  {
    id: "post-uuid-1",
    userId: "user-uuid-123",
    content: "오늘 날씨가 좋네요!",
    imageUrl: "data:image/jpeg;base64,...",
    authorName: "사용자5678",
    createdAt: "2024-12-07T..."
  }
]
```

---

### 4. 댓글 데이터 (Comments)

**위치:** `backend/controllers/postController.js`

```javascript
// 인메모리 배열
const comments = []
```

**저장되는 데이터:**
- 댓글 ID
- 게시글 ID
- 사용자 ID
- 내용
- 작성자 이름
- 생성 시간

**예시:**
```javascript
comments = [
  {
    id: "comment-uuid-1",
    postId: "post-uuid-1",
    userId: "user-uuid-456",
    content: "정말 좋은 날씨네요!",
    authorName: "사용자7890",
    createdAt: "2024-12-07T..."
  }
]
```

---

### 5. 좋아요 데이터 (Likes)

**위치:** `backend/controllers/postController.js`

```javascript
// 인메모리 배열
const likes = []
```

**저장되는 데이터:**
- 좋아요 ID
- 게시글 ID
- 사용자 ID
- 생성 시간

**예시:**
```javascript
likes = [
  {
    id: "like-uuid-1",
    postId: "post-uuid-1",
    userId: "user-uuid-789",
    createdAt: "2024-12-07T..."
  }
]
```

---

## 🔄 데이터 처리 방식

### 조회 (Read)

```javascript
// 게시글 목록 가져오기
const sortedPosts = [...posts].sort((a, b) => 
  new Date(b.createdAt) - new Date(a.createdAt)
)

// 특정 게시글의 댓글 찾기
const postComments = comments.filter(
  comment => comment.postId === postId
)

// 특정 게시글의 좋아요 찾기
const postLikes = likes.filter(
  like => like.postId === postId
)
```

### 생성 (Create)

```javascript
// 새 게시글 추가
const newPost = {
  id: uuidv4(),
  userId: "user-123",
  content: "내용",
  createdAt: new Date().toISOString()
}
posts.push(newPost)
```

### 수정 (Update)

```javascript
// 게시글 찾아서 수정
const postIndex = posts.findIndex(p => p.id === postId)
if (postIndex !== -1) {
  posts[postIndex] = { ...posts[postIndex], content: "수정된 내용" }
}
```

### 삭제 (Delete)

```javascript
// 좋아요 제거
const likeIndex = likes.findIndex(
  like => like.postId === postId && like.userId === userId
)
if (likeIndex !== -1) {
  likes.splice(likeIndex, 1)
}
```

---

## ⚠️ 현재 방식의 제한사항

### 1. 데이터 영구성 없음
- 서버가 재시작되면 **모든 데이터가 사라집니다**
- 새로고침하면 게시글, 댓글, 좋아요가 모두 초기화

### 2. 여러 서버 인스턴스 불가
- 서버를 여러 개 실행하면 데이터가 분리됩니다
- 로드 밸런싱 불가

### 3. 메모리 제한
- 모든 데이터가 RAM에 저장되므로 메모리 용량 제한
- 대량의 데이터 처리 어려움

### 4. 동시성 문제
- 여러 요청이 동시에 배열을 수정하면 문제 발생 가능
- 실제 DB는 트랜잭션으로 해결

---

## 🎯 언제 인메모리를 사용하나요?

### ✅ 좋은 경우
- **프로토타입 개발**
- **로컬 테스트**
- **데모/프레젠테이션**
- **빠른 시작**

### ❌ 나쁜 경우
- **실제 서비스 (프로덕션)**
- **데이터가 중요한 경우**
- **사용자가 많은 경우**
- **장기 운영**

---

## 📊 데이터 흐름도

```
사용자 요청
    ↓
Express 서버
    ↓
컨트롤러 (authController.js / postController.js)
    ↓
인메모리 배열 (users[], posts[], comments[], likes[])
    ↓
응답 반환
```

---

## 🔄 DB 추가 시 변경 사항

데이터베이스를 추가하면:

1. **인메모리 배열 제거**
   ```javascript
   // 변경 전
   const posts = []
   
   // 변경 후
   import Post from '../models/Post.js'
   // DB 모델 사용
   ```

2. **배열 조작 → DB 쿼리로 변경**
   ```javascript
   // 변경 전
   posts.push(newPost)
   
   // 변경 후
   await Post.create(newPost)
   ```

3. **필터링 → DB 쿼리로 변경**
   ```javascript
   // 변경 전
   posts.filter(p => p.userId === userId)
   
   // 변경 후
   await Post.find({ userId })
   ```

자세한 내용은 `DATABASE_GUIDE.md` 참고하세요!

