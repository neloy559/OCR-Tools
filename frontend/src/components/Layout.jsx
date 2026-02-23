import { useState } from 'react'
import { Outlet, NavLink, useLocation } from 'react-router-dom'
import {
    LayoutDashboard,
    Upload,
    FileText,
    Wrench,
    ListChecks,
    Settings,
    ChevronLeft,
    ChevronRight,
    Sparkles,
    ScanText,
    Bell,
    Search,
    User,
    Moon,
    Sun,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import './Layout.css'

const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/upload', icon: Upload, label: 'Upload' },
    { path: '/documents', icon: FileText, label: 'Documents' },
    { path: '/tools', icon: Wrench, label: 'Tools' },
    { path: '/jobs', icon: ListChecks, label: 'Jobs' },
    { path: '/settings', icon: Settings, label: 'Settings' },
]

export default function Layout() {
    const [collapsed, setCollapsed] = useState(false)
    const [searchFocused, setSearchFocused] = useState(false)
    const location = useLocation()

    const pageTitle = navItems.find(item => item.path === location.pathname)?.label || 'Dashboard'

    return (
        <div className="layout">
            {/* Sidebar */}
            <motion.aside
                className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''}`}
                animate={{ width: collapsed ? 80 : 260 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            >
                {/* Logo */}
                <div className="sidebar__logo">
                    <div className="sidebar__logo-icon">
                        <ScanText size={28} />
                    </div>
                    <AnimatePresence>
                        {!collapsed && (
                            <motion.div
                                className="sidebar__logo-text"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                transition={{ duration: 0.2 }}
                            >
                                <span className="sidebar__logo-name">OCR Platform</span>
                                <span className="sidebar__logo-version">v1.0</span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Navigation */}
                <nav className="sidebar__nav">
                    {navItems.map((item) => {
                        const Icon = item.icon
                        const isActive = location.pathname === item.path
                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={`sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}
                                title={collapsed ? item.label : undefined}
                            >
                                <div className="sidebar__link-icon-wrapper">
                                    <Icon size={20} strokeWidth={isActive ? 2.2 : 1.8} />
                                    {isActive && (
                                        <motion.div
                                            className="sidebar__link-glow"
                                            layoutId="nav-glow"
                                            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                                        />
                                    )}
                                </div>
                                <AnimatePresence>
                                    {!collapsed && (
                                        <motion.span
                                            className="sidebar__link-label"
                                            initial={{ opacity: 0, x: -8 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -8 }}
                                            transition={{ duration: 0.15 }}
                                        >
                                            {item.label}
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </NavLink>
                        )
                    })}
                </nav>

                {/* Collapse Toggle */}
                <button
                    className="sidebar__toggle"
                    onClick={() => setCollapsed(!collapsed)}
                    aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                >
                    {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                </button>

                {/* Sidebar Footer */}
                <AnimatePresence>
                    {!collapsed && (
                        <motion.div
                            className="sidebar__footer"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <div className="sidebar__promo">
                                <Sparkles size={16} />
                                <span>AI-Powered OCR</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.aside>

            {/* Main Content */}
            <div className="main-content">
                {/* Top Header */}
                <header className="topbar">
                    <div className="topbar__left">
                        <h1 className="topbar__title">{pageTitle}</h1>
                    </div>

                    <div className="topbar__center">
                        <div className={`topbar__search ${searchFocused ? 'topbar__search--focused' : ''}`}>
                            <Search size={18} className="topbar__search-icon" />
                            <input
                                type="text"
                                placeholder="Search documents, jobs, tools..."
                                className="topbar__search-input"
                                onFocus={() => setSearchFocused(true)}
                                onBlur={() => setSearchFocused(false)}
                                id="global-search"
                            />
                            <kbd className="topbar__search-kbd">⌘K</kbd>
                        </div>
                    </div>

                    <div className="topbar__right">
                        <button className="topbar__icon-btn" id="notifications-btn" aria-label="Notifications">
                            <Bell size={20} />
                            <span className="topbar__notification-dot" />
                        </button>
                        <div className="topbar__avatar" id="user-avatar">
                            <User size={18} />
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="page-content">
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    >
                        <Outlet />
                    </motion.div>
                </main>
            </div>
        </div>
    )
}
