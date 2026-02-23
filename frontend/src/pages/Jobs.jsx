import { useState } from 'react'
import { motion } from 'framer-motion'
import {
    ListChecks,
    CheckCircle2,
    Clock,
    AlertCircle,
    Loader2,
    ScanText,
    Split,
    FileOutput,
    RefreshCw,
    XCircle,
    Inbox,
} from 'lucide-react'
import './Jobs.css'

const statusConfig = {
    completed: { icon: CheckCircle2, label: 'Completed', class: 'job-status--success' },
    running: { icon: Loader2, label: 'Running', class: 'job-status--info' },
    queued: { icon: Clock, label: 'Queued', class: 'job-status--warning' },
    failed: { icon: XCircle, label: 'Failed', class: 'job-status--error' },
}

const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05 } },
}

const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
}

export default function Jobs() {
    const [filter, setFilter] = useState('all')
    const [jobs, setJobs] = useState([])

    const statusSummary = {
        completed: jobs.filter(j => j.status === 'completed').length,
        running: jobs.filter(j => j.status === 'running').length,
        queued: jobs.filter(j => j.status === 'queued').length,
        failed: jobs.filter(j => j.status === 'failed').length,
    }

    const filteredJobs = filter === 'all' ? jobs : jobs.filter(j => j.status === filter)

    return (
        <motion.div
            className="jobs-page"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Header */}
            <div className="jobs-page__header">
                <div>
                    <h2 className="jobs-page__title">
                        <ListChecks size={28} className="jobs-page__title-icon" />
                        Job Queue
                    </h2>
                    <p className="jobs-page__subtitle">
                        Monitor and manage all processing jobs in real-time.
                    </p>
                </div>
                <motion.button
                    className="btn btn--outline"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <RefreshCw size={16} />
                    Refresh
                </motion.button>
            </div>

            {/* Status Summary Cards */}
            <div className="jobs-summary">
                {Object.entries(statusSummary).map(([key, count]) => {
                    const conf = statusConfig[key]
                    const Icon = conf.icon
                    return (
                        <motion.div
                            key={key}
                            className={`jobs-summary__card ${filter === key ? 'jobs-summary__card--active' : ''}`}
                            onClick={() => setFilter(filter === key ? 'all' : key)}
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <Icon size={20} className={`jobs-summary__icon ${conf.class}`} />
                            <span className="jobs-summary__count">{count}</span>
                            <span className="jobs-summary__label">{conf.label}</span>
                        </motion.div>
                    )
                })}
            </div>

            {/* Jobs Content */}
            {jobs.length === 0 ? (
                /* Empty State */
                <motion.div
                    className="jobs-empty"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                >
                    <div className="jobs-empty__icon">
                        <Inbox size={44} />
                    </div>
                    <h3 className="jobs-empty__title">No jobs yet</h3>
                    <p className="jobs-empty__desc">
                        Jobs will appear here when you upload and process documents.
                        Each processing task creates a trackable job.
                    </p>
                </motion.div>
            ) : (
                /* Jobs Table */
                <div className="jobs-table-wrapper">
                    <div className="jobs-table">
                        <div className="jobs-table__head">
                            <span className="jobs-table__th">Job ID</span>
                            <span className="jobs-table__th">Tool</span>
                            <span className="jobs-table__th jobs-table__th--wide">Document</span>
                            <span className="jobs-table__th">Part</span>
                            <span className="jobs-table__th">Status</span>
                            <span className="jobs-table__th">Duration</span>
                            <span className="jobs-table__th">Started</span>
                        </div>

                        <motion.div
                            className="jobs-table__body"
                            variants={containerVariants}
                            initial="hidden"
                            animate="show"
                            key={filter}
                        >
                            {filteredJobs.map((job) => {
                                const st = statusConfig[job.status]
                                const StatusIcon = st.icon
                                const ToolIcon = job.toolIcon || ScanText
                                return (
                                    <motion.div
                                        key={job.id}
                                        className="jobs-table__row"
                                        variants={itemVariants}
                                        whileHover={{ backgroundColor: 'var(--primary-50)' }}
                                    >
                                        <span className="jobs-table__td jobs-table__td--mono">{job.id}</span>
                                        <div className="jobs-table__td jobs-table__td--tool">
                                            <ToolIcon size={15} />
                                            <span>{job.tool}</span>
                                        </div>
                                        <span className="jobs-table__td jobs-table__td--wide jobs-table__td--name">{job.document}</span>
                                        <span className="jobs-table__td">{job.part}</span>
                                        <div className="jobs-table__td">
                                            <span className={`job-badge ${st.class}`}>
                                                <StatusIcon size={13} className={job.status === 'running' ? 'spin' : ''} />
                                                {st.label}
                                            </span>
                                        </div>
                                        <span className="jobs-table__td jobs-table__td--mono">{job.duration}</span>
                                        <span className="jobs-table__td jobs-table__td--muted">{job.startedAt || '--'}</span>
                                    </motion.div>
                                )
                            })}
                        </motion.div>
                    </div>

                    {/* Error Details */}
                    {filteredJobs.some(j => j.error) && (
                        <div className="jobs-errors">
                            <h4 className="jobs-errors__title">
                                <AlertCircle size={16} />
                                Error Details
                            </h4>
                            {filteredJobs.filter(j => j.error).map((job) => (
                                <div key={job.id} className="jobs-errors__item">
                                    <span className="jobs-errors__id">{job.id}</span>
                                    <span className="jobs-errors__msg">{job.error}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </motion.div>
    )
}
