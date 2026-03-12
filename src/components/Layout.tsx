import { Outlet, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Cpu, 
  Zap, 
  Layers, 
  History, 
  Gamepad2,
  Menu,
  X,
  Radio
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { path: '/', label: '首頁', icon: BookOpen },
  { path: '/basics', label: '基礎概念', icon: Cpu },
  { path: '/encoding', label: '編碼原理', icon: Zap },
  { path: '/decoding', label: '解碼原理', icon: Layers },
  { path: '/history', label: '歷史發展', icon: History },
  { path: '/interactive', label: '互動演示', icon: Gamepad2 },
];

export default function Layout() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="app">
      <aside className={`sidebar ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-header">
          <motion.div 
            className="logo"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Radio className="logo-icon" />
            <span className="logo-text">Polar Code</span>
          </motion.div>
          <button 
            className="mobile-menu-close"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X size={24} />
          </button>
        </div>
        
        <nav className="sidebar-nav">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <motion.div
                key={item.path}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={item.path}
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.div
                      className="nav-indicator"
                      layoutId="nav-indicator"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              </motion.div>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <p className="footer-text">5G 通信編碼技術教學平台</p>
        </div>
      </aside>

      <main className="main-content">
        <header className="top-header">
          <button 
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
          <div className="header-content">
            <h1 className="header-title">
              <span className="gradient-text">Polar Code</span> 極化碼教學
            </h1>
            <p className="header-subtitle">探索 5G 通信的核心編碼技術</p>
          </div>
        </header>
        
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="content-wrapper"
        >
          <Outlet />
        </motion.div>
      </main>

      <style>{`
        .app {
          display: flex;
          min-height: 100vh;
        }

        .sidebar {
          position: fixed;
          left: 0;
          top: 0;
          width: 280px;
          height: 100vh;
          background: var(--background-secondary);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          z-index: 100;
          transition: transform 0.3s ease;
        }

        .sidebar-header {
          padding: 1.5rem;
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .logo-icon {
          width: 36px;
          height: 36px;
          color: var(--primary);
        }

        .logo-text {
          font-size: 1.5rem;
          font-weight: 700;
          background: var(--gradient-1);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .mobile-menu-close {
          display: none;
          background: none;
          border: none;
          color: var(--text);
          cursor: pointer;
        }

        .sidebar-nav {
          flex: 1;
          padding: 1rem;
          overflow-y: auto;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.875rem 1rem;
          margin-bottom: 0.5rem;
          border-radius: 0.75rem;
          color: var(--text-secondary);
          text-decoration: none;
          transition: all 0.2s;
          position: relative;
          overflow: hidden;
        }

        .nav-item:hover {
          background: var(--background-tertiary);
          color: var(--text);
        }

        .nav-item.active {
          background: var(--primary);
          color: white;
        }

        .nav-indicator {
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 3px;
          background: var(--secondary);
          border-radius: 0 3px 3px 0;
        }

        .sidebar-footer {
          padding: 1.5rem;
          border-top: 1px solid var(--border);
        }

        .footer-text {
          font-size: 0.875rem;
          color: var(--text-muted);
          text-align: center;
        }

        .main-content {
          flex: 1;
          margin-left: 280px;
          min-height: 100vh;
        }

        .top-header {
          padding: 2rem 3rem;
          background: var(--background-secondary);
          border-bottom: 1px solid var(--border);
        }

        .mobile-menu-toggle {
          display: none;
          background: none;
          border: none;
          color: var(--text);
          cursor: pointer;
          margin-bottom: 1rem;
        }

        .header-title {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .header-subtitle {
          color: var(--text-secondary);
          font-size: 1rem;
        }

        .content-wrapper {
          padding: 2rem 3rem;
        }

        @media (max-width: 1024px) {
          .main-content {
            margin-left: 0;
          }

          .sidebar {
            transform: translateX(-100%);
          }

          .sidebar.mobile-open {
            transform: translateX(0);
          }

          .mobile-menu-toggle {
            display: block;
          }

          .mobile-menu-close {
            display: block;
          }

          .content-wrapper {
            padding: 1.5rem;
          }

          .top-header {
            padding: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
}
