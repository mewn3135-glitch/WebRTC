# 시니어 친화적 SNS 애플리케이션

시니어 분들을 위한 간단하고 사용하기 쉬운 소셜 네트워크 서비스입니다.

## 주요 기능

### 시니어 모드
- 간단한 버튼 하나로 게시글 작성
- 글쓰기, 글보기, 댓글달기, 좋아요 기능
- AI가 내용을 원하는 톤으로 자동 수정

### 대화형 업로드 모드
- 📸 "사진 찍기" 버튼 하나
- 🎤 "말로 올리기" 버튼 하나
- 음성 인식으로 자동 글 생성

### 테마 자동 말투
- 귀여운 말투
- 온화한 어르신 말투
- 손주에게 편지 쓰는 말투
- 친구에게 안부 묻는 말투

### 시니어 친화적 UI
- 큰 글자 크기
- 높은 색상 대비
- 최대 3개 하단 메뉴 (홈 / 글쓰기 / 친구소식)
- 실수 방지 "취소 → 재확인" 방식
- 큰 버튼 (56px 이상)

### 간편한 회원가입/로그인
- 전화번호 + SMS 인증만으로 가입
- 비밀번호 불필요
- 최소한의 질문

## 기술 스택

### 프론트엔드
- React 18
- React Router
- Vite
- Axios

### 백엔드
- Node.js
- Express
- JWT (인증)
- Multer (파일 업로드)

### 현재 데이터 저장
- **인메모리 (In-Memory)** 저장
- 서버 재시작 시 데이터 초기화
- 데이터베이스 추가 방법은 `DATABASE_GUIDE.md` 참고

## 설치 및 실행

### 사전 요구사항
- Node.js 18 이상
- npm 또는 yarn

### 백엔드 실행

```bash
cd backend
npm install
npm run dev
```

백엔드는 `http://localhost:5001`에서 실행됩니다.

### 프론트엔드 실행

```bash
cd frontend
npm install
npm run dev
```

프론트엔드는 `http://localhost:3000`에서 실행됩니다.

## 프로젝트 구조

```
rtc/
├── backend/
│   ├── controllers/     # 비즈니스 로직
│   │   ├── authController.js
│   │   └── postController.js
│   ├── routes/          # API 라우트
│   │   ├── auth.js
│   │   └── posts.js
│   ├── middleware/      # 미들웨어
│   │   └── auth.js
│   └── server.js        # 서버 진입점
├── frontend/
│   ├── src/
│   │   ├── pages/       # 페이지 컴포넌트
│   │   ├── components/  # 재사용 컴포넌트
│   │   ├── styles/      # CSS 스타일
│   │   └── utils/       # 유틸리티
│   └── vite.config.js
├── DATABASE_GUIDE.md    # DB 추가 가이드
└── CURRENT_DATA_STORAGE.md  # 현재 데이터 저장 방식
```

## 주요 API 엔드포인트

### 인증
- `POST /api/auth/send-verification` - 인증번호 전송
- `POST /api/auth/verify-code` - 인증번호 확인
- `POST /api/auth/signup` - 회원가입
- `POST /api/auth/login` - 로그인

### 게시글
- `GET /api/posts` - 게시글 목록
- `POST /api/posts` - 게시글 작성
- `POST /api/posts/:postId/like` - 좋아요
- `GET /api/posts/:postId/comments` - 댓글 목록
- `POST /api/posts/:postId/comments` - 댓글 작성
- `POST /api/posts/generate-content` - AI 콘텐츠 생성

## 환경 변수

### 백엔드
`.env` 파일 생성 (선택사항):
```env
PORT=5001
JWT_SECRET=your-secret-key
MONGODB_URI=mongodb://localhost:27017/senior-sns  # DB 추가 시
```

## 개발 모드

- 인증번호는 콘솔에 출력됩니다
- 개발 모드 인증번호가 화면에 표시됩니다
- 데이터는 인메모리에 저장됩니다 (서버 재시작 시 초기화)

## 데이터베이스 추가

현재는 인메모리로 데이터를 저장합니다. 프로덕션 환경에서는 데이터베이스가 필요합니다.

자세한 내용은 다음 문서를 참고하세요:
- `DATABASE_GUIDE.md` - 데이터베이스 추가 방법
- `CURRENT_DATA_STORAGE.md` - 현재 데이터 저장 방식 설명

## 주요 페이지

- `/` - 온보딩 (시작 화면)
- `/signup` - 회원가입
- `/login` - 로그인
- `/home` - 피드 (홈)
- `/create-post` - 글쓰기
- `/friends` - 친구소식
- `/post/:postId` - 게시글 상세 (댓글)

## 배포 준비사항

### 필수 변경사항
1. 데이터베이스 추가 (MongoDB 또는 PostgreSQL)
2. 환경 변수 설정 (`.env` 파일)
3. JWT_SECRET 변경
4. 파일 저장소 설정 (S3 등, 이미지 업로드용)
5. SMS 서비스 연동 (인증번호 발송)

### 선택사항
- HTTPS 설정
- 도메인 연결
- CDN 설정
- 모니터링 도구

## 라이선스

MIT
