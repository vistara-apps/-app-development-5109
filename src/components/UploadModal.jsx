import React, { useState } from 'react'
import { X, Upload, FileAudio, FileVideo, FileText, Loader } from 'lucide-react'
import { useData } from '../contexts/DataContext'

export default function UploadModal({ onClose }) {
  const { processMeeting, isProcessing } = useData()
  const [uploadType, setUploadType] = useState('file') // 'file' or 'transcript'
  const [file, setFile] = useState(null)
  const [transcript, setTranscript] = useState('')
  const [metadata, setMetadata] = useState({
    title: '',
    participants: '',
    date: new Date().toISOString().split('T')[0],
    platform: 'upload'
  })

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]
    if (selectedFile) {
      setFile(selectedFile)
      if (!metadata.title) {
        setMetadata(prev => ({ 
          ...prev, 
          title: selectedFile.name.replace(/\.[^/.]+$/, '') 
        }))
      }
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      const meetingData = {
        title: metadata.title || (uploadType === 'file' ? file?.name : 'Transcript Upload'),
        date: new Date(metadata.date).toISOString(),
        platform: metadata.platform,
        participants: metadata.participants.split(',').map(p => p.trim()).filter(Boolean),
        duration: 1800, // Default 30 minutes
        transcriptText: uploadType === 'transcript' ? transcript : 'Processing audio...'
      }
      
      await processMessage(meetingData)
      onClose()
    } catch (error) {
      console.error('Upload failed:', error)
    }
  }

  const getFileIcon = (fileName) => {
    if (!fileName) return FileAudio
    const ext = fileName.split('.').pop()?.toLowerCase()
    if (['mp4', 'mov', 'avi', 'mkv'].includes(ext)) return FileVideo
    if (['mp3', 'wav', 'm4a', 'aac'].includes(ext)) return FileAudio
    return FileText
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg border border-border shadow-float w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-h2 text-text">Upload Meeting</h2>
          <button
            onClick={onClose}
            className="p-2 text-textMuted hover:text-text hover:bg-surfaceHover rounded-md"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Upload Type Selector */}
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={() => setUploadType('file')}
              className={`flex-1 p-4 rounded-lg border transition-colors ${
                uploadType === 'file'
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border bg-surface text-textMuted hover:text-text'
              }`}
            >
              <Upload className="w-6 h-6 mx-auto mb-2" />
              <div className="font-medium">Audio/Video File</div>
              <div className="text-sm mt-1">Upload recording for AI processing</div>
            </button>
            
            <button
              type="button"
              onClick={() => setUploadType('transcript')}
              className={`flex-1 p-4 rounded-lg border transition-colors ${
                uploadType === 'transcript'
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border bg-surface text-textMuted hover:text-text'
              }`}
            >
              <FileText className="w-6 h-6 mx-auto mb-2" />
              <div className="font-medium">Text Transcript</div>
              <div className="text-sm mt-1">Paste existing transcript</div>
            </button>
          </div>

          {/* File Upload */}
          {uploadType === 'file' && (
            <div className="space-y-4">
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                <input
                  type="file"
                  id="file-upload"
                  accept="audio/*,video/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label
                  htmlFor="file-upload"
                  className="cursor-pointer block"
                >
                  {file ? (
                    <div className="space-y-2">
                      {React.createElement(getFileIcon(file.name), { 
                        className: "w-12 h-12 mx-auto text-primary" 
                      })}
                      <div className="font-medium text-text">{file.name}</div>
                      <div className="text-sm text-textMuted">
                        {(file.size / (1024 * 1024)).toFixed(1)} MB
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Upload className="w-12 h-12 mx-auto text-textMuted" />
                      <div className="font-medium text-text">Choose a file</div>
                      <div className="text-sm text-textMuted">
                        Supports MP4, MP3, WAV, M4A up to 100MB
                      </div>
                    </div>
                  )}
                </label>
              </div>
            </div>
          )}

          {/* Transcript Input */}
          {uploadType === 'transcript' && (
            <div>
              <label className="block text-label text-text mb-2">
                Meeting Transcript
              </label>
              <textarea
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder="Paste your meeting transcript here..."
                rows={8}
                className="w-full px-3 py-2 bg-surface border border-border rounded-md text-text placeholder-textMuted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                required
              />
            </div>
          )}

          {/* Metadata */}
          <div className="space-y-4">
            <div>
              <label className="block text-label text-text mb-2">
                Meeting Title
              </label>
              <input
                type="text"
                value={metadata.title}
                onChange={(e) => setMetadata(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Enter meeting title"
                className="w-full px-3 py-2 bg-surface border border-border rounded-md text-text placeholder-textMuted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-label text-text mb-2">
                  Date
                </label>
                <input
                  type="date"
                  value={metadata.date}
                  onChange={(e) => setMetadata(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-3 py-2 bg-surface border border-border rounded-md text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-label text-text mb-2">
                  Platform
                </label>
                <select
                  value={metadata.platform}
                  onChange={(e) => setMetadata(prev => ({ ...prev, platform: e.target.value }))}
                  className="w-full px-3 py-2 bg-surface border border-border rounded-md text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="upload">Manual Upload</option>
                  <option value="zoom">Zoom</option>
                  <option value="meet">Google Meet</option>
                  <option value="teams">Microsoft Teams</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-label text-text mb-2">
                Participants (comma-separated)
              </label>
              <input
                type="text"
                value={metadata.participants}
                onChange={(e) => setMetadata(prev => ({ ...prev, participants: e.target.value }))}
                placeholder="John Doe, Sarah Wilson, Mike Chen"
                className="w-full px-3 py-2 bg-surface border border-border rounded-md text-text placeholder-textMuted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="flex items-center justify-end space-x-4 pt-4 border-t border-border">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isProcessing || (!file && !transcript.trim())}
              className="btn-primary flex items-center space-x-2"
            >
              {isProcessing ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4" />
                  <span>Upload & Process</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}