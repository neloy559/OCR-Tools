import { motion } from 'framer-motion'
import {
    ScanText,
    Split,
    FileOutput,
    Combine,
    Wand2,
    Languages,
    Wrench,
    ArrowRight,
    Sparkles,
    Zap,
    Lock,
} from 'lucide-react'
import './Tools.css'

const tools = [
    {
        id: 'tesseract-ocr',
        name: 'Tesseract OCR',
        description: 'Extract text from scanned PDFs and images using Google\'s open-source OCR engine.',
        icon: ScanText,
        gradient: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
        tag: 'Most Used',
        status: 'active',
        stats: { processed: '0', accuracy: '--' },
    },
    {
        id: 'pdf-splitter',
        name: 'PDF Splitter',
        description: 'Automatically split large PDFs into smaller parts based on size or page count using qpdf.',
        icon: Split,
        gradient: 'linear-gradient(135deg, #10b981, #0ea5e9)',
        tag: 'Essential',
        status: 'active',
        stats: { processed: '0', accuracy: '--' },
    },
    {
        id: 'text-export',
        name: 'Text Export',
        description: 'Export OCR results to multiple formats: TXT, DOCX, JSON, or CSV.',
        icon: FileOutput,
        gradient: 'linear-gradient(135deg, #f59e0b, #f43f5e)',
        tag: 'New',
        status: 'active',
        stats: { processed: '0', accuracy: '--' },
    },
    {
        id: 'merge-results',
        name: 'Merge Results',
        description: 'Combine OCR results from multiple document parts into a single output file.',
        icon: Combine,
        gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
        tag: null,
        status: 'active',
        stats: { processed: '0', accuracy: '--' },
    },
    {
        id: 'auto-enhance',
        name: 'Auto Enhance',
        description: 'Enhance image quality before OCR with deskewing, denoising, and contrast adjustment.',
        icon: Wand2,
        gradient: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
        tag: 'Beta',
        status: 'beta',
        stats: { processed: '0', accuracy: '--' },
    },
    {
        id: 'multi-language',
        name: 'Multi-Language',
        description: 'OCR support for 100+ languages including Arabic, Chinese, Japanese, Bengali, and more.',
        icon: Languages,
        gradient: 'linear-gradient(135deg, #6366f1, #a855f7)',
        tag: 'Coming Soon',
        status: 'locked',
        stats: { processed: '--', accuracy: '--' },
    },
]

const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.08 } },
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } },
}

export default function Tools() {
    return (
        <motion.div
            className="tools-page"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Header */}
            <div className="tools-page__header">
                <div>
                    <h2 className="tools-page__title">
                        <Wrench size={28} className="tools-page__title-icon" />
                        Processing Tools
                    </h2>
                    <p className="tools-page__subtitle">
                        Powerful tools for document processing, OCR, and text extraction.
                    </p>
                </div>
            </div>

            {/* Tools Grid */}
            <motion.div
                className="tools-grid"
                variants={containerVariants}
                initial="hidden"
                animate="show"
            >
                {tools.map((tool) => {
                    const Icon = tool.icon
                    const isLocked = tool.status === 'locked'
                    return (
                        <motion.div
                            key={tool.id}
                            className={`tool-card ${isLocked ? 'tool-card--locked' : ''}`}
                            variants={itemVariants}
                            whileHover={!isLocked ? { y: -6, transition: { duration: 0.2 } } : {}}
                        >
                            {/* Gradient Bar */}
                            <div className="tool-card__gradient-bar" style={{ background: tool.gradient }} />

                            <div className="tool-card__content">
                                {/* Top row */}
                                <div className="tool-card__top">
                                    <div className="tool-card__icon" style={{ background: tool.gradient }}>
                                        <Icon size={22} color="white" />
                                    </div>
                                    {tool.tag && (
                                        <span className={`tool-card__tag tool-card__tag--${tool.status}`}>
                                            {tool.status === 'locked' && <Lock size={10} />}
                                            {tool.tag}
                                        </span>
                                    )}
                                </div>

                                {/* Info */}
                                <h3 className="tool-card__name">{tool.name}</h3>
                                <p className="tool-card__desc">{tool.description}</p>

                                {/* Stats */}
                                <div className="tool-card__stats">
                                    <div className="tool-card__stat">
                                        <span className="tool-card__stat-value">{tool.stats.processed}</span>
                                        <span className="tool-card__stat-label">Processed</span>
                                    </div>
                                    {tool.stats.accuracy !== '--' && (
                                        <div className="tool-card__stat">
                                            <span className="tool-card__stat-value">{tool.stats.accuracy}</span>
                                            <span className="tool-card__stat-label">Accuracy</span>
                                        </div>
                                    )}
                                </div>

                                {/* Action */}
                                <motion.button
                                    className={`tool-card__btn ${isLocked ? 'tool-card__btn--locked' : ''}`}
                                    whileHover={!isLocked ? { scale: 1.02 } : {}}
                                    whileTap={!isLocked ? { scale: 0.98 } : {}}
                                    disabled={isLocked}
                                >
                                    {isLocked ? (
                                        <>
                                            <Lock size={15} />
                                            Coming Soon
                                        </>
                                    ) : tool.status === 'beta' ? (
                                        <>
                                            <Sparkles size={15} />
                                            Try Beta
                                        </>
                                    ) : (
                                        <>
                                            <Zap size={15} />
                                            Use Tool
                                            <ArrowRight size={14} />
                                        </>
                                    )}
                                </motion.button>
                            </div>
                        </motion.div>
                    )
                })}
            </motion.div>
        </motion.div>
    )
}
