import { v4 as uuidv4 } from 'uuid'
import multer from 'multer'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// 인메모리 저장소 (실제로는 데이터베이스 사용)
const posts = []
const comments = []
const likes = []

// 파일 업로드 설정 (간단한 메모리 저장)
const storage = multer.memoryStorage()
export const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB 제한
})

// 게시글 목록 가져오기
export const getPosts = async (req, res) => {
  try {
    // 최신순으로 정렬
    const sortedPosts = [...posts].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    
    // 각 게시글에 좋아요 수와 댓글 수 추가
    const postsWithCounts = sortedPosts.map(post => {
      const postLikes = likes.filter(like => like.postId === post.id)
      const postComments = comments.filter(comment => comment.postId === post.id)
      
      return {
        ...post,
        likesCount: postLikes.length,
        commentsCount: postComments.length,
        liked: postLikes.some(like => like.userId === req.userId)
      }
    })

    res.json({ posts: postsWithCounts })
  } catch (error) {
    console.error('게시글 목록 가져오기 오류:', error)
    res.status(500).json({ message: '게시글을 불러오는데 실패했습니다' })
  }
}

// 게시글 생성
export const createPost = async (req, res) => {
  try {
    const { content, tone } = req.body
    const userId = req.userId || 'anonymous' // 인증 미들웨어에서 가져옴
    
    let imageUrl = null
    if (req.file) {
      // 실제로는 파일을 저장하고 URL을 반환
      // 개발 모드에서는 base64로 저장
      imageUrl = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`
    }

    const postId = uuidv4()
    const newPost = {
      id: postId,
      userId,
      content: content || '',
      imageUrl,
      tone: tone || 'friendly',
      authorName: '사용자', // 실제로는 사용자 정보에서 가져옴
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    posts.push(newPost)

    res.json({
      message: '게시글이 작성되었습니다',
      post: newPost
    })
  } catch (error) {
    console.error('게시글 작성 오류:', error)
    res.status(500).json({ message: '게시글 작성에 실패했습니다' })
  }
}

// AI 콘텐츠 생성
export const generateContent = async (req, res) => {
  try {
    const { text, imageUrl, tone = 'friendly' } = req.body

    // 개발 모드: 간단한 변환
    let generatedContent = text || ''

    if (tone === 'friendly') {
      generatedContent = transformToFriendlyTone(text)
    } else if (tone === 'cute') {
      generatedContent = transformToCuteTone(text)
    } else if (tone === 'grandchild') {
      generatedContent = transformToGrandchildTone(text)
    } else if (tone === 'friend') {
      generatedContent = transformToFriendTone(text)
    }

    res.json({
      content: generatedContent,
      tone
    })
  } catch (error) {
    console.error('AI 콘텐츠 생성 오류:', error)
    res.status(500).json({ message: '콘텐츠 생성에 실패했습니다' })
  }
}

// 말투 변환 함수들
function transformToFriendlyTone(text) {
  if (!text) return ''
  let transformed = text.trim()
  if (!transformed.endsWith('요') && !transformed.endsWith('다') && !transformed.endsWith('~')) {
    transformed += '요~'
  }
  return transformed
}

function transformToCuteTone(text) {
  if (!text) return ''
  let transformed = text.trim()
  transformed = transformed.replace(/\./g, '~')
  if (!transformed.endsWith('~') && !transformed.endsWith('요')) {
    transformed += '~'
  }
  return transformed
}

function transformToGrandchildTone(text) {
  if (!text) return ''
  let transformed = text.trim()
  transformed = '사랑하는 우리 손주야, ' + transformed
  if (!transformed.endsWith('.')) {
    transformed += '. 항상 건강하게 지내렴.'
  }
  return transformed
}

function transformToFriendTone(text) {
  if (!text) return ''
  let transformed = text.trim()
  transformed = '안녕하세요? ' + transformed
  if (!transformed.endsWith('.') && !transformed.endsWith('요')) {
    transformed += '. 잘 지내시나요?'
  }
  return transformed
}

// 좋아요 토글
export const toggleLike = async (req, res) => {
  try {
    const { postId } = req.params
    const userId = req.userId || 'anonymous'

    const existingLike = likes.find(like => like.postId === postId && like.userId === userId)

    if (existingLike) {
      // 좋아요 취소
      const index = likes.indexOf(existingLike)
      likes.splice(index, 1)
      res.json({ liked: false })
    } else {
      // 좋아요 추가
      likes.push({
        id: uuidv4(),
        postId,
        userId,
        createdAt: new Date().toISOString()
      })
      res.json({ liked: true })
    }
  } catch (error) {
    console.error('좋아요 오류:', error)
    res.status(500).json({ message: '좋아요 처리에 실패했습니다' })
  }
}

// 댓글 가져오기
export const getComments = async (req, res) => {
  try {
    const { postId } = req.params
    const postComments = comments
      .filter(comment => comment.postId === postId)
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))

    res.json({ comments: postComments })
  } catch (error) {
    console.error('댓글 가져오기 오류:', error)
    res.status(500).json({ message: '댓글을 불러오는데 실패했습니다' })
  }
}

// 댓글 작성
export const createComment = async (req, res) => {
  try {
    const { postId } = req.params
    const { content } = req.body
    const userId = req.userId || 'anonymous'

    const commentId = uuidv4()
    const newComment = {
      id: commentId,
      postId,
      userId,
      content,
      authorName: '사용자',
      createdAt: new Date().toISOString()
    }

    comments.push(newComment)

    res.json({
      message: '댓글이 작성되었습니다',
      comment: newComment
    })
  } catch (error) {
    console.error('댓글 작성 오류:', error)
    res.status(500).json({ message: '댓글 작성에 실패했습니다' })
  }
}

