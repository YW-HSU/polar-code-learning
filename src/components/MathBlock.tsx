import { useEffect } from 'react';
import katex from 'katex';

interface MathBlockProps {
  formula: string;
  displayMode?: boolean;
  className?: string;
}

export default function MathBlock({ 
  formula, 
  displayMode = false, 
  className = '' 
}: MathBlockProps) {
  useEffect(() => {
    // KaTeX 會在客戶端渲染
  }, [formula]);

  try {
    const rendered = katex.renderToString(formula, {
      displayMode,
      throwOnError: false,
      trust: true,
    });

    return (
      <span 
        className={className}
        dangerouslySetInnerHTML={{ __html: rendered }}
      />
    );
  } catch (error) {
    return <span className="math-error">公式渲染錯誤</span>;
  }
}

interface MathDisplayProps {
  formula: string;
  title?: string;
  description?: string;
}

export function MathDisplay({ formula, title, description }: MathDisplayProps) {
  return (
    <div className="math-display-container">
      {title && <h4 className="math-title">{title}</h4>}
      {description && <p className="math-description">{description}</p>}
      <div className="math-display">
        <MathBlock formula={formula} displayMode={true} />
      </div>
      <style>{`
        .math-display-container {
          margin: 2rem 0;
          padding: 1.5rem;
          background: var(--background-secondary);
          border-radius: 1rem;
          border: 1px solid var(--border);
        }

        .math-title {
          font-size: 1rem;
          font-weight: 600;
          color: var(--primary-light);
          margin-bottom: 0.5rem;
        }

        .math-description {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .math-display {
          overflow-x: auto;
          overflow-y: hidden;
        }
      `}</style>
    </div>
  );
}
