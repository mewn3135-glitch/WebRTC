import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../utils/axios'
import Layout from '../components/Layout'
import '../styles/CreatePost.css'

function CreatePost() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  const recognitionRef = useRef(null)
  const [mode, setMode] = useState(null) // null, 'photo', 'voice', 'text'
  const [image, setImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [voiceText, setVoiceText] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [generatedContent, setGeneratedContent] = useState('')
  const [tone, setTone] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState('')

  const handlePhotoClick = () => {
    fileInputRef.current?.click()
  }

  const handleImageChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setImage(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result)
        setMode('photo')
      }
      reader.readAsDataURL(file)
    }
  }

  const handleVoiceClick = () => {
    if (!isRecording) {
      // 음성 인식 시작 (실제로는 Web Speech API 사용)
      setIsRecording(true)
      startVoiceRecognition()
    } else {
      stopVoiceRecognition()
    }
  }

  const startVoiceRecognition = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      const recognition = new SpeechRecognition()
      recognition.lang = 'ko-KR'
      recognition.continuous = true
      recognition.interimResults = true

      recognition.onresult = (event) => {
        let interimTranscript = ''
        let finalTranscript = ''

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript
          if (event.results[i].isFinal) {
            finalTranscript += transcript + ' '
          } else {
            interimTranscript += transcript
          }
        }

        setVoiceText(finalTranscript + interimTranscript)
      }

      recognition.onerror = (event) => {
        console.error('음성 인식 오류:', event.error)
        setIsRecording(false)
        setError('음성 인식을 사용할 수 없습니다')
        recognitionRef.current = null
      }

      recognition.onend = () => {
        setIsRecording(false)
        recognitionRef.current = null
      }

      recognitionRef.current = recognition
      recognition.start()
    } else {
      setError('브라우저가 음성 인식을 지원하지 않습니다. 대신 텍스트를 입력할 수 있습니다.')
      setIsRecording(false)
      // 음성 인식이 지원되지 않으면 텍스트 입력 모드로
      const text = prompt('말로 입력할 내용을 텍스트로 입력해주세요:')
      if (text) {
        setVoiceText(text)
        setMode('voice')
        generateAIContent(text)
      }
    }
  }

  const stopVoiceRecognition = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
      recognitionRef.current = null
    }
    setIsRecording(false)
    if (voiceText) {
      setMode('voice')
      generateAIContent(voiceText)
    }
  }

  const generateAIContent = async (inputText) => {
    setIsGenerating(true)
    setError('')

    try {
      // AI 콘텐츠 생성 API 호출
      const response = await api.post('/posts/generate-content', {
        text: inputText,
        imageUrl: imagePreview,
        tone: tone || 'friendly'
      })

      setGeneratedContent(response.data.content)
      setTone(response.data.tone)
    } catch (err) {
      console.error('AI 콘텐츠 생성 오류:', err)
      // 개발 모드: 간단한 변환
      const transformed = transformToFriendlyTone(inputText)
      setGeneratedContent(transformed)
      setTone('friendly')
    } finally {
      setIsGenerating(false)
    }
  }

  // 개발 모드: 간단한 말투 변환
  const transformToFriendlyTone = (text) => {
    if (!text) return ''
    // 간단한 예시 변환
    let transformed = text.trim()
    if (!transformed.endsWith('요') && !transformed.endsWith('다') && !transformed.endsWith('~')) {
      transformed += '요~'
    }
    return transformed
  }

  const handleToneChange = (selectedTone) => {
    setTone(selectedTone)
    if (mode === 'voice' && voiceText) {
      generateAIContent(voiceText)
    }
  }

  const handlePost = async () => {
    if (!generatedContent && !imagePreview) {
      setError('내용을 입력하거나 사진을 선택해주세요')
      return
    }

    try {
      const formData = new FormData()
      if (image) {
        formData.append('image', image)
      }
      formData.append('content', generatedContent || voiceText)
      formData.append('tone', tone)

      await api.post('/posts', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })

      navigate('/home')
    } catch (err) {
      console.error('게시글 업로드 오류:', err)
      setError('게시글 업로드에 실패했습니다')
    }
  }

  const handleCancel = () => {
    if (window.confirm('작성 중인 내용이 사라집니다. 정말 취소하시겠습니까?')) {
      navigate('/home')
    }
  }

  const tones = [
    { id: 'friendly', label: '온화한 말투', emoji: '😊' },
    { id: 'cute', label: '귀여운 말투', emoji: '🥰' },
    { id: 'grandchild', label: '손주에게 편지', emoji: '💌' },
    { id: 'friend', label: '친구에게 안부', emoji: '👋' }
  ]

  return (
    <Layout>
      <div className="create-post-container">
        <div className="create-post-header">
          <button className="cancel-button" onClick={handleCancel}>
            취소
          </button>
          <h1 className="create-post-title">글쓰기</h1>
          <button 
            className="post-button"
            onClick={handlePost}
            disabled={!generatedContent && !imagePreview}
          >
            올리기
          </button>
        </div>

        <div className="create-post-content">
          {!mode ? (
            <div className="upload-modes">
              <p className="mode-title">어떻게 올리시겠어요?</p>
              
              <button
                className="mode-button photo-button"
                onClick={handlePhotoClick}
              >
                <span className="mode-icon">📸</span>
                <span className="mode-label">사진 찍기</span>
              </button>

              <button
                className="mode-button voice-button"
                onClick={handleVoiceClick}
              >
                <span className="mode-icon">🎤</span>
                <span className="mode-label">말로 올리기</span>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleImageChange}
                style={{ display: 'none' }}
              />
            </div>
          ) : (
            <div className="post-editor">
              {imagePreview && (
                <div className="image-preview">
                  <img src={imagePreview} alt="미리보기" />
                  <button
                    className="remove-image-button"
                    onClick={() => {
                      setImage(null)
                      setImagePreview(null)
                      setMode(null)
                    }}
                  >
                    ✕
                  </button>
                </div>
              )}

              {mode === 'voice' && (
                <div className="voice-input">
                  <div className="recording-status">
                    {isRecording ? (
                      <div className="recording-indicator">
                        <span className="recording-dot"></span>
                        <span>말씀해주세요...</span>
                      </div>
                    ) : (
                      <p className="voice-text">{voiceText || '말로 올리기를 시작하세요'}</p>
                    )}
                  </div>
                  <button
                    className={`record-button ${isRecording ? 'recording' : ''}`}
                    onClick={handleVoiceClick}
                  >
                    {isRecording ? '⏹️ 녹음 중지' : '🎤 다시 녹음'}
                  </button>
                </div>
              )}

              {isGenerating && (
                <div className="generating">
                  <p>AI가 글을 정리하고 있어요...</p>
                </div>
              )}

              {generatedContent && (
                <div className="generated-content">
                  <p className="content-label">이런 글 어때요?</p>
                  <div className="tone-selector">
                    {tones.map(t => (
                      <button
                        key={t.id}
                        className={`tone-button ${tone === t.id ? 'active' : ''}`}
                        onClick={() => handleToneChange(t.id)}
                      >
                        <span>{t.emoji}</span>
                        <span>{t.label}</span>
                      </button>
                    ))}
                  </div>
                  <div className="content-preview">
                    <p>{generatedContent}</p>
                  </div>
                  <button
                    className="edit-button"
                    onClick={() => {
                      const newText = prompt('글을 수정하세요:', generatedContent)
                      if (newText) {
                        setGeneratedContent(newText)
                      }
                    }}
                  >
                    수정하기
                  </button>
                </div>
              )}

              {!generatedContent && !isGenerating && mode === 'photo' && imagePreview && (
                <button
                  className="generate-button"
                  onClick={() => generateAIContent('')}
                >
                  AI가 글 제안하기
                </button>
              )}
            </div>
          )}

          {error && <p className="error-message">{error}</p>}
        </div>
      </div>
    </Layout>
  )
}

export default CreatePost

