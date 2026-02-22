import { useState } from 'react'
import './ApiKeySettings.css'

export default function ApiKeySettings({ onClose }) {
  const [key, setKey] = useState(localStorage.getItem('anthropic_api_key') || '')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    const trimmed = key.trim()
    if (trimmed) {
      localStorage.setItem('anthropic_api_key', trimmed)
    } else {
      localStorage.removeItem('anthropic_api_key')
    }
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleClear = () => {
    localStorage.removeItem('anthropic_api_key')
    setKey('')
    setSaved(false)
  }

  return (
    <div className="settings-panel">
      <div className="settings-header">
        <h3>API Key</h3>
        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
      <p className="settings-info">
        Your key is stored only in this browser. It is never sent anywhere except directly to Anthropic's API.
      </p>
      <div className="key-input-row">
        <input
          type="password"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="sk-ant-..."
          className="key-input"
        />
        <button className="save-btn" onClick={handleSave}>Save</button>
        {key && <button className="clear-btn" onClick={handleClear}>Clear</button>}
      </div>
      {saved && <p className="saved-msg">Saved!</p>}
      <p className="settings-help">
        Get your key at{' '}
        <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener noreferrer">
          console.anthropic.com
        </a>
      </p>
    </div>
  )
}
