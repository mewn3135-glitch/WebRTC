import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/FamilySignup.css'

function FamilySignup() {
  const navigate = useNavigate()
  
  const [seniorPhoneNumber, setSeniorPhoneNumber] = useState('')
  const [familyInfo, setFamilyInfo] = useState({
    name: '',
    phoneNumber: '',
    relationship: '자녀'
  })
  const [step, setStep] = useState(1) // 1: 시니어 전화번호, 2: 가족 정보
  const [error, setError] = useState('')

  const handleSeniorPhoneChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '')
    setSeniorPhoneNumber(value)
    setError('')
  }

  const handleFamilyInfoChange = (e) => {
    const { name, value } = e.target
    setFamilyInfo(prev => ({
      ...prev,
      [name]: value
    }))
    setError('')
  }

  const handleNext = () => {
    if (!seniorPhoneNumber || seniorPhoneNumber.length < 10) {
      setError('올바른 전화번호를 입력해주세요')
      return
    }
    setStep(2)
    setError('')
  }

  const handleComplete = async () => {
    if (!familyInfo.name || !familyInfo.phoneNumber) {
      setError('모든 정보를 입력해주세요')
      return
    }

    try {
      // 가족 계정 생성 및 연결 로직
      // QR 코드 생성 또는 시니어 계정 연결
      navigate('/family-setup-complete')
    } catch (err) {
      setError('설정에 실패했습니다')
    }
  }

  const formatPhoneNumber = (value) => {
    if (value.length <= 3) return value
    if (value.length <= 7) return `${value.slice(0, 3)}-${value.slice(3)}`
    if (value.length <= 11) return `${value.slice(0, 3)}-${value.slice(3, 7)}-${value.slice(7)}`
    return value
  }

  return (
    <div className="family-signup-container">
      <div className="family-signup-content">
        <h1 className="family-signup-title">가족이 대신 설정해주기</h1>
        
        {step === 1 && (
          <div className="family-signup-step">
            <p className="family-signup-description">
              시니어 분의 전화번호를 입력해주세요
            </p>
            <input
              type="tel"
              className="senior-input"
              placeholder="시니어 분의 전화번호 (예: 010-1234-5678)"
              value={formatPhoneNumber(seniorPhoneNumber)}
              onChange={handleSeniorPhoneChange}
              maxLength={13}
            />
            {error && <p className="error-message">{error}</p>}
            <button
              className="senior-button senior-button-primary"
              onClick={handleNext}
            >
              다음
            </button>
            <button
              className="back-button"
              onClick={() => navigate('/signup')}
            >
              뒤로 가기
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="family-signup-step">
            <p className="family-signup-description">
              가족 정보를 입력해주세요
            </p>
            <input
              type="text"
              className="senior-input"
              name="name"
              placeholder="이름"
              value={familyInfo.name}
              onChange={handleFamilyInfoChange}
            />
            <input
              type="tel"
              className="senior-input"
              name="phoneNumber"
              placeholder="전화번호 (예: 010-1234-5678)"
              value={formatPhoneNumber(familyInfo.phoneNumber)}
              onChange={(e) => {
                const value = e.target.value.replace(/[^0-9]/g, '')
                setFamilyInfo(prev => ({
                  ...prev,
                  phoneNumber: value
                }))
              }}
              maxLength={13}
            />
            <select
              className="senior-input"
              name="relationship"
              value={familyInfo.relationship}
              onChange={handleFamilyInfoChange}
            >
              <option value="자녀">자녀</option>
              <option value="배우자">배우자</option>
              <option value="보호자">보호자</option>
            </select>
            {error && <p className="error-message">{error}</p>}
            <button
              className="senior-button senior-button-primary"
              onClick={handleComplete}
            >
              설정 완료
            </button>
            <button
              className="back-button"
              onClick={() => {
                setStep(1)
                setError('')
              }}
            >
              뒤로 가기
            </button>
          </div>
        )}

        <div className="family-signup-info">
          <p>가족 계정으로 시니어 분의 계정을 관리하고 설정할 수 있습니다.</p>
        </div>
      </div>
    </div>
  )
}

export default FamilySignup


