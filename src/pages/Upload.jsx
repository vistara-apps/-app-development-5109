import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMeeting } from '../context/MeetingContext'
import { Upload as UploadIcon, FileAudio, FileVideo, FileText, Loader2 } from 'lucide-react'

export default function Upload() {
  const navigate = useNavigate()
  const { processRecording, isProcessing } = useMeeting()
  const [dragActive, setDragActive] = useState(false)
  const [uploadMethod, setUploadMethod] = useState('file') // 'file' or 'transcript'
  const [formData, setFormData] = useState({
    title: '',
    participants: '',
    transcript: ''
  })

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
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files)
    }
  }

  const handleFiles = async (files) => {
    if (files.length === 0) return
    
    const file = files[0]
    const fileType = file.type
    
    // Validate file type
    if (!fileType.includes('audio') && !fileType.includes('video')) {
      alert('Please upload an audio or video file')
      return
    }

    // Process the file
    const recordingData = {
      title: formData.title || file.name.replace(/\.[^/.]+$/, ''),
      participants: formData.participants ? formData.participants.split(',').map(p => p.trim()) : ['Current User'],
      file: file
    }

    try {
      const newMeeting = await processRecording(recordingData)
      navigate(`/meeting/${newMeeting.id}`)
    } catch (error) {
      console.error('Error processing recording:', error)
      alert('Error processing recording. Please try again.')
    }
  }

  const handleTranscriptUpload = async (e) => {
    e.preventDefault()
    
    if (!formData.transcript.trim()) {
      alert('Please enter a meeting transcript')
      return
    }

    const recordingData = {
      title: formData.title || 'Meeting Transcript',
      participants: formData.participants ? formData.participants.split(',').map(p => p.trim()) : ['Current User'],
      transcript: formData.transcript
    }

    try {
      const newMeeting = await processRecording(recordingData)
      navigate(`/meeting/${newMeeting.id}`)
    } catch (error) {
      console.error('Error processing transcript:', error)
      alert('Error processing transcript. Please try again.')
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  if (isProcessing) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card p-8 text-center">
          <Loader2 className="h-12 w-12 text-primary mx-auto mb-4 animate-spin" />
          <h2 className="text-xl font-semibold text-white mb-2">Processing Your Meeting</h2>
          <p className="text-text-muted mb-4">
            Our AI is extracting action items and decisions from your meeting...
          </p>
          <div className="bg-surface-hover rounded-full h-2 mb-4">
            <div className="bg-primary h-2 rounded-full w-2/3 transition-all duration-1000"></div>
          </div>
          <p className="text-sm text-text-muted">This usually takes 30-60 seconds</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-white mb-2">Upload Meeting</h1>
        <p className="text-text-muted">
          Upload an audio/video recording or enter a meeting transcript for AI processing
        </p>
      </div>

      {/* Upload method tabs */}
      <div className="mb-6">
        <div className="flex space-x-1 bg-surface rounded-lg p-1">
          <button
            onClick={() => setUploadMethod('file')}
            className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              uploadMethod === 'file'
                ? 'bg-primary text-white'
                : 'text-text-muted hover:text-white'
            }`}
          >
            <FileAudio className="h-4 w-4 inline mr-2" />
            Audio/Video File
          </button>
          <button
            onClick={() => setUploadMethod('transcript')}
            className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              uploadMethod === 'transcript'
                ? 'bg-primary text-white'
                : 'text-text-muted hover:text-white'
            }`}
          >
            <FileText className="h-4 w-4 inline mr-2" />
            Meeting Transcript
          </button>
        </div>
      </div>

      {/* Meeting details form */}
      <div className="card p-6 mb-6">
        <h3 className="text-lg font-medium text-white mb-4">Meeting Details</h3>
        <div className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-text-muted mb-2">
              Meeting Title (Optional)
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="e.g., Weekly Team Standup"
              className="w-full px-3 py-2 bg-surface-hover border border-border rounded-md text-white placeholder-text-muted focus:outline-none focus-ring"
            />
          </div>
          <div>
            <label htmlFor="participants" className="block text-sm font-medium text-text-muted mb-2">
              Participants (Optional)
            </label>
            <input
              type="text"
              id="participants"
              name="participants"
              value={formData.participants}
              onChange={handleInputChange}
              placeholder="John Smith, Sarah Johnson, Mike Chen"
              className="w-full px-3 py-2 bg-surface-hover border border-border rounded-md text-white placeholder-text-muted focus:outline-none focus-ring"
            />
            <p className="text-xs text-text-muted mt-1">Separate names with commas</p>
          </div>
        </div>
      </div>

      {uploadMethod === 'file' ? (
        /* File upload area */
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`card p-8 text-center transition-all duration-200 ${
            dragActive ? 'border-primary bg-primary/5' : 'border-dashed border-border'
          }`}
        >
          <UploadIcon className={`h-12 w-12 mx-auto mb-4 ${dragActive ? 'text-primary' : 'text-text-muted'}`} />
          <h3 className="text-lg font-medium text-white mb-2">
            {dragActive ? 'Drop your file here' : 'Upload Meeting Recording'}
          </h3>
          <p className="text-text-muted mb-4">
            Drag and drop your audio or video file, or click to browse
          </p>
          
          <input
            type="file"
            id="file-upload"
            accept="audio/*,video/*"
            onChange={(e) => handleFiles(e.target.files)}
            className="hidden"
          />
          <label htmlFor="file-upload" className="btn-primary cursor-pointer">
            Choose File
          </label>
          
          <div className="mt-4 flex items-center justify-center space-x-4 text-sm text-text-muted">
            <div className="flex items-center space-x-1">
              <FileAudio className="h-4 w-4" />
              <span>Audio</span>
            </div>
            <div className="flex items-center space-x-1">
              <FileVideo className="h-4 w-4" />
              <span>Video</span>
            </div>
          </div>
        </div>
      ) : (
        /* Transcript upload area */
        <form onSubmit={handleTranscriptUpload} className="card p-6">
          <h3 className="text-lg font-medium text-white mb-4">Meeting Transcript</h3>
          <div className="mb-4">
            <label htmlFor="transcript" className="block text-sm font-medium text-text-muted mb-2">
              Paste your meeting transcript here
            </label>
            <textarea
              id="transcript"
              name="transcript"
              value={formData.transcript}
              onChange={handleInputChange}
              rows={12}
              placeholder="Paste the full meeting transcript here. Our AI will extract action items, decisions, and owners from the content..."
              className="w-full px-3 py-2 bg-surface-hover border border-border rounded-md text-white placeholder-text-muted focus:outline-none focus-ring resize-none"
              required
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            Process Transcript
          </button>
        </form>
      )}

      {/* Connected platforms hint */}
      <div className="mt-6 card p-4">
        <h4 className="text-sm font-medium text-white mb-2">💡 Pro Tip</h4>
        <p className="text-sm text-text-muted">
          Connect your meeting platforms in <span className="text-primary">Integrations</span> for automatic recording import from Zoom, Google Meet, and Microsoft Teams.
        </p>
      </div>
    </div>
  )
}