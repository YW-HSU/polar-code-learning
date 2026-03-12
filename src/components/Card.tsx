import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = '', hover = true }: CardProps) {
  return (
    <motion.div
      className={`card ${className}`}
      {...(hover ? {
        whileHover: { y: -5, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' },
        transition: { duration: 0.2 }
      } : {})}
    >
      {children}
      <style>{`
        .card {
          background: var(--background-secondary);
          border-radius: 1rem;
          padding: 1.5rem;
          border: 1px solid var(--border);
          transition: border-color 0.2s;
        }

        .card:hover {
          border-color: var(--primary);
        }
      `}</style>
    </motion.div>
  );
}

interface SectionProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  icon?: ReactNode;
}

export function Section({ title, subtitle, children, icon }: SectionProps) {
  return (
    <section className="section">
      <div className="section-header">
        {icon && <div className="section-icon">{icon}</div>}
        <div>
          <h2 className="section-title">{title}</h2>
          {subtitle && <p className="section-subtitle">{subtitle}</p>}
        </div>
      </div>
      <div className="section-content">
        {children}
      </div>
      <style>{`
        .section {
          margin-bottom: 3rem;
        }

        .section-header {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .section-icon {
          width: 48px;
          height: 48px;
          background: var(--gradient-1);
          border-radius: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .section-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--text);
          margin-bottom: 0.25rem;
        }

        .section-subtitle {
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .section-content {
          padding-left: 0;
        }
      `}</style>
    </section>
  );
}
