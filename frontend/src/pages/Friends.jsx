import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import '../styles/Friends.css'

function Friends() {
  const [friends, setFriends] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 친구 목록 가져오기 (추후 API 연동)
    setTimeout(() => {
      setFriends([])
      setLoading(false)
    }, 500)
  }, [])

  if (loading) {
    return (
      <Layout>
        <div className="friends-container">
          <div className="friends-loading">
            <p>로딩 중...</p>
          </div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="friends-container">
        <div className="friends-header">
          <h1 className="friends-title">친구소식</h1>
        </div>

        <div className="friends-content">
          {friends.length === 0 ? (
            <div className="friends-empty">
              <p className="empty-text">아직 친구가 없습니다</p>
              <p className="empty-hint">친구를 추가하여 소식을 받아보세요!</p>
            </div>
          ) : (
            <div className="friends-list">
              {/* 친구 목록 표시 */}
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}

export default Friends

