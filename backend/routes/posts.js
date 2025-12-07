import express from 'express'
import { getPosts, createPost, generateContent, toggleLike, getComments, createComment, upload } from '../controllers/postController.js'
import { authenticate } from '../middleware/auth.js'

const router = express.Router()

// 모든 라우트에 인증 미들웨어 적용
router.use(authenticate)

// 게시글 목록
router.get('/', getPosts)

// 게시글 생성
router.post('/', upload.single('image'), createPost)

// AI 콘텐츠 생성
router.post('/generate-content', generateContent)

// 좋아요 토글
router.post('/:postId/like', toggleLike)

// 댓글 가져오기
router.get('/:postId/comments', getComments)

// 댓글 작성
router.post('/:postId/comments', createComment)

export default router

