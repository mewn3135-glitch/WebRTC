import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../utils/axios";
import Layout from "../components/Layout";
import "../styles/PostDetail.css";

function PostDetail() {
  const navigate = useNavigate();
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    fetchPostAndComments();
  }, [postId, navigate]);

  const fetchPostAndComments = async () => {
    try {
      // 게시글 정보는 피드에서 가져오거나 별도 API 필요
      // 여기서는 간단하게 구현
      const [postsResponse, commentsResponse] = await Promise.all([
        api.get("/posts"),
        api.get(`/posts/${postId}/comments`),
      ]);

      const foundPost = postsResponse.data.posts?.find((p) => p.id === postId);
      if (foundPost) {
        setPost(foundPost);
      }

      setComments(commentsResponse.data.comments || []);
    } catch (err) {
      console.error("데이터 불러오기 오류:", err);
      setError("게시글을 불러올 수 없습니다");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const response = await api.post(`/posts/${postId}/comments`, {
        content: newComment.trim(),
      });

      setComments([...comments, response.data.comment]);
      setNewComment("");

      // 게시글의 댓글 수 업데이트
      if (post) {
        setPost({ ...post, commentsCount: (post.commentsCount || 0) + 1 });
      }
    } catch (err) {
      console.error("댓글 작성 오류:", err);
      setError("댓글 작성에 실패했습니다");
    }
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
      <Layout showBottomNav={false}>
        <div className="post-detail-container">
          <div className="post-detail-loading">
            <p>로딩 중...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (!post) {
    return (
      <Layout showBottomNav={false}>
        <div className="post-detail-container">
          <div className="post-detail-error">
            <p>게시글을 찾을 수 없습니다</p>
            <button className="back-button" onClick={() => navigate("/home")}>
              홈으로 돌아가기
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout showBottomNav={false}>
      <div className="post-detail-container">
        <div className="post-detail-header">
          <button className="back-button" onClick={() => navigate("/home")}>
            ← 뒤로
          </button>
          <h1 className="post-detail-title">댓글</h1>
          <div></div>
        </div>

        {/* 게시글 내용 */}
        <div className="post-detail-post">
          <div className="post-detail-author">
            <span className="author-name">{post.authorName || "익명"}</span>
            <span className="post-time">{formatDate(post.createdAt)}</span>
          </div>

          {post.content && (
            <div className="post-detail-content">
              <p>{post.content}</p>
            </div>
          )}

          {post.imageUrl && (
            <div className="post-detail-image">
              <img src={post.imageUrl} alt="게시글 이미지" />
            </div>
          )}
        </div>

        {/* 댓글 입력 */}
        <form className="comment-form" onSubmit={handleSubmitComment}>
          <div className="comment-input-wrapper">
            <input
              type="text"
              className="comment-input senior-input"
              placeholder="댓글을 입력하세요..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              maxLength={200}
            />
            <button
              type="submit"
              className="comment-submit-button"
              disabled={!newComment.trim()}
            >
              등록
            </button>
          </div>
        </form>

        {/* 댓글 목록 */}
        <div className="comments-section">
          <h2 className="comments-title">댓글 {comments.length}개</h2>

          {error && <p className="error-message">{error}</p>}

          <div className="comments-list">
            {comments.length === 0 ? (
              <div className="comments-empty">
                <p>아직 댓글이 없습니다</p>
                <p className="empty-hint">첫 번째 댓글을 작성해보세요!</p>
              </div>
            ) : (
              comments.map((comment) => (
                <div key={comment.id} className="comment-item">
                  <div className="comment-author">
                    <span className="comment-author-name">
                      {comment.authorName || "익명"}
                    </span>
                    <span className="comment-time">
                      {formatDate(comment.createdAt)}
                    </span>
                  </div>
                  <div className="comment-content">
                    <p>{comment.content}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default PostDetail;
