import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/axios";
import Layout from "../components/Layout";
import "../styles/Feed.css";

function Feed() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
      navigate("/login");
      return;
    }

    setUserInfo({
      userId,
      phoneNumber: localStorage.getItem("phoneNumber") || "전화번호 없음",
    });

    fetchPosts();
  }, [navigate]);

  const fetchPosts = async () => {
    try {
      const response = await api.get("/posts");
      setPosts(response.data.posts || []);
    } catch (err) {
      console.error("게시글 불러오기 오류:", err);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (postId) => {
    try {
      const response = await api.post(`/posts/${postId}/like`);
      // 좋아요 상태 업데이트
      setPosts(
        posts.map((post) =>
          post.id === postId
            ? {
                ...post,
                liked: !post.liked,
                likesCount: response.data.liked
                  ? post.likesCount + 1
                  : post.likesCount - 1,
              }
            : post
        )
      );
    } catch (err) {
      console.error("좋아요 오류:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("phoneNumber");
    navigate("/login");
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "방금 전";
    if (minutes < 60) return `${minutes}분 전`;
    if (hours < 24) return `${hours}시간 전`;
    if (days < 7) return `${days}일 전`;
    return date.toLocaleDateString("ko-KR");
  };

  if (loading) {
    return (
      <Layout>
        <div className="feed-container">
          <div className="feed-loading">
            <p>로딩 중...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="feed-container">
        <div className="feed-header">
          <h1 className="feed-title">홈</h1>
          <button
            className="logout-button"
            onClick={handleLogout}
            title="로그아웃"
          >
            로그아웃
          </button>
        </div>

        <div className="feed-posts">
          {posts.length === 0 ? (
            <div className="feed-empty">
              <p className="empty-text">아직 게시글이 없습니다</p>
              <p className="empty-hint">첫 번째 게시글을 작성해보세요!</p>
            </div>
          ) : (
            posts.map((post) => (
              <div key={post.id} className="post-card">
                <div className="post-header">
                  <div className="post-author">
                    <span className="author-name">
                      {post.authorName || "익명"}
                    </span>
                    <span className="post-time">
                      {formatDate(post.createdAt)}
                    </span>
                  </div>
                </div>

                {post.content && (
                  <div className="post-content">
                    <p>{post.content}</p>
                  </div>
                )}

                {post.imageUrl && (
                  <div className="post-image">
                    <img src={post.imageUrl} alt="게시글 이미지" />
                  </div>
                )}

                <div className="post-actions">
                  <button
                    className={`action-button like-button ${
                      post.liked ? "liked" : ""
                    }`}
                    onClick={() => handleLike(post.id)}
                  >
                    <span className="action-icon">
                      {post.liked ? "❤️" : "🤍"}
                    </span>
                    <span className="action-count">{post.likesCount || 0}</span>
                  </button>
                  <button
                    className="action-button comment-button"
                    onClick={() => navigate(`/post/${post.id}`)}
                  >
                    <span className="action-icon">💬</span>
                    <span className="action-count">
                      {post.commentsCount || 0}
                    </span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}

export default Feed;
