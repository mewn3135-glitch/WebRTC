import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import axios from 'axios'
import '../styles/Signup.css'

function Signup() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const mode = searchParams.get('mode') || 'senior'
  
  const [phoneNumber, setPhoneNumber] = useState('')
  const [verificationCode, setVerificationCode] = useState('')
  const [step, setStep] = useState(1) // 1: 전화번호, 2: 인증번호, 3: 약관
  const [isCodeSent, setIsCodeSent] = useState(false)
  const [termsAgreed, setTermsAgreed] = useState(false)
  const [error, setError] = useState('')
  const [countdown, setCountdown] = useState(0)
  const [devCode, setDevCode] = useState('') // 개발 모드 인증번호

  // 카운트다운 타이머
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

  const handleVerifyCode = async () => {
    if (!verificationCode || verificationCode.length !== 6) {
      setError('6자리 인증번호를 입력해주세요')
      return
    }

    try {
      await axios.post('/api/auth/verify-code', { 
        phoneNumber, 
        code: verificationCode 
      })
      setStep(3)
      setError('')
    } catch (err) {
      setError(err.response?.data?.message || '인증번호가 올바르지 않습니다')
    }
  }

  const handleCompleteSignup = async () => {
    if (!termsAgreed) {
      setError('약관에 동의해주세요')
      return
    }

    try {
      const response = await axios.post('/api/auth/signup', {
        phoneNumber,
        mode: mode === 'senior' ? 'senior' : 'normal'
      })
      
      // 로그인 상태 저장 (토큰 등)
      localStorage.setItem('token', response.data.token)
      localStorage.setItem('userId', response.data.userId)
      // 전화번호 저장
      if (response.data.user?.phoneNumber) {
        localStorage.setItem('phoneNumber', response.data.user.phoneNumber)
      } else {
        localStorage.setItem('phoneNumber', phoneNumber)
      }
      
      navigate('/home')
    } catch (err) {
      setError(err.response?.data?.message || '회원가입에 실패했습니다')
    }
  }

  const formatPhoneNumber = (value) => {
    if (value.length <= 3) return value
    if (value.length <= 7) return `${value.slice(0, 3)}-${value.slice(3)}`
    if (value.length <= 11) return `${value.slice(0, 3)}-${value.slice(3, 7)}-${value.slice(7)}`
    return value
  }

  return (
    <div className="signup-container">
      <div className="signup-content">
        <h1 className="signup-title">회원가입</h1>
        
        {step === 1 && (
          <div className="signup-step">
            <p className="signup-description">
              전화번호만 입력하면 시작할 수 있습니다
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
          <div className="signup-step">
            <p className="signup-description">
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
              onClick={handleVerifyCode}
            >
              확인
            </button>
            <button
              className="back-button"
              onClick={() => {
                setStep(1)
                setVerificationCode('')
                setError('')
              }}
            >
              뒤로 가기
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="signup-step">
            <p className="signup-description">
              약관에 동의해주세요
            </p>
            <div className="terms-container">
              <label className="terms-checkbox">
                <input
                  type="checkbox"
                  checked={termsAgreed}
                  onChange={(e) => setTermsAgreed(e.target.checked)}
                />
                <span>모두 동의합니다</span>
              </label>
            </div>
            {error && <p className="error-message">{error}</p>}
            <button
              className="senior-button senior-button-primary"
              onClick={handleCompleteSignup}
              disabled={!termsAgreed}
            >
              가입 완료
            </button>
          </div>
        )}

        {mode === 'senior' && (
          <div className="family-mode-link">
            <button
              className="link-button"
              onClick={() => navigate('/family-signup')}
            >
              가족이 대신 설정해주기
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Signup


