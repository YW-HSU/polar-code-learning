import { motion } from 'framer-motion';
import { History as HistoryIcon, Calendar, Award, TrendingUp, Radio } from 'lucide-react';
import Card, { Section } from '../components/Card';
import CodeBlock from '../components/CodeBlock';

const timeline = [
  {
    year: '2008',
    title: '信道極化理論提出',
    description: 'Erdal Arıkan 發現信道極化現象，為 Polar 碼的誕生奠定基礎',
    icon: Calendar,
    color: '#0ea5e9',
  },
  {
    year: '2009',
    title: 'Polar Code 誕生',
    description: '"Channel Coding: A Channel Polarization Approach" 發表在 IEEE IT，標誌著 Polar 碼正式誕生',
    icon: Award,
    color: '#8b5cf6',
    highlight: true,
  },
  {
    year: '2013',
    title: 'SCL 解碼算法',
    description: 'Tal 和 Vardy 提出 Successive Cancellation List 解碼，大幅提升性能',
    icon: TrendingUp,
    color: '#f472b6',
  },
  {
    year: '2016',
    title: '入選 5G 標準',
    description: '3GPP RAN1 #87 次會議確定 Polar 碼為 5G eMBB 控制信道編碼方案',
    icon: Radio,
    color: '#10b981',
    highlight: true,
  },
  {
    year: '2019',
    title: '5G 商用元年',
    description: '全球首個 5G 網絡部署，Polar 碼開始大規模商用',
    icon: Award,
    color: '#f59e0b',
  },
  {
    year: '2020+',
    title: '持續演進',
    description: 'Polar 碼在 5G-Advanced 和 6G 研究中的應用持續擴展',
    icon: History,
    color: '#0ea5e9',
  },
];

export default function History() {
  return (
    <div className="history-page">
      <Section
        title="Polar Code 發展歷程"
        subtitle="從理論突破到 5G 標準"
        icon={<HistoryIcon />}
      >
        <div className="timeline-container">
          <div className="timeline-line" />
          {timeline.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.year}
                className={`timeline-item ${item.highlight ? 'highlight' : ''}`}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="timeline-marker">
                  <div 
                    className="marker-icon"
                    style={{ background: item.color }}
                  >
                    <Icon size={18} />
                  </div>
                </div>
                <Card className={`timeline-content ${item.highlight ? 'highlight' : ''}`}>
                  <div className="timeline-year">{item.year}</div>
                  <h4 className="timeline-title">{item.title}</h4>
                  <p className="timeline-description">{item.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Section>

      <Section
        title="創始人：Erdal Arıkan"
        subtitle="土耳其科學家的傳奇故事"
        icon={<Award />}
      >
        <div className="founder-section">
          <Card className="founder-card">
            <div className="founder-info">
              <h4>Prof. Erdal Arıkan</h4>
              <p className="founder-title">土耳其畢爾肯大學 電子與電氣工程系</p>
              <div className="founder-achievements">
                <div className="achievement-item">
                  <strong>IEEE Claude E. Shannon Award</strong>
                  <span>2020 年，信息論領域最高榮譽</span>
                </div>
                <div className="achievement-item">
                  <strong>IEEE Richard W. Hamming Medal</strong>
                  <span>2019 年，表彰在信息科學的傑出貢獻</span>
                </div>
                <div className="achievement-item">
                  <strong>TÜBİTAK Science Award</strong>
                  <span>2010 年，土耳其最高科學獎</span>
                </div>
              </div>
            </div>
          </Card>

          <CodeBlock
            language="typescript"
            title="經典論文：2009 年 IEEE IT"
            code={`// 來自 "Channel Coding: A Channel Polarization Approach"
// IEEE Transactions on Information Theory, 2009

// Arıkan 教授的開創性發現：
// 通過遞歸地組合和分裂信道，可以實現信道極化

const channelPolarization = {
  // 核矩陣
  F: [[1, 0], 
      [1, 1]],
  
  // 遞歸構造
  G_N: (n) => {
    if (n === 1) return [[1, 0], [1, 1]];
    const G_prev = G_N(n - 1);
    // G_N = B_N * F^(⊗n)
    return kroneckerProduct(F, G_prev);
  },
  
  // 主要定理
  theorem: {
    statement: "當 N → ∞ 時，子信道極化為兩類：" +
               "一部分成為無噪聲信道，一部分成為全噪聲信道",
    capacity: "信息傳輸速率可達信道容量 C(W)",
    complexity: "編解碼複雜度 O(N log N)"
  }
};`}
          />
        </div>
      </Section>

      <Section
        title="5G 標準化歷程"
        subtitle="從學術到產業的跨越"
        icon={<Radio />}
      >
        <div className="standard-section">
          <Card>
            <h4>3GPP 標準化時間線</h4>
            <table className="standard-table">
              <thead>
                <tr>
                  <th>會議</th>
                  <th>時間</th>
                  <th>重要決定</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>RAN1 #85</td>
                  <td>2016.05</td>
                  <td>開始討論 5G 信道編碼方案</td>
                </tr>
                <tr>
                  <td>RAN1 #86</td>
                  <td>2016.08</td>
                  <td>Polar 碼性能得到驗證</td>
                </tr>
                <tr>
                  <td>RAN1 #87</td>
                  <td>2016.11</td>
                  <td><strong>Polar 碼入選 eMBB 控制信道</strong></td>
                </tr>
                <tr>
                  <td>RAN1 #88</td>
                  <td>2017.02</td>
                  <td>完成 Polar 碼詳細設計</td>
                </tr>
                <tr>
                  <td>RAN1 #89</td>
                  <td>2017.05</td>
                  <td>5G NR 標準第一版完成</td>
                </tr>
              </tbody>
            </table>
          </Card>

          <div className="standard-comparison">
            <h4>5G 三大編碼方案對比</h4>
            <div className="comparison-grid">
              <Card className="comparison-card">
                <div className="tech-name">Polar Code</div>
                <ul>
                  <li>✓ eMBB 控制信道</li>
                  <li>✓ 短碼性能優異</li>
                  <li>✓ 理論可達容量</li>
                </ul>
              </Card>
              <Card className="comparison-card">
                <div className="tech-name">LDPC</div>
                <ul>
                  <li>✓ eMBB 數據信道</li>
                  <li>✓ 長碼性能優異</li>
                  <li>✓ 解碼並行度高</li>
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </Section>

      <style>{`
        .history-page {
          max-width: 1000px;
          margin: 0 auto;
        }

        .timeline-container {
          position: relative;
          padding: 2rem 0;
        }

        .timeline-line {
          position: absolute;
          left: 2rem;
          top: 0;
          bottom: 0;
          width: 2px;
          background: var(--border);
        }

        .timeline-item {
          position: relative;
          padding-left: 5rem;
          margin-bottom: 2rem;
        }

        .timeline-item.highlight .timeline-content {
          border-color: var(--primary);
          background: linear-gradient(135deg, rgba(14, 165, 233, 0.1), var(--background-secondary));
        }

        .timeline-marker {
          position: absolute;
          left: 0;
          width: 4rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .marker-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          box-shadow: 0 0 0 4px var(--background);
        }

        .timeline-content {
          transition: all 0.3s;
        }

        .timeline-content.highlight {
          border-width: 2px;
        }

        .timeline-year {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          background: var(--primary);
          color: white;
          border-radius: 1rem;
          font-size: 0.75rem;
          font-weight: 600;
          margin-bottom: 0.75rem;
        }

        .timeline-title {
          font-size: 1.125rem;
          color: var(--text);
          margin-bottom: 0.5rem;
        }

        .timeline-description {
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.7;
        }

        .founder-section {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .founder-card {
          overflow: hidden;
        }

        .founder-info h4 {
          font-size: 1.25rem;
          color: var(--text);
          margin-bottom: 0.5rem;
        }

        .founder-title {
          color: var(--text-secondary);
          font-size: 0.875rem;
          margin-bottom: 1.5rem;
        }

        .founder-achievements {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .achievement-item {
          padding: 1rem;
          background: var(--background-tertiary);
          border-radius: 0.5rem;
        }

        .achievement-item strong {
          display: block;
          color: var(--primary-light);
          margin-bottom: 0.5rem;
          font-size: 0.875rem;
        }

        .achievement-item span {
          color: var(--text-secondary);
          font-size: 0.75rem;
        }

        .standard-section {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .standard-section h4 {
          font-size: 1.125rem;
          color: var(--text);
          margin-bottom: 1rem;
        }

        .standard-table {
          width: 100%;
          border-collapse: collapse;
        }

        .standard-table th,
        .standard-table td {
          padding: 0.75rem 1rem;
          text-align: left;
          border-bottom: 1px solid var(--border);
        }

        .standard-table th {
          color: var(--primary-light);
          font-weight: 600;
          font-size: 0.875rem;
        }

        .standard-table td {
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .standard-comparison {
          margin-top: 1rem;
        }

        .comparison-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
        }

        .comparison-card {
          border-left: 3px solid var(--primary);
        }

        .tech-name {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--primary);
          margin-bottom: 1rem;
        }

        .comparison-card ul {
          list-style: none;
          padding: 0;
        }

        .comparison-card li {
          padding: 0.5rem 0;
          color: var(--text-secondary);
          font-size: 0.875rem;
          border-bottom: 1px solid var(--border);
        }

        .comparison-card li:last-child {
          border-bottom: none;
        }

        @media (max-width: 768px) {
          .timeline-line {
            left: 1rem;
          }

          .timeline-item {
            padding-left: 3.5rem;
          }

          .timeline-marker {
            width: 2rem;
          }

          .marker-icon {
            width: 32px;
            height: 32px;
          }
        }
      `}</style>
    </div>
  );
}
