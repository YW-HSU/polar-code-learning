import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Play, Eye, Binary, Radio } from 'lucide-react';
import Card, { Section } from '../components/Card';

// 信道極化
function polarizeChannels(zValues: number[]): number[] {
  const N = zValues.length;
  if (N === 1) return zValues;
  
  const half = N / 2;
  const upper = polarizeChannels(zValues.slice(0, half));
  const lower = polarizeChannels(zValues.slice(half));
  
  const result: number[] = [];
  for (let i = 0; i < half; i++) {
    // 較差的信道：Z(W⁻) = 2Z - Z²
    result.push(upper[i] + lower[i] - upper[i] * lower[i]);
    // 較好的信道：Z(W⁺) = Z²
    result.push(upper[i] * lower[i]);
  }
  
  return result;
}

export default function InteractiveDemo() {
  const [activeTab, setActiveTab] = useState<'polarization' | 'encoding' | 'decoding'>('polarization');
  const [numChannels, setNumChannels] = useState(4);
  const [initialZ, setInitialZ] = useState(0.5);

  // 計算極化後的 Bhattacharyya 參數
  const polarizedZ = useMemo(() => {
    const initial = Array(numChannels).fill(initialZ);
    return polarizeChannels(initial);
  }, [numChannels, initialZ]);

  // 排序後的極化結果
  const sortedZ = useMemo(() => {
    return [...polarizedZ].sort((a, b) => a - b);
  }, [polarizedZ]);

  return (
    <div className="interactive-page">
      <Section
        title="互動演示"
        subtitle="透過可視化深入理解 Polar Code"
        icon={<Eye />}
      >
        <div className="demo-tabs">
          <button
            className={`tab-btn ${activeTab === 'polarization' ? 'active' : ''}`}
            onClick={() => setActiveTab('polarization')}
          >
            <Radio size={18} />
            信道極化
          </button>
          <button
            className={`tab-btn ${activeTab === 'encoding' ? 'active' : ''}`}
            onClick={() => setActiveTab('encoding')}
          >
            <Binary size={18} />
            編碼過程
          </button>
          <button
            className={`tab-btn ${activeTab === 'decoding' ? 'active' : ''}`}
            onClick={() => setActiveTab('decoding')}
          >
            <Play size={18} />
            解碼過程
          </button>
        </div>
      </Section>

      {activeTab === 'polarization' && (
        <section className="demo-section">
          <div className="demo-intro">
            <h3>信道極化可視化</h3>
            <p>
              調整信道數量和初始 Bhattacharyya 參數，觀察信道極化現象。
              極化後，部分信道趨近於 0（可靠），部分趨近於 1（不可靠）。
            </p>
          </div>

          <div className="controls-panel">
            <div className="control-group">
              <label>信道數量 N</label>
              <div className="button-group">
                <button 
                  className={`btn-option ${numChannels === 2 ? 'active' : ''}`}
                  onClick={() => setNumChannels(2)}
                >2</button>
                <button 
                  className={`btn-option ${numChannels === 4 ? 'active' : ''}`}
                  onClick={() => setNumChannels(4)}
                >4</button>
                <button 
                  className={`btn-option ${numChannels === 8 ? 'active' : ''}`}
                  onClick={() => setNumChannels(8)}
                >8</button>
                <button 
                  className={`btn-option ${numChannels === 16 ? 'active' : ''}`}
                  onClick={() => setNumChannels(16)}
                >16</button>
              </div>
            </div>

            <div className="control-group">
              <label>初始 Z 值：<span className="gradient-text">{initialZ.toFixed(2)}</span></label>
              <input
                type="range"
                min="0.1"
                max="0.9"
                step="0.1"
                value={initialZ}
                onChange={(e) => setInitialZ(Number(e.target.value))}
                className="slider"
              />
            </div>
          </div>

          <div className="polarization-result">
            <Card>
              <h4>極化前</h4>
              <div className="channel-row">
                {Array(numChannels).fill(initialZ).map((z, i) => (
                  <div key={i} className="channel-box initial">
                    <div className="channel-label">W</div>
                    <div className="channel-value">Z={z.toFixed(2)}</div>
                  </div>
                ))}
              </div>
            </Card>

            <div className="polarization-arrow">↓ 極化</div>

            <Card>
              <h4>極化後（按可靠性排序）</h4>
              <div className="channel-row">
                {sortedZ.map((z, i) => (
                  <motion.div
                    key={i}
                    className={`channel-box ${z < 0.5 ? 'reliable' : 'unreliable'}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="channel-label">
                      {z < 0.5 ? '✓ 可靠' : '✗ 不可靠'}
                    </div>
                    <div className="channel-value">Z={z.toFixed(4)}</div>
                    <div 
                      className="quality-bar"
                      style={{
                        background: z < 0.5 
                          ? `linear-gradient(to top, var(--success), transparent)`
                          : `linear-gradient(to top, var(--error), transparent)`,
                        height: `${z < 0.5 ? (1 - z) * 100 : z * 100}%`
                      }}
                    />
                  </motion.div>
                ))}
              </div>
            </Card>

            <Card className="info-card">
              <h4>極化分析</h4>
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-label">可靠信道數</span>
                  <span className="stat-value">{sortedZ.filter(z => z < 0.5).length}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">不可靠信道數</span>
                  <span className="stat-value">{sortedZ.filter(z => z >= 0.5).length}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">碼率</span>
                  <span className="stat-value">
                    {(sortedZ.filter(z => z < 0.5).length / numChannels).toFixed(2)}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </section>
      )}

      {activeTab === 'encoding' && (
        <section className="demo-section">
          <div className="demo-intro">
            <h3>編碼過程演示</h3>
            <p>
              觀察信息比特如何通過生成矩陣變換為碼字。
            </p>
          </div>

          <EncodingDemo />
        </section>
      )}

      {activeTab === 'decoding' && (
        <section className="demo-section">
          <div className="demo-intro">
            <h3>SC 解碼過程演示</h3>
            <p>
              觀察 Successive Cancellation 解碼器如何逐比特解碼。
            </p>
          </div>

          <DecodingDemo />
        </section>
      )}

      <style>{`
        .interactive-page {
          max-width: 1200px;
          margin: 0 auto;
        }

        .demo-tabs {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .tab-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.25rem;
          background: var(--background-tertiary);
          border: 1px solid var(--border);
          border-radius: 0.5rem;
          color: var(--text-secondary);
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .tab-btn:hover {
          background: var(--background);
          border-color: var(--primary);
        }

        .tab-btn.active {
          background: var(--primary);
          border-color: var(--primary);
          color: white;
        }

        .demo-section {
          margin-top: 2rem;
        }

        .demo-intro {
          margin-bottom: 2rem;
        }

        .demo-intro h3 {
          font-size: 1.5rem;
          color: var(--text);
          margin-bottom: 0.75rem;
        }

        .demo-intro p {
          color: var(--text-secondary);
          line-height: 1.8;
        }

        .controls-panel {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
          padding: 1.5rem;
          background: var(--background-secondary);
          border-radius: 0.75rem;
        }

        .control-group {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .control-group label {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .button-group {
          display: flex;
          gap: 0.5rem;
        }

        .btn-option {
          padding: 0.5rem 1rem;
          background: var(--background-tertiary);
          border: 1px solid var(--border);
          border-radius: 0.375rem;
          color: var(--text);
          font-size: 0.875rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-option:hover {
          border-color: var(--primary);
        }

        .btn-option.active {
          background: var(--primary);
          border-color: var(--primary);
          color: white;
        }

        .slider {
          width: 100%;
          height: 8px;
          -webkit-appearance: none;
          background: var(--background-tertiary);
          border-radius: 4px;
          outline: none;
        }

        .slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 20px;
          height: 20px;
          background: var(--gradient-1);
          border-radius: 50%;
          cursor: pointer;
        }

        .polarization-result {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .polarization-result h4 {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .channel-row {
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
          justify-content: center;
        }

        .channel-box {
          padding: 1rem;
          border-radius: 0.5rem;
          text-align: center;
          min-width: 100px;
          position: relative;
          overflow: hidden;
          border: 1px solid var(--border);
        }

        .channel-box.initial {
          background: var(--background-tertiary);
        }

        .channel-box.reliable {
          background: rgba(16, 185, 129, 0.1);
          border-color: var(--success);
        }

        .channel-box.unreliable {
          background: rgba(239, 68, 68, 0.1);
          border-color: var(--error);
        }

        .channel-label {
          font-size: 0.75rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .channel-box.reliable .channel-label {
          color: var(--success);
        }

        .channel-box.unreliable .channel-label {
          color: var(--error);
        }

        .channel-value {
          font-size: 0.875rem;
          font-weight: 600;
          font-family: monospace;
        }

        .quality-bar {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          opacity: 0.3;
        }

        .polarization-arrow {
          text-align: center;
          font-size: 1.5rem;
          color: var(--primary);
        }

        .info-card {
          margin-top: 1rem;
        }

        .info-card h4 {
          margin-bottom: 1rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 1rem;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 1rem;
          background: var(--background-tertiary);
          border-radius: 0.5rem;
        }

        .stat-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-bottom: 0.5rem;
        }

        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary);
        }
      `}</style>
    </div>
  );
}

// 編碼演示組件
function EncodingDemo() {
  const [infoBits, setInfoBits] = useState([0, 1, 1, 0, 1, 0, 1, 1]);
  const frozenBits = [0, 1, 2, 4];

  // 生成矩陣 G_8
  const generateMatrix = (N: number): number[][] => {
    if (N === 2) return [[1, 0], [1, 1]];
    
    const half = N / 2;
    const smaller = generateMatrix(half);
    const result: number[][] = [];
    
    for (let i = 0; i < half; i++) {
      result.push([...smaller[i], ...Array(half).fill(0)]);
    }
    for (let i = 0; i < half; i++) {
      const row = [...smaller[i]];
      result.push([...row, ...row.map((v, j) => v ^ smaller[i][j])]);
    }
    
    return result;
  };

  const G = useMemo(() => generateMatrix(8), []);

  // 編碼
  const codeword = useMemo(() => {
    const x = Array(8).fill(0);
    for (let i = 0; i < 8; i++) {
      for (let j = 0; j < 8; j++) {
        x[j] = (x[j] + infoBits[i] * G[i][j]) % 2;
      }
    }
    return x;
  }, [infoBits, G]);

  return (
    <div className="encoding-demo">
      <Card>
        <h4>輸入信息比特</h4>
        <div className="bit-row">
          {infoBits.map((bit, i) => (
            <button
              key={i}
              className={`bit-btn ${frozenBits.includes(i) ? 'frozen' : ''}`}
              onClick={() => {
                const newBits = [...infoBits];
                newBits[i] = bit === 0 ? 1 : 0;
                setInfoBits(newBits);
              }}
            >
              <span className="bit-index">{i}</span>
              <span className="bit-value">{bit}</span>
              {frozenBits.includes(i) && <span className="frozen-tag">F</span>}
            </button>
          ))}
        </div>
        <p className="bit-note">點擊切換比特值，標記 F 的為凍結比特</p>
      </Card>

      <Card>
        <h4>生成矩陣 G₈</h4>
        <div className="matrix-display">
          {G.map((row, i) => (
            <div key={i} className="matrix-row">
              {row.map((val, j) => (
                <span key={j} className={`matrix-cell ${val ? 'one' : 'zero'}`}>
                  {val}
                </span>
              ))}
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h4>編碼輸出</h4>
        <div className="bit-row output">
          {codeword.map((bit, i) => (
            <div key={i} className={`bit-display ${bit ? 'one' : 'zero'}`}>
              {bit}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// 解碼演示組件
function DecodingDemo() {
  const [step, setStep] = useState(0);
  const receivedSignal = [1.2, -0.8, 0.5, -1.1, 0.9, -0.3, 1.5, -0.6];

  const decodeSteps = [
    { bit: 0, type: 'frozen', decision: 0, lr: '∞', description: '凍結比特，直接設為 0' },
    { bit: 1, type: 'info', decision: 1, lr: '2.3', description: 'LR > 1，判決為 1' },
    { bit: 2, type: 'frozen', decision: 0, lr: '∞', description: '凍結比特，直接設為 0' },
    { bit: 3, type: 'info', decision: 0, lr: '0.4', description: 'LR < 1，判決為 0' },
  ];

  return (
    <div className="decoding-demo">
      <Card>
        <h4>接收信號（LLR 值）</h4>
        <div className="signal-row">
          {receivedSignal.map((val, i) => (
            <div 
              key={i} 
              className={`signal-box ${val > 0 ? 'positive' : 'negative'}`}
              style={step >= i ? { opacity: 1 } : { opacity: 0.3 }}
            >
              <span className="signal-index">{i}</span>
              <span className="signal-value">{val.toFixed(1)}</span>
            </div>
          ))}
        </div>
      </Card>

      <div className="decode-controls">
        <button 
          className="control-btn"
          onClick={() => setStep(Math.max(0, step - 1))}
          disabled={step === 0}
        >
          上一步
        </button>
        <button 
          className="control-btn primary"
          onClick={() => setStep(Math.min(decodeSteps.length - 1, step + 1))}
        >
          {step < decodeSteps.length - 1 ? '下一步' : '完成'}
        </button>
      </div>

      <Card className="decode-step">
        <h4>解碼步驟 {step + 1} / {decodeSteps.length}</h4>
        {decodeSteps.slice(0, step + 1).map((s, i) => (
          <motion.div
            key={i}
            className={`decode-item ${i === step ? 'active' : ''}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="decode-bit">比特 {s.bit}</span>
            <span className="decode-type">{s.type === 'frozen' ? '凍結' : '信息'}</span>
            <span className="decode-lr">LR={s.lr}</span>
            <span className="decode-decision">→ {s.decision}</span>
            <span className="decode-desc">{s.description}</span>
          </motion.div>
        ))}
      </Card>
    </div>
  );
}
