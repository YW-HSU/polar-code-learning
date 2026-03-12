import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Zap, Layers, Gamepad2 } from 'lucide-react';
import Card from '../components/Card';

const features = [
  {
    icon: Cpu,
    title: '基礎概念',
    description: '了解 Polar Code 的核心思想與信道極化原理',
    color: '#0ea5e9',
    link: '/basics',
  },
  {
    icon: Zap,
    title: '編碼原理',
    description: '深入探討 Polar 編碼的數學基礎與實現',
    color: '#8b5cf6',
    link: '/encoding',
  },
  {
    icon: Layers,
    title: '解碼原理',
    description: '學習 successive cancellation 解碼算法',
    color: '#f472b6',
    link: '/decoding',
  },
  {
    icon: Gamepad2,
    title: '互動演示',
    description: '透過可視化互動深入理解編解碼過程',
    color: '#10b981',
    link: '/interactive',
  },
];

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="hero-content"
        >
          <h1 className="hero-title">
            掌握 <span className="gradient-text">Polar Code</span> 極化碼
          </h1>
          <p className="hero-subtitle">
            5G 通信的三大編碼方案之一，由土耳其教授 Erdal Arıkan 於 2009 年提出
            是第一種在理論上被證明可以達到信道容量的編碼方法
          </p>
          <div className="hero-actions">
            <Link to="/basics" className="btn btn-primary">
              開始學習 <ArrowRight size={18} />
            </Link>
            <Link to="/interactive" className="btn btn-secondary">
              互動演示
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero-visual"
        >
          <div className="polar-diagram">
            <div className="diagram-stage">輸入比特</div>
            <div className="diagram-arrow">↓</div>
            <div className="diagram-stage polar-stage">信道極化</div>
            <div className="diagram-arrow">↓</div>
            <div className="diagram-stage">可靠信道</div>
            <div className="diagram-arrow">↓</div>
            <div className="diagram-stage output-stage">編碼輸出</div>
          </div>
        </motion.div>
      </section>

      <section className="features-section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <h2 className="section-title">學習路徑</h2>
          <p className="section-description">
            系統化的學習內容，從基礎到進階逐步掌握
          </p>
        </motion.div>

        <div className="features-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Link to={feature.link} className="feature-card-link">
                  <Card className="feature-card">
                    <div 
                      className="feature-icon"
                      style={{ background: `linear-gradient(135deg, ${feature.color}22, ${feature.color}11)` }}
                    >
                      <Icon size={28} style={{ color: feature.color }} />
                    </div>
                    <h3 className="feature-title">{feature.title}</h3>
                    <p className="feature-description">{feature.description}</p>
                    <div className="feature-arrow">
                      <ArrowRight size={18} />
                    </div>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="stats-section">
        <div className="stats-grid">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="stat-card"
          >
            <div className="stat-number">2009</div>
            <div className="stat-label">Polar Code 誕生</div>
          </motion.div>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="stat-card"
          >
            <div className="stat-number">N=2ⁿ</div>
            <div className="stat-label">碼長要求</div>
          </motion.div>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="stat-card"
          >
            <div className="stat-number">5G</div>
            <div className="stat-label">eMBB 控制信道</div>
          </motion.div>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="stat-card"
          >
            <div className="stat-number">100%</div>
            <div className="stat-label">理論可達容量</div>
          </motion.div>
        </div>
      </section>

      <style>{`
        .home {
          max-width: 1200px;
          margin: 0 auto;
        }

        .hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          padding: 3rem 0;
          align-items: center;
        }

        .hero-title {
          font-size: 3rem;
          font-weight: 700;
          line-height: 1.2;
          margin-bottom: 1.5rem;
        }

        .hero-subtitle {
          font-size: 1.125rem;
          color: var(--text-secondary);
          margin-bottom: 2rem;
          line-height: 1.8;
        }

        .hero-actions {
          display: flex;
          gap: 1rem;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.875rem 1.5rem;
          border-radius: 0.75rem;
          font-weight: 500;
          text-decoration: none;
          transition: all 0.2s;
        }

        .btn-primary {
          background: var(--gradient-1);
          color: white;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(14, 165, 233, 0.3);
        }

        .btn-secondary {
          background: var(--background-tertiary);
          color: var(--text);
          border: 1px solid var(--border);
        }

        .btn-secondary:hover {
          background: var(--background);
          border-color: var(--primary);
        }

        .hero-visual {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .polar-diagram {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          padding: 2rem;
          background: var(--background-secondary);
          border-radius: 1rem;
          border: 1px solid var(--border);
        }

        .diagram-stage {
          padding: 1rem 2rem;
          background: var(--background-tertiary);
          border-radius: 0.5rem;
          text-align: center;
          font-weight: 500;
          font-size: 0.875rem;
          border: 1px solid var(--border);
          transition: all 0.3s;
        }

        .diagram-stage:hover {
          border-color: var(--primary);
          transform: translateX(5px);
        }

        .diagram-stage.polar-stage {
          background: var(--gradient-1);
          border: none;
          color: white;
        }

        .diagram-stage.output-stage {
          background: var(--gradient-2);
          border: none;
          color: white;
        }

        .diagram-arrow {
          text-align: center;
          color: var(--primary);
          font-size: 1.5rem;
        }

        .features-section {
          margin-top: 4rem;
        }

        .section-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .section-title {
          font-size: 2rem;
          font-weight: 600;
          margin-bottom: 0.75rem;
        }

        .section-description {
          color: var(--text-secondary);
          font-size: 1rem;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
        }

        .feature-card-link {
          text-decoration: none;
          display: block;
        }

        .feature-card {
          position: relative;
          overflow: hidden;
          cursor: pointer;
        }

        .feature-icon {
          width: 56px;
          height: 56px;
          border-radius: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1rem;
        }

        .feature-title {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: var(--text);
        }

        .feature-description {
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.6;
        }

        .feature-arrow {
          position: absolute;
          right: 1rem;
          bottom: 1rem;
          color: var(--primary);
          opacity: 0;
          transform: translateX(-10px);
          transition: all 0.2s;
        }

        .feature-card:hover .feature-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        .stats-section {
          margin-top: 4rem;
          padding: 3rem 0;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
        }

        .stat-card {
          background: var(--background-secondary);
          border-radius: 1rem;
          padding: 2rem;
          text-align: center;
          border: 1px solid var(--border);
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 700;
          background: var(--gradient-1);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        @media (max-width: 968px) {
          .hero {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .hero-title {
            font-size: 2rem;
          }

          .hero-visual {
            order: -1;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
