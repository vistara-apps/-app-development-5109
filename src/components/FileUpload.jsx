import React, { useState } from 'react'
import { Upload, FileAudio, FileVideo, FileText, X } from 'lucide-react'
import Button from './Button'

export default function FileUpload({ onUpload, onClose }) {
  const [dragActive, setDragActive] = useState(false)
  const [files, setFiles] = useState([])
  const [uploadType, setUploadType] = useState('file')
  const [transcriptText, setTranscriptText] = useState('')
  const [meetingTitle, setMeetingTitle] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    const droppedFiles = Array.from(e.dataTransfer.files)
    setFiles(droppedFiles)
  }

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files)
    setFiles(selectedFiles)
  }

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index))
  }

  const getFileIcon = (fileName) => {
    const extension = fileName.split('.').pop().toLowerCase()
    if (['mp4', 'avi', 'mov', 'webm'].includes(extension)) {
      return <FileVideo className="w-5 h-5" />
    }
    if (['mp3', 'wav', 'm4a', 'aac'].includes(extension)) {
      return <FileAudio className="w-5 h-5" />
    }
    return <FileText className="w-5 h-5" />
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const handleSubmit = async () => {
    setIsProcessing(true)
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const mockMeeting = {
      id: `meeting-${Date.now()}`,
      title: meetingTitle || (files.length > 0 ? files[0].name : 'Transcript Upload'),
      date: new Date(),
      platform: 'upload',
      duration: 2700,
      participants: ['Current User'],
      processingStatus: 'processing',
      recordingUrl: '',
      transcriptText: transcriptText || 'Processing uploaded content...',
      decisions: [],
      actionItems: []
    }
    
    onUpload(mockMeeting)
    setIsProcessing(false)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-2xl border border-border max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-text">Upload Meeting</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-surface-hover focus-ring touch-target"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Upload Type Selection */}
          <div className="flex space-x-4">
            <button
              onClick={() => setUploadType('file')}
              className={`flex-1 p-4 rounded-lg border text-center transition-colors ${
                uploadType === 'file'
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border text-text-muted hover:text-text'
              }`}
            >
              <FileVideo className="w-6 h-6 mx-auto mb-2" />
              <span className="text-sm font-medium">Upload File</span>
              <p className="text-xs mt-1">Audio or video recording</p>
            </button>
            <button
              onClick={() => setUploadType('transcript')}
              className={`flex-1 p-4 rounded-lg border text-center transition-colors ${
                uploadType === 'transcript'
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border text-text-muted hover:text-text'
              }`}
            >
              <FileText className="w-6 h-6 mx-auto mb-2" />
              <span className="text-sm font-medium">Paste Transcript</span>
              <p className="text-xs mt-1">Text from existing transcript</p>
            </button>
          </div>

          {/* Meeting Title */}
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Meeting Title (Optional)
            </label>
            <input
              type="text"
              value={meetingTitle}
              onChange={(e) => setMeetingTitle(e.target.value)}
              placeholder="e.g., Weekly Team Standup"
              className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-text focus-ring"
            />
          </div>

          {uploadType === 'file' ? (
            <>
              {/* File Upload Area */}
              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                  dragActive
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-border'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <Upload className="w-12 h-12 mx-auto mb-4 text-text-muted" />
                <p className="text-lg font-medium text-text mb-2">
                  Drop files here or click to upload
                </p>
                <p className="text-sm text-text-muted mb-4">
                  Supports MP4, MP3, WAV, and other audio/video formats
                </p>
                <input
                  type="file"
                  multiple
                  accept="audio/*,video/*"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload">
                  <Button variant="secondary" as="span" className="cursor-pointer">
                    Choose Files
                  </Button>
                </label>
              </div>

              {/* Selected Files */}
              {files.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-text">Selected Files</h3>
                  {files.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-bg rounded-lg border border-border"
                    >
                      <div className="flex items-center space-x-3">
                        {getFileIcon(file.name)}
                        <div>
                          <p className="text-sm font-medium text-text">{file.name}</p>
                          <p className="text-xs text-text-muted">{formatFileSize(file.size)}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFile(index)}
                        className="p-1 rounded hover:bg-surface-hover text-text-muted hover:text-error focus-ring"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            /* Transcript Input */
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Meeting Transcript
              </label>
              <textarea
                value={transcriptText}
                onChange={(e) => setTranscriptText(e.target.value)}
                rows={10}
                placeholder="Paste your meeting transcript here..."
                className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-text focus-ring resize-none"
              />
              <p className="text-xs text-text-muted mt-1">
                Include speaker names if available (e.g., "John: Let's discuss the roadmap...")
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex space-x-3 pt-4">
            <Button
              onClick={handleSubmit}
              disabled={
                isProcessing ||
                (uploadType === 'file' && files.length === 0) ||
                (uploadType === 'transcript' && !transcriptText.trim())
              }
              className="flex-1"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin mr-2" />
                  Processing...
                </>
              ) : (
                'Process Meeting'
              )}
            </Button>
            <Button variant="ghost" onClick={onClose} disabled={isProcessing}>
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}