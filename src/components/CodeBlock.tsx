import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
}

export default function CodeBlock({ code, language = 'typescript', title }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-block-container">
      {title && <div className="code-title">{title}</div>}
      <div className="code-header">
        <span className="code-language">{language}</span>
        <motion.button
          className="copy-button"
          onClick={handleCopy}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? '已複製' : '複製'}
        </motion.button>
      </div>
      <pre className="code-block">
        <code>{code}</code>
      </pre>
      <style>{`
        .code-block-container {
          margin: 1.5rem 0;
          border-radius: 0.75rem;
          overflow: hidden;
          background: var(--background);
          border: 1px solid var(--border);
        }

        .code-title {
          padding: 0.75rem 1rem;
          background: var(--background-tertiary);
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-secondary);
          border-bottom: 1px solid var(--border);
        }

        .code-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.5rem 1rem;
          background: var(--background-secondary);
          border-bottom: 1px solid var(--border);
        }

        .code-language {
          font-size: 0.75rem;
          color: var(--primary-light);
          text-transform: uppercase;
          font-weight: 600;
        }

        .copy-button {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.375rem 0.75rem;
          background: var(--background-tertiary);
          border: none;
          border-radius: 0.375rem;
          color: var(--text-secondary);
          font-size: 0.75rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .copy-button:hover {
          background: var(--primary);
          color: white;
        }

        .code-block {
          padding: 1.5rem;
          overflow-x: auto;
          font-family: 'JetBrains Mono', 'Fira Code', monospace;
          font-size: 0.875rem;
          line-height: 1.7;
          color: var(--text);
        }

        .code-block ::selection {
          background: var(--primary);
          color: white;
        }
      `}</style>
    </div>
  );
}
