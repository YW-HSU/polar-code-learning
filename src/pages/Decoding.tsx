import { Layers, GitBranch, Binary } from 'lucide-react';
import Card, { Section } from '../components/Card';
import { MathDisplay } from '../components/MathBlock';
import CodeBlock from '../components/CodeBlock';

export default function Decoding() {
  return (
    <div className="decoding-page">
      <Section
        title="Successive Cancellation 解碼"
        subtitle="Polar 碼的經典解碼算法"
        icon={<Layers />}
      >
        <div className="decoding-intro">
          <p>
            Successive Cancellation (SC) 解碼是 Polar 碼的原生解碼算法，
            由 Arıkan 在 2009 年提出。它按照順序依次解碼每個比特，
            利用已經解碼的比特來幫助解碼當前比特。
          </p>

          <MathDisplay
            formula="\hat{u}_i = \begin{cases} 0, & i \in \mathcal{F} \\ h_i(y_1^N, \hat{u}_1^{i-1}), & i \notin \mathcal{F} \end{cases}"
          />
        </div>
      </Section>

      <Section
        title="SC 解碼原理"
        subtitle="逐比特解碼過程"
        icon={<GitBranch />}
      >
        <p>
          SC 解碼器按照索引順序依次解碼每個比特：
        </p>

        <div className="sc-steps">
          <Card className="step-card">
            <div className="step-number">1</div>
            <div className="step-content">
              <h4>計算 likelihood ratios</h4>
              <p>對於每個比特，計算其為 0 或 1 的可能性比率</p>
              <MathDisplay
                formula="L_N^{(i)}(y_1^N, \hat{u}_1^{i-1}) = \frac{W_N^{(i)}(y_1^N, \hat{u}_1^{i-1} | 0)}{W_N^{(i)}(y_1^N, \hat{u}_1^{i-1} | 1)}"
              />
            </div>
          </Card>

          <Card className="step-card">
            <div className="step-number">2</div>
            <div className="step-content">
              <h4>遞歸計算</h4>
              <p>利用樹狀結構遞歸計算 likelihood ratios</p>
              <MathDisplay
                formula="L_{2N}^{(2i-1)} = \frac{L_N^{(i)}(y_1^N, \hat{u}_{1,o}^{2i-2} \oplus \hat{u}_{1,e}^{2i-2}) L_N^{(i)}(y_{N+1}^{2N}, \hat{u}_{1,e}^{2i-2}) + 1}{L_N^{(i)}(y_1^N, \hat{u}_{1,o}^{2i-2} \oplus \hat{u}_{1,e}^{2i-2}) + L_N^{(i)}(y_{N+1}^{2N}, \hat{u}_{1,e}^{2i-2})}"
              />
            </div>
          </Card>

          <Card className="step-card">
            <div className="step-number">3</div>
            <div className="step-content">
              <h4>判決</h4>
              <p>根據 likelihood ratio 和凍結比特信息做出判決</p>
              <MathDisplay
                formula="\hat{u}_i = \begin{cases} 0, & L \geq 1 \text{ 或 } i \in \mathcal{F} \\ 1, & L < 1 \end{cases}"
              />
            </div>
          </Card>
        </div>
      </Section>

      <Section
        title="SC 解碼實現"
        subtitle="完整的 TypeScript 實現"
        icon={<Binary />}
      >
        <CodeBlock
          language="typescript"
          title="Successive Cancellation 解碼器"
          code={`// SC 解碼器實現
class SCDecoder {
  private N: number;
  private frozenBits: Set<number>;

  constructor(N: number, frozenBits: number[]) {
    this.N = N;
    this.frozenBits = new Set(frozenBits);
  }

  // SC 解碼主函數
  decode(y: number[]): number[] {
    const u: number[] = Array(this.N).fill(0);
    
    for (let i = 0; i < this.N; i++) {
      if (this.frozenBits.has(i)) {
        // 凍結比特設為 0
        u[i] = 0;
      } else {
        // 計算 likelihood ratio
        const lr = this.calculateLR(y, u, i);
        // 判決
        u[i] = lr >= 1 ? 0 : 1;
      }
    }
    
    return u;
  }

  // 遞歸計算 likelihood ratio
  private calculateLR(y: number[], u: number[], i: number): number {
    if (this.N === 1) {
      // 基礎情況：單個比特
      const p0 = this.channelProb(y[0], 0);
      const p1 = this.channelProb(y[0], 1);
      return p0 / p1;
    }

    const half = this.N / 2;
    
    if (i < half) {
      // 左子樹（奇數索引）
      const uOdd = u.slice(0, i).filter((_, idx) => idx % 2 === 0);
      const uEven = u.slice(0, i).filter((_, idx) => idx % 2 === 1);
      
      const uCombined = uOdd.map((val, idx) => val ^ (uEven[idx] || 0));
      
      const lr1 = this.calculateLR(y.slice(0, half), uCombined, i);
      const lr2 = this.calculateLR(y.slice(half), uEven, i);
      
      // f 函數
      return this.fFunction(lr1, lr2);
    } else {
      // 右子樹（偶數索引）
      const uOdd = u.slice(0, i - half).filter((_, idx) => idx % 2 === 0);
      const uEven = u.slice(0, i - half).filter((_, idx) => idx % 2 === 1);
      
      const uCombined = uOdd.map((val, idx) => val ^ (uEven[idx] || 0));
      
      const lr1 = this.calculateLR(y.slice(0, half), uCombined, i - half);
      const lr2 = this.calculateLR(y.slice(half), uEven, i - half);
      
      // g 函數
      return this.gFunction(lr1, lr2, u[i - half]);
    }
  }

  // f 函數：L(a,b) ≈ (ab+1)/(a+b)
  private fFunction(la: number, lb: number): number {
    return (la * lb + 1) / (la + lb + 1e-10);
  }

  // g 函數：L(a,b,u) = a^(1-2u) * b
  private gFunction(la: number, lb: number, u: number): number {
    return Math.pow(la, 1 - 2 * u) * lb;
  }

  // 信道概率（假設 BPSK 調製，AWGN 信道）
  private channelProb(y: number, x: number): number {
    const signal = x === 0 ? 1 : -1;
    return Math.exp(-Math.pow(y - signal, 2) / 2);
  }
}`}
        />
      </Section>

      <Section
        title="解碼複雜度"
        subtitle="性能分析"
        icon={<Layers />}
      >
        <div className="complexity-analysis">
          <Card>
            <h4>時間複雜度</h4>
            <MathDisplay formula="O(N \log N)" />
            <p>
              SC 解碼的時間複雜度為 O(N log N)，
              與 FFT 相當，遠低於 Turbo 碼的迭代解碼。
            </p>
          </Card>

          <Card>
            <h4>空間複雜度</h4>
            <MathDisplay formula="O(N)" />
            <p>
              需要線性空間存儲似然比和中间結果。
            </p>
          </Card>

          <Card>
            <h4>誤碼性能</h4>
            <p>
              在碼長較短時，SC 解碼性能不如 LDPC 和 Turbo 碼。
              但通過 <strong>SCL (Successive Cancellation List)</strong> 解碼
              可以顯著提升性能。
            </p>
          </Card>
        </div>
      </Section>

      <style>{`
        .decoding-page {
          max-width: 1000px;
          margin: 0 auto;
        }

        .decoding-intro {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .decoding-intro > p {
          color: var(--text-secondary);
          line-height: 1.8;
          font-size: 1rem;
        }

        .sc-steps {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-top: 1.5rem;
        }

        .step-card {
          display: flex;
          gap: 1.5rem;
          align-items: flex-start;
        }

        .step-number {
          width: 40px;
          height: 40px;
          background: var(--gradient-1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          color: white;
          flex-shrink: 0;
        }

        .step-content {
          flex: 1;
        }

        .step-content h4 {
          font-size: 1.125rem;
          margin-bottom: 1rem;
          color: var(--text);
        }

        .step-content p {
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.7;
          margin-top: 0.75rem;
        }

        .complexity-analysis {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
          margin-top: 1.5rem;
        }

        .complexity-analysis h4 {
          font-size: 1rem;
          color: var(--primary-light);
          margin-bottom: 0.75rem;
        }

        .complexity-analysis p {
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.7;
        }
      `}</style>
    </div>
  );
}
