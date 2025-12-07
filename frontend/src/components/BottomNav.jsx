import { useNavigate, useLocation } from 'react-router-dom'
import '../styles/BottomNav.css'

function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()

  const isActive = (path) => {
    return location.pathname === path
  }

  return (
    <nav className="bottom-nav">
      <button
        className={`nav-item ${isActive('/home') ? 'active' : ''}`}
        onClick={() => navigate('/home')}
      >
        <span className="nav-icon">🏠</span>
        <span className="nav-label">홈</span>
      </button>
      
      <button
        className={`nav-item ${isActive('/create-post') ? 'active' : ''}`}
        onClick={() => navigate('/create-post')}
      >
        <span className="nav-icon">✏️</span>
        <span className="nav-label">글쓰기</span>
      </button>
      
      <button
        className={`nav-item ${isActive('/friends') ? 'active' : ''}`}
        onClick={() => navigate('/friends')}
      >
        <span className="nav-icon">👥</span>
        <span className="nav-label">친구소식</span>
      </button>
    </nav>
  )
}

export default BottomNav

