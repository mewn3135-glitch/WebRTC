import jwt from 'jsonwebtoken'
import { v4 as uuidv4 } from 'uuid'

// 인메모리 저장소 (실제로는 데이터베이스 사용)
const users = []
const verificationCodes = new Map() // 전화번호 -> { code, expiresAt }

// 인증번호 생성 및 저장 (6자리)
function generateVerificationCode() {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

// 인증번호 전송
export const sendVerification = async (req, res) => {
  try {
    const { phoneNumber } = req.body

    if (!phoneNumber || phoneNumber.length < 10) {
      return res.status(400).json({ message: '올바른 전화번호를 입력해주세요' })
    }

    // 인증번호 생성
    const code = generateVerificationCode()
    const expiresAt = Date.now() + 3 * 60 * 1000 // 3분 후 만료

    // 저장 (실제로는 SMS 서비스로 전송)
    verificationCodes.set(phoneNumber, { code, expiresAt })

    console.log(`[개발 모드] 전화번호 ${phoneNumber}로 인증번호 전송: ${code}`)

    res.json({ 
      message: '인증번호가 전송되었습니다',
      // 개발 모드에서는 인증번호를 반환 (실제 서비스에서는 제거)
      developmentCode: code
    })
  } catch (error) {
    console.error('인증번호 전송 오류:', error)
    res.status(500).json({ message: '인증번호 전송에 실패했습니다' })
  }
}

// 인증번호 확인
export const verifyCode = async (req, res) => {
  try {
    const { phoneNumber, code } = req.body

    if (!phoneNumber || !code) {
      return res.status(400).json({ message: '전화번호와 인증번호를 입력해주세요' })
    }

    const storedData = verificationCodes.get(phoneNumber)

    if (!storedData) {
      return res.status(400).json({ message: '인증번호를 먼저 요청해주세요' })
    }

    if (Date.now() > storedData.expiresAt) {
      verificationCodes.delete(phoneNumber)
      return res.status(400).json({ message: '인증번호가 만료되었습니다' })
    }

    if (storedData.code !== code) {
      return res.status(400).json({ message: '인증번호가 올바르지 않습니다' })
    }

    // 인증 성공 (인증번호는 계속 유지하여 회원가입/로그인 시에도 사용)
    res.json({ message: '인증번호가 확인되었습니다' })
  } catch (error) {
    console.error('인증번호 확인 오류:', error)
    res.status(500).json({ message: '인증번호 확인에 실패했습니다' })
  }
}

// JWT 토큰 생성
function generateToken(userId) {
  return jwt.sign({ userId }, process.env.JWT_SECRET || 'your-secret-key', {
    expiresIn: '30d'
  })
}

// 자동 생성 프로필 정보 생성
function generateAutoProfile(phoneNumber) {
  const lastDigits = phoneNumber.slice(-4)
  return {
    name: `사용자${lastDigits}`,
    nickname: `사용자${lastDigits}`,
    profileImage: null // 기본 이미지 URL
  }
}

// 회원가입
export const signup = async (req, res) => {
  try {
    const { phoneNumber, mode } = req.body

    if (!phoneNumber) {
      return res.status(400).json({ message: '전화번호를 입력해주세요' })
    }

    // 인증번호가 확인되었는지 체크
    const storedData = verificationCodes.get(phoneNumber)
    if (!storedData) {
      return res.status(400).json({ message: '인증번호를 먼저 확인해주세요' })
    }

    // 이미 가입된 사용자인지 확인
    const existingUser = users.find(u => u.phoneNumber === phoneNumber)
    if (existingUser) {
      return res.status(400).json({ message: '이미 가입된 전화번호입니다' })
    }

    // 사용자 생성
    const userId = uuidv4()
    const autoProfile = generateAutoProfile(phoneNumber)
    
    const newUser = {
      id: userId,
      phoneNumber,
      mode: mode || 'senior',
      ...autoProfile,
      createdAt: new Date().toISOString()
    }

    users.push(newUser)

    // 인증번호 삭제
    verificationCodes.delete(phoneNumber)

    // 토큰 생성
    const token = generateToken(userId)

    res.json({
      message: '회원가입이 완료되었습니다',
      token,
      userId,
      user: {
        id: userId,
        phoneNumber,
        name: autoProfile.name,
        mode
      }
    })
  } catch (error) {
    console.error('회원가입 오류:', error)
    res.status(500).json({ message: '회원가입에 실패했습니다' })
  }
}

// 로그인
export const login = async (req, res) => {
  try {
    const { phoneNumber, code } = req.body

    if (!phoneNumber) {
      return res.status(400).json({ message: '전화번호를 입력해주세요' })
    }

    // 인증번호 확인
    const storedData = verificationCodes.get(phoneNumber)
    if (!storedData) {
      return res.status(400).json({ message: '인증번호를 먼저 요청해주세요' })
    }

    if (Date.now() > storedData.expiresAt) {
      verificationCodes.delete(phoneNumber)
      return res.status(400).json({ message: '인증번호가 만료되었습니다' })
    }

    if (storedData.code !== code) {
      return res.status(400).json({ message: '인증번호가 올바르지 않습니다' })
    }

    // 사용자 찾기
    const user = users.find(u => u.phoneNumber === phoneNumber)
    if (!user) {
      return res.status(404).json({ message: '가입되지 않은 전화번호입니다' })
    }

    // 인증번호 삭제
    verificationCodes.delete(phoneNumber)

    // 토큰 생성
    const token = generateToken(user.id)

    res.json({
      message: '로그인 성공',
      token,
      userId: user.id,
      user: {
        id: user.id,
        phoneNumber: user.phoneNumber,
        name: user.name,
        mode: user.mode
      }
    })
  } catch (error) {
    console.error('로그인 오류:', error)
    res.status(500).json({ message: '로그인에 실패했습니다' })
  }
}


