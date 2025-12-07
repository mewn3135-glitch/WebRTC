import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import '../styles/Login.css'

function Login() {
  const navigate = useNavigate()
  
  const [phoneNumber, setPhoneNumber] = useState('')
  const [verificationCode, setVerificationCode] = useState('')
  const [step, setStep] = useState(1) // 1: 전화번호, 2: 인증번호
  const [isCodeSent, setIsCodeSent] = useState(false)
  const [error, setError] = useState('')
  const [countdown, setCountdown] = useState(0)
  const [devCode, setDevCode] = useState('') // 개발 모드 인증번호

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '')
    setPhoneNumber(value)
    setError('')
  }

  const handleSendCode = async () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      setError('올바른 전화번호를 입력해주세요')
      return
    }

    setError('')
    try {
      console.log('인증번호 전송 요청:', phoneNumber)
      const response = await axios.post('/api/auth/send-verification', { phoneNumber })
      console.log('인증번호 전송 응답:', response.data)
      
      // 개발 모드: 인증번호 표시
      if (response.data.developmentCode) {
        setDevCode(response.data.developmentCode)
      }
      
      setIsCodeSent(true)
      setStep(2)
      setCountdown(180) // 3분
      setError('')
    } catch (err) {
      console.error('인증번호 전송 오류:', err)
      const errorMessage = err.response?.data?.message || err.message || '인증번호 전송에 실패했습니다'
      setError(errorMessage + ' (백엔드 서버가 실행 중인지 확인해주세요)')
    }
  }

  const handleLogin = async () => {
    if (!verificationCode || verificationCode.length !== 6) {
      setError('6자리 인증번호를 입력해주세요')
      return
    }

    setError('')
    try {
      console.log('로그인 요청:', { phoneNumber, code: verificationCode })
      const response = await axios.post('/api/auth/login', {
        phoneNumber,
        code: verificationCode
      })
      
      console.log('로그인 성공:', response.data)
      
      // 로그인 상태 저장
      localStorage.setItem('token', response.data.token)
      localStorage.setItem('userId', response.data.userId)
      if (response.data.user?.phoneNumber) {
        localStorage.setItem('phoneNumber', response.data.user.phoneNumber)
      }
      
      navigate('/home')
    } catch (err) {
      console.error('로그인 오류:', err)
      const errorMessage = err.response?.data?.message || err.message || '로그인에 실패했습니다'
      setError(errorMessage)
    }
  }

  const formatPhoneNumber = (value) => {
    if (value.length <= 3) return value
    if (value.length <= 7) return `${value.slice(0, 3)}-${value.slice(3)}`
    if (value.length <= 11) return `${value.slice(0, 3)}-${value.slice(3, 7)}-${value.slice(7)}`
    return value
  }

  // 생체인증 지원 확인 (선택적)
  const handleBiometricLogin = async () => {
    if ('credentials' in navigator) {
      try {
        const credential = await navigator.credentials.get({
          publicKey: {
            challenge: new Uint8Array(32),
            allowCredentials: [],
          }
        })
        // 생체인증 처리 (추후 구현)
      } catch (err) {
        console.error('생체인증 실패:', err)
      }
    }
  }

  return (
    <div className="login-container">
      <div className="login-content">
        <h1 className="login-title">로그인</h1>
        
        {step === 1 && (
          <div className="login-step">
            <p className="login-description">
              비밀번호 없이 전화번호로 로그인하세요
            </p>
            <input
              type="tel"
              className="senior-input"
              placeholder="전화번호를 입력하세요 (예: 010-1234-5678)"
              value={formatPhoneNumber(phoneNumber)}
              onChange={handlePhoneChange}
              maxLength={13}
            />
            {error && <p className="error-message">{error}</p>}
            <button
              className="senior-button senior-button-primary"
              onClick={handleSendCode}
            >
              인증번호 받기
            </button>
            <button
              className="back-button"
              onClick={() => navigate('/')}
            >
              뒤로 가기
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="login-step">
            <p className="login-description">
              문자로 받은 인증번호 6자리를 입력하세요
            </p>
            {devCode && (
              <div className="dev-code-notice">
                <p className="dev-code-label">개발 모드 인증번호:</p>
                <p className="dev-code-value">{devCode}</p>
                <p className="dev-code-hint">(실제 서비스에서는 문자로 전송됩니다)</p>
              </div>
            )}
            <input
              type="text"
              className="senior-input"
              placeholder="인증번호 6자리"
              value={verificationCode}
              onChange={(e) => {
                setVerificationCode(e.target.value.replace(/[^0-9]/g, '').slice(0, 6))
                setError('')
              }}
              maxLength={6}
            />
            {countdown > 0 && (
              <p className="countdown">
                {Math.floor(countdown / 60)}:{(countdown % 60).toString().padStart(2, '0')}
              </p>
            )}
            {error && <p className="error-message">{error}</p>}
            <button
              className="senior-button senior-button-primary"
              onClick={handleLogin}
            >
              로그인
            </button>
            <button
              className="back-button"
              onClick={() => {
                setStep(1)
                setVerificationCode('')
                setDevCode('')
                setError('')
              }}
            >
              뒤로 가기
            </button>
          </div>
        )}

        <div className="signup-link">
          <p>아직 회원이 아니신가요?</p>
          <button
            className="link-button"
            onClick={() => navigate('/signup')}
          >
            회원가입하기
          </button>
        </div>
      </div>
    </div>
  )
}

export default Login


