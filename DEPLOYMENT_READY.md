# 배포 준비 완료 체크리스트

## 현재 완성된 기능

### ✅ 프론트엔드
- [x] 온보딩 페이지
- [x] 회원가입 (전화번호 + SMS 인증)
- [x] 로그인 (비밀번호 불필요)
- [x] 피드 페이지 (게시글 목록)
- [x] 글쓰기 페이지 (사진, 음성, AI 톤)
- [x] 댓글 페이지
- [x] 좋아요 기능
- [x] 로그아웃 기능
- [x] 하단 네비게이션
- [x] 반응형 디자인

### ✅ 백엔드
- [x] 인증 API (회원가입, 로그인, 인증번호)
- [x] 게시글 API (CRUD)
- [x] 댓글 API
- [x] 좋아요 API
- [x] 이미지 업로드
- [x] JWT 인증

### ✅ 디자인
- [x] 시니어 친화적 UI (큰 글자, 높은 대비)
- [x] 세련된 그라데이션 디자인
- [x] 일관된 디자인 시스템
- [x] 반응형 레이아웃

## 현재 데이터 저장 방식

### ⚠️ 인메모리 저장 (개발용)

현재는 서버의 메모리에 데이터를 저장합니다:
- **장점**: 설정 간단, 빠른 시작
- **단점**: 서버 재시작 시 모든 데이터 삭제

**프로덕션에서는 데이터베이스가 필수입니다!**

자세한 내용:
- `CURRENT_DATA_STORAGE.md` - 현재 데이터 저장 방식 설명
- `DATABASE_GUIDE.md` - DB 추가 방법

## 배포 전 필수 작업

### 1. 데이터베이스 추가 ⚠️ 필수

현재는 인메모리로 저장하므로, 프로덕션 환경에서는 반드시 데이터베이스를 추가해야 합니다.

**권장 옵션:**
- MongoDB (간단하고 빠름)
- PostgreSQL (더 견고함)

**가이드:** `DATABASE_GUIDE.md` 참고

### 2. 환경 변수 설정

**`backend/.env`** 파일 생성:
```env
# 서버 포트
PORT=5001

# JWT 비밀키 (반드시 변경!)
JWT_SECRET=your-super-secret-production-key-change-this

# 데이터베이스 (DB 추가 시)
MONGODB_URI=mongodb://localhost:27017/senior-sns
# 또는
DATABASE_URL=postgresql://user:password@localhost:5432/senior_sns

# SMS 서비스 (인증번호 발송용)
SMS_API_KEY=your-sms-api-key
SMS_API_SECRET=your-sms-api-secret
```

### 3. 파일 저장소 설정

현재는 base64로 이미지를 저장하지만, 프로덕션에서는 외부 저장소가 필요합니다.

**권장 옵션:**
- AWS S3
- Cloudinary
- Firebase Storage

### 4. SMS 서비스 연동

개발 모드에서는 콘솔에 인증번호가 출력되지만, 프로덕션에서는 실제 SMS 서비스가 필요합니다.

**한국 서비스:**
- NHN Cloud (CoolSMS)
- 카카오 알림톡
- 카카오톡 비즈메시지

### 5. 보안 강화

- [ ] JWT_SECRET 강력한 랜덤 키로 변경
- [ ] HTTPS 설정 (SSL 인증서)
- [ ] CORS 설정 (프로덕션 도메인만 허용)
- [ ] Rate Limiting 추가 (API 호출 제한)
- [ ] 환경 변수 검증

### 6. 성능 최적화

- [ ] 이미지 최적화 (압축, 리사이징)
- [ ] API 응답 캐싱
- [ ] 데이터베이스 인덱스 추가
- [ ] 프론트엔드 빌드 최적화

## 배포 플랫폼 추천

### 백엔드
- **Heroku** (간단)
- **AWS EC2** (유연함)
- **Vercel** (Node.js 지원)
- **Railway** (간단)

### 프론트엔드
- **Vercel** (추천)
- **Netlify**
- **GitHub Pages**

### 데이터베이스
- **MongoDB Atlas** (무료 티어 있음)
- **Supabase** (PostgreSQL, 무료 티어)
- **AWS RDS**

## 배포 단계

### 1단계: 데이터베이스 설정
```bash
# MongoDB Atlas 또는 로컬 MongoDB 설정
# DATABASE_GUIDE.md 참고
```

### 2단계: 환경 변수 설정
```bash
# 백엔드 .env 파일 생성
# 프론트엔드 환경 변수 설정
```

### 3단계: 빌드
```bash
# 프론트엔드 빌드
cd frontend
npm run build

# 백엔드는 그대로 실행 가능
```

### 4단계: 배포
- 백엔드 서버 배포
- 프론트엔드 정적 파일 배포
- 환경 변수 설정 확인

## 현재 상태 요약

### ✅ 완성된 것
- 모든 기능 구현 완료
- 디자인 완성
- 로그아웃 기능 추가됨
- 문서화 완료

### ⚠️ 배포 전 필수 작업
1. **데이터베이스 추가** (가장 중요!)
2. 환경 변수 설정
3. SMS 서비스 연동
4. 파일 저장소 설정
5. 보안 강화

## 빠른 시작 (로컬 개발)

### 백엔드
```bash
cd backend
npm install
npm run dev
# http://localhost:5001
```

### 프론트엔드
```bash
cd frontend
npm install
npm run dev
# http://localhost:3000
```

## 문의

추가 질문이 있으면 문서를 참고하세요:
- `DATABASE_GUIDE.md` - DB 추가 방법
- `CURRENT_DATA_STORAGE.md` - 현재 데이터 저장 방식
- `README.md` - 전체 프로젝트 설명

