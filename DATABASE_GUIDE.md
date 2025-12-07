# 데이터베이스 추가 가이드

## 현재 데이터 저장 방식

현재 프로젝트는 **인메모리(In-Memory)** 방식으로 데이터를 저장하고 있습니다.

### 현재 구조

#### 백엔드 - 인메모리 저장소

**`backend/controllers/authController.js`**
```javascript
// 인메모리 배열로 사용자 저장
const users = []
const verificationCodes = new Map() // 전화번호 -> { code, expiresAt }
```

**`backend/controllers/postController.js`**
```javascript
// 인메모리 배열로 게시글, 댓글, 좋아요 저장
const posts = []
const comments = []
const likes = []
```

### 특징

✅ **장점:**
- 설정이 간단하고 빠름
- 개발 및 테스트에 적합
- 추가 의존성 없음

❌ **단점:**
- 서버 재시작 시 모든 데이터 삭제
- 여러 서버 인스턴스 간 데이터 공유 불가
- 영구 저장 불가

---

## 데이터베이스 추가 방법

### 옵션 1: MongoDB (추천)

#### 1. MongoDB 설치

```bash
# macOS
brew install mongodb-community

# 또는 Docker 사용
docker run -d -p 27017:27017 --name mongodb mongo
```

#### 2. 패키지 설치

```bash
cd backend
npm install mongoose
```

#### 3. 데이터베이스 연결 설정

**`backend/config/database.js`** (새 파일 생성)
```javascript
import mongoose from 'mongoose'

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/senior-sns', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    console.log(`MongoDB 연결됨: ${conn.connection.host}`)
  } catch (error) {
    console.error('MongoDB 연결 실패:', error)
    process.exit(1)
  }
}

export default connectDB
```

#### 4. 스키마 정의

**`backend/models/User.js`** (새 파일)
```javascript
import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  phoneNumber: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  name: {
    type: String,
    required: true
  },
  mode: {
    type: String,
    enum: ['senior', 'normal'],
    default: 'senior'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
})

export default mongoose.model('User', userSchema)
```

**`backend/models/Post.js`** (새 파일)
```javascript
import mongoose from 'mongoose'

const postSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    index: true
  },
  content: {
    type: String,
    required: true
  },
  imageUrl: String,
  authorName: {
    type: String,
    default: '사용자'
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  }
})

export default mongoose.model('Post', postSchema)
```

**`backend/models/Comment.js`** (새 파일)
```javascript
import mongoose from 'mongoose'

const commentSchema = new mongoose.Schema({
  postId: {
    type: String,
    required: true,
    index: true
  },
  userId: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  authorName: {
    type: String,
    default: '사용자'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
})

export default mongoose.model('Comment', commentSchema)
```

**`backend/models/Like.js`** (새 파일)
```javascript
import mongoose from 'mongoose'

const likeSchema = new mongoose.Schema({
  postId: {
    type: String,
    required: true,
    index: true
  },
  userId: {
    type: String,
    required: true,
    index: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  // 같은 사용자가 같은 게시글에 중복 좋아요 방지
  unique: true,
  index: { postId: 1, userId: 1 }
})

export default mongoose.model('Like', likeSchema)
```

#### 5. 서버에 연결 추가

**`backend/server.js`** 수정
```javascript
import express from 'express'
import cors from 'cors'
import connectDB from './config/database.js'
import authRoutes from './routes/auth.js'
import postRoutes from './routes/posts.js'

// 데이터베이스 연결
connectDB()

const app = express()
// ... 나머지 코드
```

#### 6. 컨트롤러 수정 예시

**`backend/controllers/authController.js`** 수정 예시
```javascript
import User from '../models/User.js'

// 기존: const users = []
// 변경: User 모델 사용

export const signup = async (req, res) => {
  try {
    const { phoneNumber, mode } = req.body
    
    // 기존: const existingUser = users.find(u => u.phoneNumber === phoneNumber)
    const existingUser = await User.findOne({ phoneNumber })
    if (existingUser) {
      return res.status(400).json({ message: '이미 가입된 전화번호입니다' })
    }

    // 기존: users.push(newUser)
    const newUser = await User.create({
      phoneNumber,
      name: `사용자${phoneNumber.slice(-4)}`,
      mode: mode || 'senior'
    })

    // ... 나머지 코드
  } catch (error) {
    // ... 에러 처리
  }
}
```

---

### 옵션 2: PostgreSQL + Prisma

#### 1. 패키지 설치

```bash
cd backend
npm install @prisma/client
npm install -D prisma
```

#### 2. Prisma 초기화

```bash
npx prisma init
```

#### 3. 스키마 정의

**`backend/prisma/schema.prisma`**
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id          String   @id @default(uuid())
  phoneNumber String   @unique
  name        String
  mode        String   @default("senior")
  createdAt   DateTime @default(now())
  
  posts    Post[]
  comments Comment[]
  likes    Like[]
}

model Post {
  id         String   @id @default(uuid())
  userId     String
  content    String
  imageUrl   String?
  authorName String   @default("사용자")
  createdAt  DateTime @default(now())
  
  user     User      @relation(fields: [userId], references: [id])
  comments Comment[]
  likes    Like[]
}

model Comment {
  id         String   @id @default(uuid())
  postId     String
  userId     String
  content    String
  authorName String   @default("사용자")
  createdAt  DateTime @default(now())
  
  post Post @relation(fields: [postId], references: [id])
  user User @relation(fields: [userId], references: [id])
}

model Like {
  id        String   @id @default(uuid())
  postId    String
  userId    String
  createdAt DateTime @default(now())
  
  post Post @relation(fields: [postId], references: [id])
  user User @relation(fields: [userId], references: [id])
  
  @@unique([postId, userId])
}
```

#### 4. 마이그레이션 실행

```bash
npx prisma migrate dev --name init
```

---

### 옵션 3: SQLite (간단한 시작)

```bash
npm install better-sqlite3
```

더 가벼운 옵션이지만, 프로덕션에는 권장하지 않습니다.

---

## 마이그레이션 체크리스트

데이터베이스를 추가할 때 다음 항목을 확인하세요:

- [ ] 데이터베이스 서버 설치 및 실행
- [ ] 연결 문자열 환경 변수 설정 (`.env`)
- [ ] 스키마/모델 정의
- [ ] 컨트롤러에서 인메모리 배열 → DB 쿼리로 변경
- [ ] 인덱스 설정 (성능 최적화)
- [ ] 에러 핸들링 추가
- [ ] 데이터 마이그레이션 스크립트 (필요시)

---

## 환경 변수 설정

**`backend/.env`** (새 파일 생성)
```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/senior-sns

# 또는 PostgreSQL
DATABASE_URL=postgresql://user:password@localhost:5432/senior_sns

# JWT
JWT_SECRET=your-super-secret-key-change-in-production
```

---

## 현재 데이터 구조 요약

### 사용자 (User)
- `id`: UUID
- `phoneNumber`: 전화번호 (고유)
- `name`: 이름
- `mode`: 'senior' 또는 'normal'
- `createdAt`: 생성 시간

### 게시글 (Post)
- `id`: UUID
- `userId`: 작성자 ID
- `content`: 내용
- `imageUrl`: 이미지 URL (선택)
- `authorName`: 작성자 이름
- `createdAt`: 생성 시간

### 댓글 (Comment)
- `id`: UUID
- `postId`: 게시글 ID
- `userId`: 작성자 ID
- `content`: 내용
- `authorName`: 작성자 이름
- `createdAt`: 생성 시간

### 좋아요 (Like)
- `id`: UUID
- `postId`: 게시글 ID
- `userId`: 사용자 ID
- `createdAt`: 생성 시간

