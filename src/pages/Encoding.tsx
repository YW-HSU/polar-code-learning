import { Zap, Calculator, Binary } from 'lucide-react';
import Card, { Section } from '../components/Card';
import { MathDisplay } from '../components/MathBlock';
import CodeBlock from '../components/CodeBlock';

export default function Encoding() {
  return (
    <div className="encoding-page">
      <Section
        title="Polar 編碼原理"
        subtitle="從數學到實現的完整過程"
        icon={<Zap />}
      >
        <div className="encoding-intro">
          <p>
            Polar 編碼的核心是<strong>生成矩陣 G_N</strong>，
            它通過 Kronecker 積遞歸構造。
          </p>

          <MathDisplay
            formula="G_N = B_N F^{\otimes n}"
            title="Polar 碼生成矩陣"
            description="其中 N=2ⁿ，F 是核矩陣，B_N 是置換矩陣"
          />

          <MathDisplay
            formula="F = \begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}, \quad F^{\otimes n} = F \otimes F^{\otimes (n-1)}"
          />
        </div>
      </Section>

      <Section
        title="Kronecker 積"
        subtitle="遞歸構造生成矩陣"
        icon={<Calculator />}
      >
        <p>
          Kronecker 積是構造 Polar 碼生成矩陣的關鍵運算：
        </p>

        <MathDisplay
          formula="F^{\otimes 2} = F \otimes F = \begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix} \otimes \begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 1 & 1 & 0 & 0 \\ 1 & 0 & 1 & 0 \\ 1 & 1 & 1 & 1 \end{bmatrix}"
          title="N=4 時的生成矩陣"
        />

        <Card>
          <h4>Kronecker 積計算規則</h4>
          <p className="math-note">
            對於矩陣 A (m×n) 和 B (p×q)，它們的 Kronecker 積 A ⊗ B 是一個 (mp×nq) 矩陣：
          </p>
          <MathDisplay
            formula="A \otimes B = \begin{bmatrix} a_{11}B & \cdots & a_{1n}B \\ \vdots & \ddots & \vdots \\ a_{m1}B & \cdots & a_{mn}B \end{bmatrix}"
          />
        </Card>
      </Section>

      <Section
        title="編碼過程"
        subtitle="從信息比特到碼字"
        icon={<Binary />}
      >
        <p>
          給定信息向量 u 和生成矩陣 G_N，編碼過程為：
        </p>

        <MathDisplay
          formula="x = u \cdot G_N"
          title="編碼公式"
          description="所有運算在 GF(2) 域上進行（模 2 加法）"
        />

        <CodeBlock
          language="typescript"
          title="Polar 編碼實現"
          code={`// Polar 編碼器實現
class PolarEncoder {
  private N: number;  // 碼長
  private G: number[][]; // 生成矩陣
  private frozenBits: number[]; // 凍結比特位置

  constructor(N: number, frozenBits: number[]) {
    this.N = N;
    this.frozenBits = frozenBits;
    this.G = this.generateMatrix(N);
  }

  // 生成矩陣 G_N = F^(⊗n)
  private generateMatrix(N: number): number[][] {
    if (N === 2) {
      return [[1, 0], [1, 1]];
    }
    
    const half = N / 2;
    const smaller = this.generateMatrix(half);
    
    // G_N = [G  0]
    //       [G  G]
    const result: number[][] = [];
    
    // 上半部分
    for (let i = 0; i < half; i++) {
      const row = [...smaller[i], ...Array(half).fill(0)];
      result.push(row);
    }
    
    // 下半部分
    for (let i = 0; i < half; i++) {
      const row = smaller[i].map((val, j) => val ^ smaller[i][j]);
      result.push([...smaller[i], ...row]);
    }
    
    return result;
  }

  // 編碼：x = u * G
  encode(u: number[]): number[] {
    const x: number[] = Array(this.N).fill(0);
    
    for (let i = 0; i < this.N; i++) {
      for (let j = 0; j < this.N; j++) {
        x[j] = (x[j] + u[i] * this.G[i][j]) % 2;
      }
    }
    
    return x;
  }
}

// 使用示例
const encoder = new PolarEncoder(8, [0, 1, 2, 4]);
const infoBits = [0, 0, 0, 1, 1, 0, 1, 1]; // 前 4 個是凍結比特
const codeword = encoder.encode(infoBits);
console.log('編碼結果:', codeword);`}
        />
      </Section>

      <Section
        title="凍結比特選擇"
        subtitle="如何選擇可靠的子信道"
        icon={<Zap />}
      >
        <p>
          在 Polar 編碼中，不可靠的子信道用於傳輸<strong>凍結比特</strong>（通常為 0），
          可靠的子信道用於傳輸信息比特。
        </p>

        <MathDisplay
          formula="\mathcal{A} \subset \{1, 2, \ldots, N\}, \quad |\mathcal{A}| = K"
          title="信息比特位置集合"
          description="選擇 K 個最可靠的子信道傳輸信息"
        />

        <Card>
          <h4>可靠性排序方法</h4>
          <ul className="method-list">
            <li>
              <strong>Bhattacharyya 參數：</strong>
              <span>計算每個子信道的 Z 值，選擇最小的 K 個</span>
            </li>
            <li>
              <strong>密度演化：</strong>
              <span>通過高斯近似計算誤碼率</span>
            </li>
            <li>
              <strong>極化權重：</strong>
              <span>3GPP 標準中使用的低複雜度方法</span>
            </li>
          </ul>
        </Card>
      </Section>

      <style>{`
        .encoding-page {
          max-width: 1000px;
          margin: 0 auto;
        }

        .encoding-intro {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .encoding-intro > p {
          color: var(--text-secondary);
          line-height: 1.8;
          font-size: 1rem;
        }

        .math-note {
          color: var(--text-secondary);
          font-size: 0.875rem;
          margin-bottom: 1rem;
        }

        .method-list {
          list-style: none;
          padding: 0;
        }

        .method-list li {
          padding: 1rem;
          background: var(--background-tertiary);
          border-radius: 0.5rem;
          margin-bottom: 0.75rem;
        }

        .method-list li strong {
          display: block;
          color: var(--primary-light);
          margin-bottom: 0.5rem;
          font-size: 0.875rem;
        }

        .method-list li span {
          color: var(--text-secondary);
          font-size: 0.875rem;
        }
      `}</style>
    </div>
  );
}
