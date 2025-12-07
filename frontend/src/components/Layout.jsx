import { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import BottomNav from './BottomNav'
import '../styles/Layout.css'

function Layout({ children, showBottomNav = true }) {
  const navigate = useNavigate()
  const location = useLocation()
  const token = localStorage.getItem('token')

  useEffect(() => {
    // 로그인이 필요한 페이지인지 확인
    const publicPaths = ['/', '/login', '/signup', '/family-signup']
    const isPublicPath = publicPaths.includes(location.pathname)

    if (!token && !isPublicPath) {
      navigate('/login')
    }
  }, [token, location.pathname, navigate])

  // 로그인이 필요한 페이지에서 토큰이 없으면 null 반환
  const publicPaths = ['/', '/login', '/signup', '/family-signup']
  const isPublicPath = publicPaths.includes(location.pathname)
  if (!token && !isPublicPath) {
    return null
  }

  return (
    <div className="layout-container">
      <div className={`page-content ${showBottomNav ? 'page-with-bottom-nav' : ''}`}>
        {children}
      </div>
      {showBottomNav && token && <BottomNav />}
    </div>
  )
}

export default Layout

