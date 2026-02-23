import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
    FileText,
    Upload,
    CheckCircle2,
    Clock,
    TrendingUp,
    Zap,
    ArrowUpRight,
    BarChart3,
    Eye,
    ScanText,
    HardDrive,
    Inbox,
    FolderOpen,
} from 'lucide-react'
import './Dashboard.css'

const stats = [
    {
        label: 'Total Documents',
        value: '0',
        change: '--',
        icon: FileText,
        gradient: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
    },
    {
        label: 'Processed Today',
        value: '0',
        change: '--',
        icon: CheckCircle2,
        gradient: 'linear-gradient(135deg, #10b981, #0ea5e9)',
    },
    {
        label: 'Pending Jobs',
        value: '0',
        change: '--',
        icon: Clock,
        gradient: 'linear-gradient(135deg, #f59e0b, #f43f5e)',
    },
    {
        label: 'Storage Used',
        value: '0 B',
        change: '--',
        icon: HardDrive,
        gradient: 'linear-gradient(135deg, #f43f5e, #a855f7)',
    },
]

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.08 }
    }
}

const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } }
}

export default function Dashboard() {
    const navigate = useNavigate()

    return (
        <motion.div
            className="dashboard"
            variants={containerVariants}
            initial="hidden"
            animate="show"
        >
            {/* Welcome Banner */}
            <motion.div className="dashboard__banner" variants={itemVariants}>
                <div className="dashboard__banner-content">
                    <div className="dashboard__banner-icon">
                        <Zap size={28} />
                    </div>
                    <div>
                        <h2 className="dashboard__banner-title">
                            Welcome! <span className="text-gradient">Ready to process?</span>
                        </h2>
                        <p className="dashboard__banner-desc">
                            Upload your first document to get started with OCR processing.
                        </p>
                    </div>
                </div>
                <motion.button
                    className="btn btn--primary btn--glow"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => navigate('/upload')}
                >
                    <Upload size={18} />
                    Upload New
                </motion.button>
            </motion.div>

            {/* Stats Grid */}
            <motion.div className="dashboard__stats" variants={itemVariants}>
                {stats.map((stat, i) => {
                    const Icon = stat.icon
                    return (
                        <motion.div
                            key={stat.label}
                            className="stat-card"
                            variants={itemVariants}
                            whileHover={{ y: -4, transition: { duration: 0.2 } }}
                        >
                            <div className="stat-card__header">
                                <div className="stat-card__icon" style={{ background: stat.gradient }}>
                                    <Icon size={20} color="white" />
                                </div>
                                <span className="stat-card__change">
                                    <TrendingUp size={14} />
                                    {stat.change}
                                </span>
                            </div>
                            <div className="stat-card__value">{stat.value}</div>
                            <div className="stat-card__label">{stat.label}</div>
                            <div className="stat-card__sparkline">
                                <svg viewBox="0 0 100 30" className="stat-card__sparkline-svg">
                                    <path
                                        d={i === 0 ? "M0,25 Q15,20 25,15 T50,10 T75,8 T100,5" :
                                            i === 1 ? "M0,20 Q20,25 35,15 T60,12 T85,8 T100,3" :
                                                i === 2 ? "M0,10 Q20,15 35,20 T50,18 T75,22 T100,15" :
                                                    "M0,22 Q15,18 30,16 T55,12 T80,10 T100,8"}
                                        fill="none"
                                        stroke="url(#sparkGradient)"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    />
                                    <defs>
                                        <linearGradient id="sparkGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="var(--primary-400)" stopOpacity="0.3" />
                                            <stop offset="100%" stopColor="var(--primary-500)" stopOpacity="0.8" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>
                        </motion.div>
                    )
                })}
            </motion.div>

            {/* Content Grid */}
            <div className="dashboard__grid">
                {/* Recent Documents — Empty State */}
                <motion.div className="card" variants={itemVariants}>
                    <div className="card__header">
                        <div className="card__header-left">
                            <FileText size={20} className="card__header-icon" />
                            <h3 className="card__title">Recent Documents</h3>
                        </div>
                        <button className="card__action" onClick={() => navigate('/documents')}>
                            View All <ArrowUpRight size={14} />
                        </button>
                    </div>
                    <div className="card__body">
                        <div className="empty-state">
                            <div className="empty-state__icon">
                                <FolderOpen size={36} />
                            </div>
                            <h4 className="empty-state__title">No documents yet</h4>
                            <p className="empty-state__desc">
                                Upload a PDF to start processing. Your recent documents will appear here.
                            </p>
                            <motion.button
                                className="btn btn--outline-sm"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => navigate('/upload')}
                            >
                                <Upload size={15} />
                                Upload Document
                            </motion.button>
                        </div>
                    </div>
                </motion.div>

                {/* Active Jobs — Empty State */}
                <motion.div className="card" variants={itemVariants}>
                    <div className="card__header">
                        <div className="card__header-left">
                            <Zap size={20} className="card__header-icon" />
                            <h3 className="card__title">Active Jobs</h3>
                        </div>
                        <span className="card__badge">0 running</span>
                    </div>
                    <div className="card__body">
                        <div className="empty-state">
                            <div className="empty-state__icon empty-state__icon--jobs">
                                <Inbox size={36} />
                            </div>
                            <h4 className="empty-state__title">No active jobs</h4>
                            <p className="empty-state__desc">
                                Jobs will appear here when documents are being processed.
                            </p>
                        </div>
                    </div>

                    {/* Quick Stats at Bottom */}
                    <div className="card__footer">
                        <div className="quick-stat">
                            <Eye size={14} />
                            <span>0 pages scanned today</span>
                        </div>
                        <div className="quick-stat">
                            <BarChart3 size={14} />
                            <span>-- accuracy</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    )
}
