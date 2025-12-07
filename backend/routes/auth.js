import express from 'express'
import { sendVerification, verifyCode, signup, login } from '../controllers/authController.js'

const router = express.Router()

// 인증번호 전송
router.post('/send-verification', sendVerification)

// 인증번호 확인
router.post('/verify-code', verifyCode)

// 회원가입
router.post('/signup', signup)

// 로그인
router.post('/login', login)

export default router


