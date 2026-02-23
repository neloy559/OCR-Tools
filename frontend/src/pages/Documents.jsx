import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
    FileText,
    Search,
    Grid3X3,
    List,
    Eye,
    Download,
    Trash2,
    CheckCircle2,
    Clock,
    AlertCircle,
    FileType,
    FolderOpen,
    Upload,
    Loader2,
} from 'lucide-react'
import './Documents.css'

const statusConfig = {
    completed: { label: 'Completed', icon: CheckCircle2, class: 'status--success' },
    processing: { label: 'Processing', icon: Clock, class: 'status--info' },
    queued: { label: 'Queued', icon: Clock, class: 'status--warning' },
    failed: { label: 'Failed', icon: AlertCircle, class: 'status--error' },
}

const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05 } },
}

const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
}

export default function Documents() {
    const [viewMode, setViewMode] = useState('list')
    const [searchQuery, setSearchQuery] = useState('')
    const [activeFilter, setActiveFilter] = useState('all')
    const [documents, setDocuments] = useState([])
    const [downloadingIds, setDownloadingIds] = useState(new Set())
    const navigate = useNavigate()

    const filters = ['all', 'completed', 'processing', 'queued', 'failed']

    const filteredDocs = documents.filter((doc) => {
        const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesFilter = activeFilter === 'all' || doc.status === activeFilter
        return matchesSearch && matchesFilter
    })

    const handleDownload = async (doc) => {
        if (doc.status !== 'completed') return

        setDownloadingIds((prev) => new Set([...prev, doc.id]))

        try {
            // Call backend API to get the file
            const response = await fetch(`/api/documents/${doc.id}/download`)

            if (!response.ok) {
                throw new Error('Download failed')
            }

            const blob = await response.blob()
            const url = window.URL.createObjectURL(blob)
            const link = document.createElement('a')
            link.href = url
            link.download = doc.name || 'document.pdf'
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
            window.URL.revokeObjectURL(url)
        } catch (error) {
            console.error('Download error:', error)
            // Fallback: attempt direct download link
            const link = document.createElement('a')
            link.href = `/api/documents/${doc.id}/download`
            link.download = doc.name || 'document.pdf'
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
        } finally {
            setDownloadingIds((prev) => {
                const next = new Set(prev)
                next.delete(doc.id)
                return next
            })
        }
    }

    const handleDelete = (docId) => {
        setDocuments((prev) => prev.filter((d) => d.id !== docId))
        // In production: await fetch(`/api/documents/${docId}`, { method: 'DELETE' })
    }

    const completedCount = documents.filter((d) => d.status === 'completed').length

    return (
        <motion.div
            className="documents-page"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Header */}
            <div className="documents-page__header">
                <div>
                    <h2 className="documents-page__title">
                        <FileText size={28} className="documents-page__title-icon" />
                        Documents
                    </h2>
                    <p className="documents-page__subtitle">
                        {documents.length} document{documents.length !== 1 ? 's' : ''} · {completedCount} processed
                    </p>
                </div>
            </div>

            {/* Toolbar */}
            <div className="documents-toolbar">
                <div className="documents-toolbar__search">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search documents..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="documents-toolbar__search-input"
                        id="doc-search"
                    />
                </div>

                <div className="documents-toolbar__filters">
                    {filters.map((f) => (
                        <button
                            key={f}
                            className={`filter-chip ${activeFilter === f ? 'filter-chip--active' : ''}`}
                            onClick={() => setActiveFilter(f)}
                        >
                            {f.charAt(0).toUpperCase() + f.slice(1)}
                        </button>
                    ))}
                </div>

                <div className="documents-toolbar__view">
                    <button
                        className={`view-btn ${viewMode === 'list' ? 'view-btn--active' : ''}`}
                        onClick={() => setViewMode('list')}
                        aria-label="List view"
                    >
                        <List size={18} />
                    </button>
                    <button
                        className={`view-btn ${viewMode === 'grid' ? 'view-btn--active' : ''}`}
                        onClick={() => setViewMode('grid')}
                        aria-label="Grid view"
                    >
                        <Grid3X3 size={18} />
                    </button>
                </div>
            </div>

            {/* Empty State */}
            {documents.length === 0 ? (
                <motion.div
                    className="documents-empty"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                >
                    <div className="documents-empty__icon">
                        <FolderOpen size={44} />
                    </div>
                    <h3 className="documents-empty__title">No documents yet</h3>
                    <p className="documents-empty__desc">
                        Upload your first PDF document to get started. Your documents will be
                        listed here once uploaded.
                    </p>
                    <motion.button
                        className="btn btn--primary btn--glow"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => navigate('/upload')}
                    >
                        <Upload size={18} />
                        Upload Document
                    </motion.button>
                </motion.div>
            ) : viewMode === 'list' ? (
                /* Document Table */
                <div className="doc-table">
                    <div className="doc-table__head">
                        <span className="doc-table__th doc-table__th--name">Document</span>
                        <span className="doc-table__th">Pages</span>
                        <span className="doc-table__th">Size</span>
                        <span className="doc-table__th">Parts</span>
                        <span className="doc-table__th">Status</span>
                        <span className="doc-table__th">Accuracy</span>
                        <span className="doc-table__th">Date</span>
                        <span className="doc-table__th">Actions</span>
                    </div>
                    <motion.div
                        className="doc-table__body"
                        variants={containerVariants}
                        initial="hidden"
                        animate="show"
                    >
                        {filteredDocs.map((doc) => {
                            const st = statusConfig[doc.status]
                            const StatusIcon = st.icon
                            const isDownloading = downloadingIds.has(doc.id)
                            return (
                                <motion.div
                                    key={doc.id}
                                    className="doc-table__row"
                                    variants={itemVariants}
                                    whileHover={{ backgroundColor: 'var(--primary-50)' }}
                                >
                                    <div className="doc-table__td doc-table__td--name">
                                        <div className="doc-table__file-icon">
                                            <FileType size={18} />
                                        </div>
                                        <span className="doc-table__file-name">{doc.name}</span>
                                    </div>
                                    <span className="doc-table__td">{doc.pages}</span>
                                    <span className="doc-table__td">{doc.size}</span>
                                    <span className="doc-table__td">{doc.parts}</span>
                                    <div className="doc-table__td">
                                        <span className={`doc-status ${st.class}`}>
                                            <StatusIcon size={13} />
                                            {st.label}
                                        </span>
                                    </div>
                                    <span className="doc-table__td doc-table__td--mono">{doc.accuracy || '--'}</span>
                                    <span className="doc-table__td doc-table__td--muted">{doc.date}</span>
                                    <div className="doc-table__td doc-table__td--actions">
                                        <button className="action-btn" title="View"><Eye size={15} /></button>
                                        {doc.status === 'completed' ? (
                                            <button
                                                className="action-btn action-btn--download"
                                                title="Download"
                                                onClick={() => handleDownload(doc)}
                                                disabled={isDownloading}
                                            >
                                                {isDownloading ? (
                                                    <Loader2 size={15} className="spin" />
                                                ) : (
                                                    <Download size={15} />
                                                )}
                                            </button>
                                        ) : (
                                            <button className="action-btn" title="Download unavailable" disabled>
                                                <Download size={15} />
                                            </button>
                                        )}
                                        <button
                                            className="action-btn action-btn--danger"
                                            title="Delete"
                                            onClick={() => handleDelete(doc.id)}
                                        >
                                            <Trash2 size={15} />
                                        </button>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </motion.div>
                </div>
            ) : (
                /* Grid View */
                <motion.div
                    className="doc-grid"
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                >
                    {filteredDocs.map((doc) => {
                        const st = statusConfig[doc.status]
                        const StatusIcon = st.icon
                        const isDownloading = downloadingIds.has(doc.id)
                        return (
                            <motion.div
                                key={doc.id}
                                className="doc-card"
                                variants={itemVariants}
                                whileHover={{ y: -4, boxShadow: 'var(--shadow-card-hover)' }}
                            >
                                <div className="doc-card__preview">
                                    <FileText size={36} />
                                </div>
                                <div className="doc-card__info">
                                    <span className="doc-card__name">{doc.name}</span>
                                    <span className="doc-card__meta">{doc.pages} pages · {doc.size}</span>
                                    <div className="doc-card__bottom">
                                        <span className={`doc-status ${st.class}`}>
                                            <StatusIcon size={13} />
                                            {st.label}
                                        </span>
                                        {doc.status === 'completed' && (
                                            <button
                                                className="doc-card__download-btn"
                                                title="Download"
                                                onClick={() => handleDownload(doc)}
                                                disabled={isDownloading}
                                            >
                                                {isDownloading ? (
                                                    <Loader2 size={14} className="spin" />
                                                ) : (
                                                    <Download size={14} />
                                                )}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        )
                    })}
                </motion.div>
            )}
        </motion.div>
    )
}
