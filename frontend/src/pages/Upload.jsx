import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Upload as UploadIcon,
    FileText,
    X,
    CheckCircle2,
    CloudUpload,
    File,
    AlertCircle,
    Sparkles,
    Loader2,
} from 'lucide-react'
import './Upload.css'

export default function Upload() {
    const [files, setFiles] = useState([])
    const [isDragging, setIsDragging] = useState(false)
    const fileInputRef = useRef(null)

    const handleDragOver = useCallback((e) => {
        e.preventDefault()
        setIsDragging(true)
    }, [])

    const handleDragLeave = useCallback((e) => {
        e.preventDefault()
        setIsDragging(false)
    }, [])

    const handleDrop = useCallback((e) => {
        e.preventDefault()
        setIsDragging(false)
        const droppedFiles = Array.from(e.dataTransfer.files).filter(
            f => f.type === 'application/pdf'
        )
        addFiles(droppedFiles)
    }, [])

    const handleFileSelect = (e) => {
        const selectedFiles = Array.from(e.target.files)
        addFiles(selectedFiles)
        e.target.value = ''
    }

    const addFiles = (newFiles) => {
        const fileEntries = newFiles.map((file) => ({
            id: Date.now() + Math.random(),
            file,
            name: file.name,
            size: formatSize(file.size),
            sizeRaw: file.size,
            status: 'ready', // ready, uploading, completed, error
            progress: 0,
        }))
        setFiles((prev) => [...prev, ...fileEntries])
    }

    const removeFile = (id) => {
        setFiles((prev) => prev.filter((f) => f.id !== id))
    }

    const formatSize = (bytes) => {
        if (bytes < 1024) return bytes + ' B'
        if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB'
        return (bytes / 1048576).toFixed(1) + ' MB'
    }

    const simulateUpload = () => {
        setFiles((prev) =>
            prev.map((f) =>
                f.status === 'ready' ? { ...f, status: 'uploading', progress: 0 } : f
            )
        )

        // Simulate progress
        files.forEach((f) => {
            if (f.status !== 'ready') return
            let progress = 0
            const interval = setInterval(() => {
                progress += Math.random() * 15 + 5
                if (progress >= 100) {
                    progress = 100
                    clearInterval(interval)
                    setFiles((prev) =>
                        prev.map((file) =>
                            file.id === f.id ? { ...file, status: 'completed', progress: 100 } : file
                        )
                    )
                } else {
                    setFiles((prev) =>
                        prev.map((file) =>
                            file.id === f.id ? { ...file, progress: Math.min(progress, 99) } : file
                        )
                    )
                }
            }, 300)
        })
    }

    const readyCount = files.filter((f) => f.status === 'ready').length

    return (
        <motion.div
            className="upload-page"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            <div className="upload-page__header">
                <h2 className="upload-page__title">
                    <CloudUpload size={28} className="upload-page__title-icon" />
                    Upload Documents
                </h2>
                <p className="upload-page__subtitle">
                    Drag & drop your PDF files or click to browse. Maximum file size: 500MB.
                </p>
            </div>

            {/* Drop Zone */}
            <motion.div
                className={`dropzone ${isDragging ? 'dropzone--active' : ''} ${files.length > 0 ? 'dropzone--compact' : ''}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                whileHover={{ scale: 1.005 }}
                whileTap={{ scale: 0.995 }}
                id="upload-dropzone"
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                    accept=".pdf"
                    multiple
                    hidden
                    id="file-input"
                />

                <div className="dropzone__content">
                    <motion.div
                        className="dropzone__icon"
                        animate={isDragging ? { scale: 1.15, rotate: 5 } : { scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                    >
                        <UploadIcon size={40} />
                    </motion.div>

                    <div className="dropzone__text">
                        <span className="dropzone__primary">
                            {isDragging ? 'Drop your files here!' : 'Drop PDF files here'}
                        </span>
                        <span className="dropzone__secondary">
                            or <span className="dropzone__browse">browse your computer</span>
                        </span>
                    </div>

                    <div className="dropzone__formats">
                        <span className="dropzone__format-tag">
                            <FileText size={12} /> PDF
                        </span>
                        <span className="dropzone__format-tag">
                            Up to 500MB
                        </span>
                    </div>
                </div>

                {/* Animated border */}
                <div className="dropzone__border" />

                {/* Corner decorations */}
                <div className="dropzone__corner dropzone__corner--tl" />
                <div className="dropzone__corner dropzone__corner--tr" />
                <div className="dropzone__corner dropzone__corner--bl" />
                <div className="dropzone__corner dropzone__corner--br" />
            </motion.div>

            {/* File List */}
            <AnimatePresence>
                {files.length > 0 && (
                    <motion.div
                        className="file-queue"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                    >
                        <div className="file-queue__header">
                            <h3 className="file-queue__title">
                                <File size={18} />
                                Files ({files.length})
                            </h3>
                            {readyCount > 0 && (
                                <motion.button
                                    className="btn btn--primary btn--glow"
                                    onClick={simulateUpload}
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                    id="upload-btn"
                                >
                                    <Sparkles size={16} />
                                    Process {readyCount} file{readyCount > 1 ? 's' : ''}
                                </motion.button>
                            )}
                        </div>

                        <div className="file-queue__list">
                            <AnimatePresence>
                                {files.map((f) => (
                                    <motion.div
                                        key={f.id}
                                        className={`file-item file-item--${f.status}`}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20, height: 0 }}
                                        transition={{ duration: 0.3 }}
                                        layout
                                    >
                                        <div className="file-item__icon">
                                            {f.status === 'completed' ? (
                                                <CheckCircle2 size={20} />
                                            ) : f.status === 'uploading' ? (
                                                <Loader2 size={20} className="spin" />
                                            ) : f.status === 'error' ? (
                                                <AlertCircle size={20} />
                                            ) : (
                                                <FileText size={20} />
                                            )}
                                        </div>

                                        <div className="file-item__details">
                                            <span className="file-item__name">{f.name}</span>
                                            <span className="file-item__size">{f.size}</span>
                                        </div>

                                        {f.status === 'uploading' && (
                                            <div className="file-item__progress-wrap">
                                                <div className="file-item__progress-bar">
                                                    <motion.div
                                                        className="file-item__progress-fill"
                                                        style={{ width: `${f.progress}%` }}
                                                    />
                                                </div>
                                                <span className="file-item__progress-text">
                                                    {Math.round(f.progress)}%
                                                </span>
                                            </div>
                                        )}

                                        {f.status === 'completed' && (
                                            <span className="file-item__status-text file-item__status-text--done">
                                                Completed
                                            </span>
                                        )}

                                        <button
                                            className="file-item__remove"
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                removeFile(f.id)
                                            }}
                                            aria-label="Remove file"
                                        >
                                            <X size={16} />
                                        </button>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}
