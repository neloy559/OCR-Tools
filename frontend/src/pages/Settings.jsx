import { useState } from 'react'
import { motion } from 'framer-motion'
import {
    Settings as SettingsIcon,
    User,
    Key,
    Database,
    Send,
    Globe,
    Bell,
    Palette,
    Shield,
    Save,
    Check,
    Copy,
    Eye,
    EyeOff,
} from 'lucide-react'
import './Settings.css'

const settingsSections = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'api', label: 'API Keys', icon: Key },
    { id: 'database', label: 'Database', icon: Database },
    { id: 'telegram', label: 'Telegram', icon: Send },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
]

export default function Settings() {
    const [activeTab, setActiveTab] = useState('profile')
    const [showApiKey, setShowApiKey] = useState(false)
    const [savedMsg, setSavedMsg] = useState(false)

    const handleSave = () => {
        setSavedMsg(true)
        setTimeout(() => setSavedMsg(false), 2000)
    }

    return (
        <motion.div
            className="settings-page"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Header */}
            <div className="settings-page__header">
                <h2 className="settings-page__title">
                    <SettingsIcon size={28} className="settings-page__title-icon" />
                    Settings
                </h2>
                <p className="settings-page__subtitle">Manage your account, API keys, and preferences.</p>
            </div>

            <div className="settings-layout">
                {/* Sidebar Tabs */}
                <div className="settings-tabs">
                    {settingsSections.map((section) => {
                        const Icon = section.icon
                        return (
                            <button
                                key={section.id}
                                className={`settings-tab ${activeTab === section.id ? 'settings-tab--active' : ''}`}
                                onClick={() => setActiveTab(section.id)}
                            >
                                <Icon size={18} />
                                <span>{section.label}</span>
                            </button>
                        )
                    })}
                </div>

                {/* Content Area */}
                <div className="settings-content">
                    {activeTab === 'profile' && (
                        <motion.div
                            className="settings-section"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            key="profile"
                        >
                            <h3 className="settings-section__title">
                                <User size={20} />
                                Profile Settings
                            </h3>
                            <p className="settings-section__desc">Manage your personal information and account details.</p>

                            <div className="settings-form">
                                <div className="form-group">
                                    <label className="form-label">Full Name</label>
                                    <input type="text" className="form-input" placeholder="Enter your name" id="settings-name" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Email Address</label>
                                    <input type="email" className="form-input" placeholder="you@example.com" id="settings-email" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Telegram ID</label>
                                    <input type="text" className="form-input" placeholder="@your_telegram_id" id="settings-telegram-id" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Plan</label>
                                    <div className="plan-badge">
                                        <Shield size={14} />
                                        <span>Free Plan</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'api' && (
                        <motion.div
                            className="settings-section"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            key="api"
                        >
                            <h3 className="settings-section__title">
                                <Key size={20} />
                                API Keys
                            </h3>
                            <p className="settings-section__desc">Manage your API keys for external integrations.</p>

                            <div className="settings-form">
                                <div className="form-group">
                                    <label className="form-label">Telegram Bot Token</label>
                                    <div className="form-input-wrapper">
                                        <input
                                            type={showApiKey ? 'text' : 'password'}
                                            className="form-input form-input--mono"
                                            placeholder="Enter your bot token"
                                            id="settings-bot-token"
                                        />
                                        <button
                                            className="form-input-action"
                                            onClick={() => setShowApiKey(!showApiKey)}
                                        >
                                            {showApiKey ? <EyeOff size={16} /> : <Eye size={16} />}
                                        </button>
                                        <button className="form-input-action">
                                            <Copy size={16} />
                                        </button>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Tesseract Path</label>
                                    <input
                                        type="text"
                                        className="form-input form-input--mono"
                                        placeholder="C:\Program Files\Tesseract-OCR\tesseract.exe"
                                        id="settings-tesseract-path"
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">qpdf Path</label>
                                    <input
                                        type="text"
                                        className="form-input form-input--mono"
                                        placeholder="C:\Program Files\qpdf\bin\qpdf.exe"
                                        id="settings-qpdf-path"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'database' && (
                        <motion.div
                            className="settings-section"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            key="database"
                        >
                            <h3 className="settings-section__title">
                                <Database size={20} />
                                Database Configuration
                            </h3>
                            <p className="settings-section__desc">Configure your PostgreSQL connection settings.</p>

                            <div className="settings-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Host</label>
                                        <input type="text" className="form-input" placeholder="localhost" />
                                    </div>
                                    <div className="form-group form-group--small">
                                        <label className="form-label">Port</label>
                                        <input type="text" className="form-input" placeholder="5432" />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Database Name</label>
                                    <input type="text" className="form-input" placeholder="ocr_platform" />
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Username</label>
                                        <input type="text" className="form-input" placeholder="postgres" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Password</label>
                                        <input type="password" className="form-input" placeholder="Enter password" />
                                    </div>
                                </div>
                                <div className="connection-status" style={{ color: 'var(--neutral-500)', background: 'var(--neutral-100)', borderColor: 'var(--neutral-200)' }}>
                                    <div className="connection-dot" style={{ background: 'var(--neutral-400)' }} />
                                    <span>Not connected</span>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'telegram' && (
                        <motion.div
                            className="settings-section"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            key="telegram"
                        >
                            <h3 className="settings-section__title">
                                <Send size={20} />
                                Telegram Settings
                            </h3>
                            <p className="settings-section__desc">Configure your Telegram bot for file storage and notifications.</p>

                            <div className="settings-form">
                                <div className="form-group">
                                    <label className="form-label">Bot Username</label>
                                    <input type="text" className="form-input" placeholder="@your_bot_username" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Storage Channel ID</label>
                                    <input type="text" className="form-input form-input--mono" placeholder="-100xxxxxxxxxx" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Max File Size</label>
                                    <div className="form-select-wrapper">
                                        <select className="form-select">
                                            <option>50 MB (Telegram Bot API Limit)</option>
                                            <option>20 MB</option>
                                            <option>2000 MB (Telegram Bot API Local)</option>
                                        </select>
                                        <ChevronDown size={16} className="form-select-icon" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'notifications' && (
                        <motion.div
                            className="settings-section"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            key="notifications"
                        >
                            <h3 className="settings-section__title">
                                <Bell size={20} />
                                Notification Preferences
                            </h3>
                            <p className="settings-section__desc">Choose what notifications you want to receive.</p>

                            <div className="settings-form">
                                <div className="toggle-row">
                                    <div className="toggle-info">
                                        <span className="toggle-label">Job Completed</span>
                                        <span className="toggle-desc">Get notified when a job finishes</span>
                                    </div>
                                    <label className="toggle">
                                        <input type="checkbox" defaultChecked />
                                        <span className="toggle__slider" />
                                    </label>
                                </div>
                                <div className="toggle-row">
                                    <div className="toggle-info">
                                        <span className="toggle-label">Job Failed</span>
                                        <span className="toggle-desc">Alert when a job encounters an error</span>
                                    </div>
                                    <label className="toggle">
                                        <input type="checkbox" defaultChecked />
                                        <span className="toggle__slider" />
                                    </label>
                                </div>
                                <div className="toggle-row">
                                    <div className="toggle-info">
                                        <span className="toggle-label">Daily Summary</span>
                                        <span className="toggle-desc">Receive a daily digest of all activity</span>
                                    </div>
                                    <label className="toggle">
                                        <input type="checkbox" />
                                        <span className="toggle__slider" />
                                    </label>
                                </div>
                                <div className="toggle-row">
                                    <div className="toggle-info">
                                        <span className="toggle-label">Telegram Notifications</span>
                                        <span className="toggle-desc">Send notifications via Telegram bot</span>
                                    </div>
                                    <label className="toggle">
                                        <input type="checkbox" defaultChecked />
                                        <span className="toggle__slider" />
                                    </label>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'appearance' && (
                        <motion.div
                            className="settings-section"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            key="appearance"
                        >
                            <h3 className="settings-section__title">
                                <Palette size={20} />
                                Appearance
                            </h3>
                            <p className="settings-section__desc">Customize the look and feel of your dashboard.</p>

                            <div className="settings-form">
                                <div className="theme-selector">
                                    <div className="theme-option theme-option--active">
                                        <div className="theme-preview theme-preview--light" />
                                        <span>Light</span>
                                    </div>
                                    <div className="theme-option">
                                        <div className="theme-preview theme-preview--dark" />
                                        <span>Dark</span>
                                    </div>
                                    <div className="theme-option">
                                        <div className="theme-preview theme-preview--auto" />
                                        <span>System</span>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Accent Color</label>
                                    <div className="color-picker">
                                        <div className="color-swatch color-swatch--active" style={{ background: '#8b5cf6' }} />
                                        <div className="color-swatch" style={{ background: '#0ea5e9' }} />
                                        <div className="color-swatch" style={{ background: '#10b981' }} />
                                        <div className="color-swatch" style={{ background: '#f43f5e' }} />
                                        <div className="color-swatch" style={{ background: '#f59e0b' }} />
                                        <div className="color-swatch" style={{ background: '#6366f1' }} />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* Save Bar */}
                    <div className="settings-save-bar">
                        <motion.button
                            className="btn btn--primary btn--glow"
                            onClick={handleSave}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            id="save-settings-btn"
                        >
                            {savedMsg ? (
                                <>
                                    <Check size={16} />
                                    Saved!
                                </>
                            ) : (
                                <>
                                    <Save size={16} />
                                    Save Changes
                                </>
                            )}
                        </motion.button>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}
