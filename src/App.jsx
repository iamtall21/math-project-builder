import { useState } from 'react'
import PdfUpload from './components/PdfUpload'
import ApiKeySettings from './components/ApiKeySettings'
import ProjectIdeas from './components/ProjectIdeas'
import { analyzeLessonAndGenerateProjects } from './utils/claude'
import './App.css'

function App() {
  const [lessonText, setLessonText] = useState('')
  const [projects, setProjects] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showSettings, setShowSettings] = useState(false)

  const handlePdfExtracted = (text) => {
    setLessonText(text)
    setProjects(null)
    setError('')
  }

  const handleGenerate = async () => {
    const apiKey = localStorage.getItem('anthropic_api_key')
    if (!apiKey) {
      setShowSettings(true)
      setError('Please add your API key first.')
      return
    }
    if (!lessonText.trim()) {
      setError('Please upload a lesson PDF first.')
      return
    }

    setLoading(true)
    setError('')
    setProjects(null)

    try {
      const result = await analyzeLessonAndGenerateProjects(apiKey, lessonText)
      setProjects(result)
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>Math Project Builder</h1>
          <p className="subtitle">Turn math lessons into hands-on projects</p>
        </div>
        <button
          className="settings-btn"
          onClick={() => setShowSettings(!showSettings)}
          title="API Key Settings"
        >
          Settings
        </button>
      </header>

      {showSettings && (
        <ApiKeySettings onClose={() => setShowSettings(false)} />
      )}

      <main>
        <section className="upload-section">
          <h2>1. Upload the Lesson</h2>
          <PdfUpload onTextExtracted={handlePdfExtracted} />
          {lessonText && (
            <div className="lesson-preview">
              <p className="preview-label">Lesson loaded — {lessonText.length} characters extracted</p>
            </div>
          )}
        </section>

        <section className="generate-section">
          <h2>2. Generate Project Ideas</h2>
          <button
            className="generate-btn"
            onClick={handleGenerate}
            disabled={loading || !lessonText}
          >
            {loading ? 'Thinking up projects...' : 'Generate Project Ideas'}
          </button>
          {error && <p className="error">{error}</p>}
        </section>

        {projects && (
          <section className="results-section">
            <h2>3. Pick a Project</h2>
            <ProjectIdeas projects={projects} />
          </section>
        )}
      </main>
    </div>
  )
}

export default App
