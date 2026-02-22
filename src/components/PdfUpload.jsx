import { useState, useRef } from 'react'
import * as pdfjsLib from 'pdfjs-dist'
import './PdfUpload.css'

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.mjs',
  import.meta.url
).toString()

export default function PdfUpload({ onTextExtracted }) {
  const [dragging, setDragging] = useState(false)
  const [fileName, setFileName] = useState('')
  const [extracting, setExtracting] = useState(false)
  const fileInputRef = useRef(null)

  const extractText = async (file) => {
    setExtracting(true)
    setFileName(file.name)
    try {
      const arrayBuffer = await file.arrayBuffer()
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
      let fullText = ''

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i)
        const content = await page.getTextContent()
        const pageText = content.items.map((item) => item.str).join(' ')
        fullText += pageText + '\n\n'
      }

      onTextExtracted(fullText.trim())
    } catch (err) {
      console.error('PDF extraction error:', err)
      onTextExtracted('')
      setFileName('')
      alert('Could not read that PDF. Please try a different file.')
    } finally {
      setExtracting(false)
    }
  }

  const handleFile = (file) => {
    if (file && file.type === 'application/pdf') {
      extractText(file)
    } else {
      alert('Please upload a PDF file.')
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    handleFile(file)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    setDragging(true)
  }

  const handleDragLeave = () => {
    setDragging(false)
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleInputChange = (e) => {
    const file = e.target.files[0]
    if (file) handleFile(file)
  }

  return (
    <div
      className={`pdf-upload ${dragging ? 'dragging' : ''} ${fileName ? 'has-file' : ''}`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={handleClick}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf"
        onChange={handleInputChange}
        hidden
      />
      {extracting ? (
        <p className="upload-text">Reading PDF...</p>
      ) : fileName ? (
        <p className="upload-text">{fileName} — Click or drop to replace</p>
      ) : (
        <p className="upload-text">
          Drop a lesson PDF here, or click to browse
        </p>
      )}
    </div>
  )
}
