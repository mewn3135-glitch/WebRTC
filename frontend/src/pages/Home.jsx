import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/Home.css'

function Home() {
  const navigate = useNavigate()
  const [userInfo, setUserInfo] = useState(null)

  useEffect(() => {
    // 로그인 상태 확인
    const token = localStorage.getItem('token')
    const userId = localStorage.getItem('userId')
    
    if (!token || !userId) {
      // 로그인되지 않은 경우 로그인 페이지로
      navigate('/login')
      return
    }

    // 사용자 정보 가져오기 (간단한 버전)
    setUserInfo({
      userId,
      phoneNumber: localStorage.getItem('phoneNumber') || '전화번호 없음'
    })
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userId')
    localStorage.removeItem('phoneNumber')
    navigate('/')
  }

  if (!userInfo) {
    return (
      <div className="home-container">
        <div className="home-content">
          <p>로딩 중...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="home-container">
      <div className="home-content">
        <div className="home-header">
          <h1 className="home-title">홈</h1>
          <button 
            className="logout-button"
            onClick={handleLogout}
          >
            로그아웃
          </button>
        </div>
        
        <div className="welcome-section">
          <p className="welcome-text">환영합니다! 👋</p>
          <p className="user-info">전화번호: {userInfo.phoneNumber}</p>
        </div>

        <div className="home-menu">
          <p className="menu-title">메뉴</p>
          <div className="menu-items">
            <button 
              className="menu-button"
              onClick={() => alert('기능 준비 중입니다')}
            >
              📝 글쓰기
            </button>
            <button 
              className="menu-button"
              onClick={() => alert('기능 준비 중입니다')}
            >
              📸 사진 올리기
            </button>
            <button 
              className="menu-button"
              onClick={() => alert('기능 준비 중입니다')}
            >
              🎤 말로 올리기
            </button>
            <button 
              className="menu-button"
              onClick={() => alert('기능 준비 중입니다')}
            >
              👥 친구소식
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home

