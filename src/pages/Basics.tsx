import { Cpu, Lightbulb, Target, Zap } from 'lucide-react';
import Card, { Section } from '../components/Card';
import { MathDisplay } from '../components/MathBlock';
import CodeBlock from '../components/CodeBlock';

export default function Basics() {
  return (
    <div className="basics-page">
      <Section
        title="什麼是 Polar Code？"
        subtitle="理解信道極化的奧秘"
        icon={<Cpu />}
      >
        <div className="content-block">
          <p>
            Polar Code（極化碼）是由土耳其畢爾肯大學教授 Erdal Arıkan 於 2009 年提出的一種新型信道編碼方案。
            它是<strong>第一種在理論上被證明可以達到信道容量</strong>的編碼方法，
            在 2016 年被 3GPP 採納為 5G eMBB（增強移動寬帶）場景下控制信道的編碼方案。
          </p>
          
          <Card className="highlight-card">
            <div className="highlight-icon">
              <Lightbulb size={24} />
            </div>
            <div>
              <h4>核心思想：信道極化</h4>
              <p>
                通過<strong>信道組合</strong>和<strong>信道分裂</strong>兩個操作，
                將一組相同的信道轉換成兩極分化的子信道：
                一部分子信道的質量趨近於無噪聲信道，另一部分趨近於全噪聲信道。
                信息比特只在可靠的子信道上传輸。
              </p>
            </div>
          </Card>

          <div className="comparison-grid">
            <Card>
              <h4>傳統編碼方案</h4>
              <ul>
                <li>Turbo Code：接近容量，但複雜度高</li>
                <li>LDPC：性能優異，但理論證明困難</li>
                <li>卷積碼：實現簡單，但性能有限</li>
              </ul>
            </Card>
            <Card className="polar-card">
              <h4>Polar Code 優勢</h4>
              <ul>
                <li>✓ 理論可達信道容量</li>
                <li>✓ 編解碼複雜度低 O(N log N)</li>
                <li>✓ 確定性構造方法</li>
              </ul>
            </Card>
          </div>
        </div>
      </Section>

      <Section
        title="信道極化現象"
        subtitle="從直覺理解 Polar Code"
        icon={<Target />}
      >
        <p>
          信道極化是 Polar Code 的核心概念。讓我們通過一個簡單的例子來理解：
        </p>

        <MathDisplay
          formula="W: \{0,1\} \rightarrow \mathcal{Y}"
          title="原始信道"
          description="假設我們有一個二進制輸入離散輸出無記憶信道 W"
        />

        <p>
          通過將兩個相同的信道 W 組合，然後進行分裂，我們得到兩個新的子信道：
        </p>

        <MathDisplay
          formula="W^-: \text{較差的信道}, \quad W^+: \text{較好的信道}"
          title="信道分裂"
          description="分裂後的兩個子信道，一個質量變差，一個質量變好"
        />

        <div className="polarization-demo">
          <Card>
            <h4>極化過程示意</h4>
            <div className="polarization-diagram">
              <div className="polar-row">
                <span>原始信道：</span>
                <div className="channel-box">W</div>
                <div className="channel-box">W</div>
              </div>
              <div className="polar-arrow">↓ 組合 + 分裂</div>
              <div className="polar-row">
                <span>分裂後：</span>
                <div className="channel-box bad">W⁻</div>
                <div className="channel-box good">W⁺</div>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      <Section
        title="Bhattacharyya 參數"
        subtitle="衡量信道質量的指標"
        icon={<Zap />}
      >
        <p>
          Bhattacharyya 參數 Z(W) 用於衡量信道的可靠性，
          其值介於 0 和 1 之間：
        </p>

        <MathDisplay
          formula="Z(W) = \sum_{y \in \mathcal{Y}} \sqrt{W(y|0)W(y|1)}"
          title="Bhattacharyya 參數"
          description="Z(W) 越接近 0，信道越可靠；越接近 1，信道越不可靠"
        />

        <div className="explanation-grid">
          <Card>
            <div className="concept-header">
              <Zap size={20} />
              <h4>Z(W) ≈ 0</h4>
            </div>
            <p>信道幾乎無噪聲，非常可靠，適合傳輸信息比特</p>
          </Card>
          <Card>
            <div className="concept-header">
              <Zap size={20} />
              <h4>Z(W) ≈ 1</h4>
            </div>
            <p>信道完全噪聲，不可靠，用於傳輸凍結比特</p>
          </Card>
        </div>
      </Section>

      <Section
        title="碼長與極化"
        subtitle="碼長對極化效果的影響"
        icon={<Cpu />}
      >
        <p>
          Polar Code 的碼長必須是 2 的冪次，即 N = 2ⁿ。
          隨著碼長增加，極化現象越明顯：
        </p>

        <CodeBlock
          language="typescript"
          title="信道極化過程模擬"
          code={`// 信道極化模擬
interface Channel {
  z: number; // Bhattacharyya 參數
}

function polarize(channels: Channel[]): Channel[] {
  const N = channels.length;
  if (N === 1) return channels;
  
  // 遞歸極化
  const half = N / 2;
  const upper = polarize(channels.slice(0, half));
  const lower = polarize(channels.slice(half));
  
  // 組合和分裂
  const result: Channel[] = [];
  for (let i = 0; i < half; i++) {
    // 較差的信道
    result.push({
      z: upper[i].z + lower[i].z - upper[i].z * lower[i].z
    });
    // 較好的信道
    result.push({
      z: upper[i].z * lower[i].z
    });
  }
  
  return result;
}

// 模擬：從 4 個相同信道開始
const initialChannels = [
  { z: 0.5 }, { z: 0.5 }, { z: 0.5 }, { z: 0.5 }
];

const polarized = polarize(initialChannels);
console.log('極化後的 Bhattacharyya 參數：');
polarized.forEach((ch, i) => {
  console.log(\`子信道 \${i}: Z = \${ch.z.toFixed(4)}\`);
});
// 輸出：部分接近 0（可靠），部分接近 1（不可靠）`}
        />
      </Section>

      <style>{`
        .basics-page {
          max-width: 1000px;
          margin: 0 auto;
        }

        .content-block {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .content-block p {
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 1rem;
        }

        .highlight-card {
          display: flex;
          gap: 1rem;
          background: linear-gradient(135deg, rgba(14, 165, 233, 0.1), var(--background-secondary));
          border-color: var(--primary);
        }

        .highlight-icon {
          width: 48px;
          height: 48px;
          background: var(--gradient-1);
          border-radius: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
        }

        .highlight-card h4 {
          font-size: 1.125rem;
          margin-bottom: 0.5rem;
          color: var(--text);
        }

        .highlight-card p {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin: 0;
        }

        .comparison-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
          margin-top: 1.5rem;
        }

        .polar-card {
          border-color: var(--primary);
          background: linear-gradient(135deg, rgba(14, 165, 233, 0.1), var(--background-secondary));
        }

        .comparison-grid h4 {
          font-size: 1rem;
          margin-bottom: 0.75rem;
          color: var(--text);
        }

        .comparison-grid ul {
          list-style: none;
          padding: 0;
        }

        .comparison-grid li {
          padding: 0.5rem 0;
          color: var(--text-secondary);
          font-size: 0.875rem;
          border-bottom: 1px solid var(--border);
        }

        .comparison-grid li:last-child {
          border-bottom: none;
        }

        .polarization-demo {
          margin-top: 1.5rem;
        }

        .polarization-demo h4 {
          font-size: 1rem;
          margin-bottom: 1rem;
          color: var(--text);
        }

        .polarization-diagram {
          padding: 1rem;
        }

        .polar-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .polar-row > span {
          font-size: 0.875rem;
          color: var(--text-secondary);
          min-width: 80px;
        }

        .channel-box {
          padding: 0.5rem 1rem;
          background: var(--background-tertiary);
          border-radius: 0.5rem;
          font-family: monospace;
          font-size: 0.875rem;
          border: 1px solid var(--border);
        }

        .channel-box.good {
          background: rgba(16, 185, 129, 0.2);
          border-color: var(--success);
          color: var(--success);
        }

        .channel-box.bad {
          background: rgba(239, 68, 68, 0.2);
          border-color: var(--error);
          color: var(--error);
        }

        .polar-arrow {
          padding: 0.5rem;
          text-align: center;
          color: var(--primary);
          font-size: 0.875rem;
        }

        .explanation-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-top: 1.5rem;
        }

        .concept-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.75rem;
          color: var(--primary-light);
        }

        .concept-header h4 {
          font-size: 1rem;
          font-weight: 600;
        }

        .concept-header p {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }
      `}</style>
    </div>
  );
}
