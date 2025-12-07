import { useNavigate } from 'react-router-dom'
import '../styles/Onboarding.css'

function Onboarding() {
  const navigate = useNavigate()

  const handleSimpleStart = () => {
    // 시니어 모드로 회원가입
    navigate('/signup?mode=senior')
  }

  const handleNormalStart = () => {
    // 일반 모드로 회원가입
    navigate('/signup?mode=normal')
  }

  const handleLogin = () => {
    navigate('/login')
  }

  return (
    <div className="onboarding-container">
      <div className="onboarding-content">
        <h1 className="onboarding-title">환영합니다! 👋</h1>
        <p className="onboarding-subtitle">어떻게 시작하시겠어요?</p>
        
        <div className="onboarding-buttons">
          <button 
            className="senior-button senior-button-primary"
            onClick={handleSimpleStart}
          >
            👉 간단하게 시작하기
          </button>
          
          <button 
            className="senior-button senior-button-secondary"
            onClick={handleNormalStart}
          >
            👉 일반 방식으로 시작하기
          </button>
        </div>

        <div className="onboarding-login-link">
          <p>이미 회원이신가요?</p>
          <button 
            className="link-button"
            onClick={handleLogin}
          >
            로그인하기
          </button>
        </div>
      </div>
    </div>
  )
}

export default Onboarding

