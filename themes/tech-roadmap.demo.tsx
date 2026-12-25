import {
  type DesignSystem,
  MorphElement,
  type Page,
  type SlideTransition,
  Step,
  Steps,
  useIsActivePage,
  useSlidePageNumber,
} from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';

// 示範檔不能匯入本地素材，所以字型走 CDN；正式簡報用 assets/fonts/ 的離線字型
const TR_STYLE_ID = 'osd-styles-tech-roadmap-demo';

export const design: DesignSystem = {
  palette: { bg: '#e8ecea', text: '#0f3329', accent: '#f0661b' },
  fonts: {
    display: '"IBM Plex Sans TC", "Microsoft JhengHei", "PingFang TC", sans-serif',
    body: '"IBM Plex Sans TC", "Microsoft JhengHei", "PingFang TC", sans-serif',
  },
  typeScale: { hero: 128, body: 32 },
  radius: 0,
};

const ink = '#0f3329'; // 墨綠：文字、軸線、表頭
const can = '#2f7a61'; // 綠：AI 可以做的部分
const human = '#f0661b'; // 橘：人要接手的部分（填色）
const humanInk = '#ad430a'; // 橘的文字版
const muted = '#4a6158';
const line = '#b3c1ba';
const pale = '#d2dcd7';
const white = '#ffffff';
const seam = { green: '#5d9b86', orange: '#f79a68' }; // 沉積層之間的縫
const missed = '#f4cdb7'; // 淺橘：沒做到的部分
const inRange = '#8dbba9'; // 淺綠：區間

const PAD = 120;
const IN = 0.25; // 新頁淡入後才開始進場動畫
const OUT = 'cubic-bezier(0, 0, 0.2, 1)';

const TR_CSS = `
@import url('https://cdn.jsdelivr.net/npm/@fontsource/ibm-plex-sans-tc@6/400.css');
@import url('https://cdn.jsdelivr.net/npm/@fontsource/ibm-plex-sans-tc@6/700.css');
@keyframes tr-x { from { transform: scaleX(0) } to { transform: scaleX(1) } }
@keyframes tr-y { from { transform: scaleY(0) } to { transform: scaleY(1) } }
@keyframes tr-draw { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }
@keyframes tr-in { from { opacity: 0 } to { opacity: 1 } }
@keyframes tr-node { from { opacity: 0; transform: scale(0.2) rotate(45deg) } to { opacity: 1; transform: scale(1) rotate(45deg) } }
@keyframes tr-layers { from { clip-path: inset(100% 0 0 0) } to { clip-path: inset(0 0 0 0) } }
@keyframes tr-run { from { offset-distance: 0% } to { offset-distance: 100% } }
@keyframes tr-tilt { from { transform: rotate(0deg) } to { transform: rotate(-30.6deg) } }
/* 放在 Step 裡的動畫：等那一步出現才播 */
[data-tr-live] [data-osd-step="revealed"] [data-tr-on] { animation: var(--tr-a) }
@media (prefers-reduced-motion: reduce) { [data-tr], [data-tr-on] { animation: none !important } }
`;
if (typeof document !== 'undefined') {
  let el = document.getElementById(TR_STYLE_ID);
  if (!el) {
    el = document.createElement('style');
    el.id = TR_STYLE_ID;
    document.head.appendChild(el);
  }
  if (el.textContent !== TR_CSS) el.textContent = TR_CSS;
}

/* 只在觀眾正在看的頁面播放；縮圖與匯出直接顯示完成畫面 */
const useAnim = () => {
  const live = useIsActivePage();
  return (a: string): CSSProperties => ({ animation: live ? a : undefined });
};

// Step 裡的圖形用這個，不能用 useAnim（那是換頁時就開始播）
const OnStep = ({ a, style, children }: { a: string; style?: CSSProperties; children?: ReactNode }) => (
  <div data-tr-on="" style={{ ...style, '--tr-a': a } as CSSProperties}>
    {children}
  </div>
);

const Fade = ({ d = 0, style, children }: { d?: number; style?: CSSProperties; children: ReactNode }) => {
  const a = useAnim();
  return (
    <div data-tr style={{ ...style, ...a(`tr-in 0.35s ${IN + d}s ease-out both`) }}>
      {children}
    </div>
  );
};

/* ---------- 路線圖軌道：告訴觀眾現在講到哪一段 ---------- */

const TRACK_W = 1500;
const Lane = ({ from, to, total, now, children }: { from: number; to: number; total: number; now: number; children: string }) => {
  const x = ((from - 1) / total) * TRACK_W;
  const w = ((to - from + 1) / total) * TRACK_W;
  const on = now >= from && now <= to;
  return (
    <div style={{ position: 'absolute', left: x, width: w - 6, top: 0 }}>
      <div style={{ height: 8, background: now > to ? can : pale }} />
      <div style={{ marginTop: 10, fontSize: 22, lineHeight: 1.2, fontWeight: on ? 700 : 400, color: on ? ink : muted, whiteSpace: 'nowrap' }}>
        {children}
      </div>
    </div>
  );
};

// 章節與頁碼範圍；增刪頁面時改這裡
const Track = ({ now, total }: { now: number; total: number }) => (
  <>
    <Lane from={1} to={1} total={total} now={now}>封面</Lane>
    <Lane from={2} to={4} total={total} now={now}>能力邊界</Lane>
    <Lane from={5} to={5} total={total} now={now}>你的工具</Lane>
    <Lane from={6} to={7} total={total} now={now}>產業現況</Lane>
  </>
);

const Footer = () => {
  const { current, total } = useSlidePageNumber();
  return (
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 1000, height: 50 }}>
      <Track now={current} total={total} />
      <MorphElement id="now">
        <div style={{ position: 'absolute', left: ((current - 0.5) / total) * TRACK_W - 14, top: -10, width: 28, height: 28, borderRadius: 14, background: human }} />
      </MorphElement>
      <div style={{ position: 'absolute', right: 0, top: -6, fontSize: 24, fontWeight: 700 }}>
        {current} / {total}
      </div>
    </div>
  );
};

/* ---------- 版面骨架 ---------- */

const Frame = ({ children }: { children: ReactNode }) => (
  <div
    data-tr-live={useIsActivePage() ? '' : undefined}
    style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      overflow: 'hidden',
      background: 'var(--osd-bg)',
      color: 'var(--osd-text)',
      fontFamily: 'var(--osd-font-body)',
      fontSize: 'var(--osd-size-body)',
      lineHeight: 1.5,
    }}
  >
    {children}
    <Footer />
  </div>
);

const Title = ({ children, sub }: { children: ReactNode; sub?: ReactNode }) => (
  <header style={{ position: 'absolute', left: PAD, right: PAD, top: 68 }}>
    <h2 style={{ fontFamily: 'var(--osd-font-display)', fontSize: 64, fontWeight: 700, lineHeight: 1.25, margin: 0 }}>
      {children}
    </h2>
    {sub ? <p style={{ fontSize: 30, color: muted, margin: '10px 0 0' }}>{sub}</p> : null}
  </header>
);

// 有數據的頁面一律附來源、日期、是否預印本
const Source = ({ children }: { children: ReactNode }) => (
  <p style={{ position: 'absolute', left: PAD, right: PAD, top: 934, fontSize: 22, lineHeight: 1.4, color: muted, margin: 0 }}>
    {children}
  </p>
);

/* ---------- 里程碑節點 ---------- */

const Node = ({ x, y, size = 30, fill, d = 0 }: { x: number; y: number; size?: number; fill: string; d?: number }) => {
  const a = useAnim();
  return (
    <div
      data-tr
      style={{
        position: 'absolute',
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        background: fill,
        transform: 'rotate(45deg)',
        ...a(`tr-node 0.3s ${IN + d}s ${OUT} both`),
      }}
    />
  );
};

/* ---------- 橫條圖 ---------- */

// from 有值時畫成區間（例如 46.3–63.2）
const Bar = ({
  name,
  value,
  from = 0,
  label,
  scale,
  fill = human,
  d = 0,
  nameW = 380,
  h = 104,
  full,
}: {
  name: ReactNode;
  value: number;
  from?: number;
  label: string;
  scale: number;
  fill?: string;
  d?: number;
  nameW?: number;
  h?: number;
  full?: number; // 畫出滿分的底，例如 100%；沒達到的部分是淺橘
}) => {
  const a = useAnim();
  return (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center', height: h }}>
      {full ? (
        <div style={{ position: 'absolute', left: nameW, width: full * scale, height: 48, background: missed }} />
      ) : null}
      {full && from ? (
        <div data-tr style={{ position: 'absolute', left: nameW, width: from * scale, height: 48, background: fill, transformOrigin: '0 50%', ...a(`tr-x 0.4s ${IN + d}s ${OUT} both`) }} />
      ) : null}
      <div style={{ width: nameW, flexShrink: 0, fontSize: 32, fontWeight: 700, lineHeight: 1.25 }}>{name}</div>
      <div style={{ width: from * scale, flexShrink: 0 }} />
      <div
        data-tr
        style={{
          width: (value - from) * scale,
          position: 'relative',
          flexShrink: 0,
          height: 48,
          background: full && from ? inRange : fill,
          transformOrigin: '0 50%',
          ...a(`tr-x 0.6s ${IN + d + (full && from ? 0.35 : 0)}s ${OUT} both`),
        }}
      />
      <Fade d={d + 0.5} style={{ marginLeft: 20 + (full ? (full - value) * scale : 0), fontSize: 36, fontWeight: 700, whiteSpace: 'nowrap' }}>
        {label}
      </Fade>
    </div>
  );
};

/* ---------- 表格 ---------- */

const Head = ({ cols, children }: { cols: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: cols, background: ink, color: white, fontSize: 28, fontWeight: 700, height: 64, alignItems: 'center' }}>
    {children}
  </div>
);

const Row = ({ cols, h, d = 0, children }: { cols: string; h: number; d?: number; children: ReactNode }) => {
  const a = useAnim();
  return (
    <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: cols, height: h, alignItems: 'center', fontSize: 30, lineHeight: 1.4 }}>
      {children}
      <div
        data-tr
        style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 2, background: line, transformOrigin: '0 50%', ...a(`tr-x 0.5s ${IN + d}s ${OUT} both`) }}
      />
    </div>
  );
};

const Cell = ({ children, bold, color }: { children?: ReactNode; bold?: boolean; color?: string }) => (
  <div style={{ padding: '0 24px', fontWeight: bold ? 700 : 400, color }}>{children}</div>
);

/* ---------- 換頁：舊頁先淡出，新頁再淡入；軌道標記滑到下一站 ---------- */

export const transition: SlideTransition = {
  duration: 320,
  throughBackground: true,
  exit: { duration: 120, easing: 'ease-in', keyframes: [{ opacity: 1 }, { opacity: 0 }] },
  enter: { duration: 200, delay: 120, easing: OUT, keyframes: [{ opacity: 0 }, { opacity: 1 }] },
  morph: { duration: 520, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
};

const Gantt = ({ y, x, w, fill, d, children }: { y: number; x: number; w: number; fill: string; d: number; children: ReactNode }) => {
  const a = useAnim();
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: 92 }}>
      <div data-tr style={{ position: 'absolute', inset: 0, background: fill, transformOrigin: '0 50%', ...a(`tr-x 0.6s ${IN + d}s ${OUT} both`) }} />
      <Fade d={d + 0.35} style={{ position: 'absolute', left: 24, top: 0, lineHeight: '92px', fontSize: 34, fontWeight: 700, color: white, whiteSpace: 'nowrap' }}>
        {children}
      </Fade>
    </div>
  );
};

// 封面：四個章節排成一張路線圖
const Cover: Page = () => (
  <Frame>
    <h1 style={{ position: 'absolute', left: PAD, top: 110, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 'var(--osd-size-hero)', fontWeight: 700, lineHeight: 1.15 }}>
      AI 能替研發部門
      <br />
      做到哪裡
    </h1>
    <p style={{ position: 'absolute', left: PAD, top: 432, margin: 0, fontSize: 36, color: muted }}>
      能力邊界與現況，2026 年 12 月
    </p>
    <Gantt x={0} y={560} w={1000} fill={can} d={0.1}>
      <span style={{ marginLeft: 96 }}>能力邊界：做得到什麼、做不到什麼</span>
    </Gantt>
    <Gantt x={700} y={660} w={620} fill={ink} d={0.35}>
      你的工具：Gemini 的四種用法
    </Gantt>
    <Gantt x={1000} y={760} w={640} fill={ink} d={0.6}>
      產業現況：半導體業怎麼用
    </Gantt>
    <Gantt x={1320} y={860} w={600} fill={human} d={0.85}>
      <span style={{ color: ink }}>機密：什麼不能放</span>
    </Gantt>
  </Frame>
);


const LV = [150, 470, 790];
const MapRow = ({ y, work, level, basis, d }: { y: number; work: string; level: 0 | 1 | 2; basis: ReactNode; d: number }) => {
  const a = useAnim();
  const fill = [can, ink, human][level];
  return (
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: y, height: 118, borderBottom: `2px solid ${line}` }}>
      <div style={{ position: 'absolute', left: 0, top: 0, lineHeight: '118px', fontSize: 34, fontWeight: 700 }}>{work}</div>
      <div data-tr style={{ position: 'absolute', left: 380, top: 55, width: LV[level], height: 8, background: fill, transformOrigin: '0 50%', ...a(`tr-x 0.5s ${IN + d}s ${OUT} both`) }} />
      <Node x={380 + LV[level]} y={59} size={36} fill={fill} d={d + 0.4} />
      <div style={{ position: 'absolute', left: 1330, right: 0, top: 0, bottom: 0, display: 'flex', alignItems: 'center', fontSize: 28, lineHeight: 1.35 }}>
        <Fade d={d + 0.5}>{basis}</Fade>
      </div>
    </div>
  );
};

// §2
const AbilityMap: Page = () => (
  <Frame>
    <Title>能力地圖：越往右，人要做的越多</Title>
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 186, height: 84, fontSize: 28, fontWeight: 700, lineHeight: 1.3 }}>
      <div style={{ position: 'absolute', left: 410, width: 240, textAlign: 'center', color: can }}>AI 起草<br />人核對重點</div>
      <div style={{ position: 'absolute', left: 730, width: 240, textAlign: 'center' }}>AI 執行<br />人逐項確認</div>
      <div style={{ position: 'absolute', left: 1050, width: 240, textAlign: 'center', color: humanInk }}>人來做<br />AI 輔助</div>
      <div style={{ position: 'absolute', left: 1330, bottom: 0 }}>依據</div>
    </div>
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 282, height: 3, background: ink }} />
    <MapRow y={284} work="摘要、審文件" level={0} d={0.1} basis={<>6.5%–12.1% 的摘要<br />含原文沒有的內容</>} />
    <MapRow y={402} work="找文獻、寫綜述" level={1} d={0.3} basis={<>3%–13% 的引用網址<br />是捏造的（前幾代模型）</>} />
    <MapRow y={520} work="操作模擬軟體" level={1} d={0.5} basis={<>一篇 TCAD 校準研究<br />只有一種元件</>} />
    <MapRow y={638} work="讀論文圖的數值" level={2} d={0.7} basis="正確率最高 67.6%" />
    <MapRow y={756} work="判斷研究方向" level={2} d={0.9} basis={<>沒有明確回饋的工作<br />判斷比專家差</>} />
    <Source>左右位置是本文件的歸納，不是量測值。各項依據的測試條件見後面各頁。</Source>
  </Frame>
);

// 對數軸：0.5–5000 小時
const ly = (h: number) => 640 - (Math.log10(h / 0.5) / 4) * 600;
const Tick = ({ h, children }: { h: number; children: string }) => (
  <g>
    <line x1="150" x2="980" y1={ly(h)} y2={ly(h)} stroke={line} strokeWidth="2" />
    <text x="134" y={ly(h) + 9} textAnchor="end" fontSize="26" fill={muted}>{children}</text>
  </g>
);
const Est = ({ x, h, lo, hi, date, name, d, left }: { left?: boolean; x: number; h: number; lo?: number; hi?: number; date: string; name: string; d: number }) => {
  const a = useAnim();
  return (
    <g>
      {lo && hi ? (
        <g data-tr style={{ transformBox: 'fill-box', transformOrigin: 'center', ...a(`tr-y 0.5s ${IN + d}s ${OUT} both`) }}>
          <rect x={x - 26} y={ly(hi)} width="52" height={ly(lo) - ly(hi)} fill={can} opacity="0.28" />
        </g>
      ) : null}
      <g data-tr style={a(`tr-in 0.3s ${IN + d}s ease-out both`)}>
        <circle cx={x} cy={ly(h)} r="15" fill={can} />
        <text x={left ? x - 38 : h === 1 ? x - 14 : x + 38} y={ly(h) + (left ? -8 : h === 1 ? -32 : 13)} textAnchor={left ? 'end' : h === 1 ? 'middle' : 'start'} fontSize="38" fontWeight="700" fill={ink}>{h} 小時</text>
      </g>
      <text x={x} y="684" textAnchor="middle" fontSize="26" fill={ink}>{date}</text>
      <text x={x} y="718" textAnchor="middle" fontSize="24" fill={muted}>{name}</text>
    </g>
  );
};

// §3
const Horizon: Page = () => {
  const a = useAnim();
  return (
    <Frame>
      <Title sub="縱軸（對數）：專家要花的時間。圓點是 AI 有一半機率能完成的長度，色塊是 95% 信賴區間">
        能獨立做的工作明顯變長，誤差也很大
      </Title>
      <svg width="1110" height="730" viewBox="0 0 1110 730" style={{ position: 'absolute', left: PAD - 20, top: 190 }}>
        <Tick h={1}>1 小時</Tick>
        <Tick h={10}>10</Tick>
        <Tick h={100}>100</Tick>
        <Tick h={1000}>1,000</Tick>
        <line x1="150" x2="980" y1="640" y2="640" stroke={ink} strokeWidth="3" />
        <path
          data-tr
          d={`M240 ${ly(1)} L735 ${ly(11)} L900 ${ly(40)}`}
          fill="none"
          stroke={can}
          strokeWidth="5"
          pathLength={1}
          strokeDasharray="1"
          style={a(`tr-draw 0.9s ${IN + 0.1}s ${OUT} both`)}
        />
        <Est x={240} h={1} date="2025 年 3 月" name="Claude 3.7 Sonnet" d={0.1} />
        <Est x={735} h={11} left lo={5} hi={40} date="2026 年 6 月" name="GPT-5.6 Sol" d={0.6} />
        <Est x={900} h={40} lo={13} hi={2645} date="11 月" name="GPT-6 Astra" d={0.95} />
      </svg>
      <div style={{ position: 'absolute', left: 1240, right: PAD, top: 250 }}>
        <div style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.4 }}>要求八成把握，長度剩五分之一</div>
        <div style={{ marginTop: 20 }}>
          <Bar name="一半機率" nameW={160} value={27} scale={9} label="27 小時" fill={can} d={1.1} h={80} />
          <Bar name="八成機率" nameW={160} value={5.4} scale={9} label="5.4 小時" fill={human} d={1.3} h={80} />
        </div>
        <p style={{ fontSize: 26, color: muted, margin: '8px 0 0' }}>另一個「答案可驗證」的題組，GPT-6 Astra</p>
        <ul style={{ listStyle: 'disc', margin: '44px 0 0', padding: '0 0 0 34px', fontSize: 30, lineHeight: 1.5 }}>
          <li>後兩點的區間重疊，差距不能確定</li>
          <li style={{ marginTop: 12 }}>題目以軟體為主，沒有半導體製程</li>
        </ul>
      </div>
      <Source>來源：METR 時間長度測試，2026-11-20 更新；各次題組不完全相同，2025 年數據未取得信賴區間。</Source>
    </Frame>
  );
};


// 一層代表 0.01 分，像沉積一樣逐層長上去
const Film = ({ x, layers, label, name, metric, fill, d }: { x: number; layers: number; label: string; name: ReactNode; metric: string; fill: string; d: number }) => {
  const a = useAnim();
  const grow = Math.max(0.2, layers * 0.005);
  return (
    <div style={{ position: 'absolute', left: x, bottom: 0, width: 400 }}>
      <Fade d={d + grow} style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.1, marginBottom: 10 }}>{label}</Fade>
      <div
        data-tr
        style={{
          height: layers * 4,
          background: `repeating-linear-gradient(to top, ${fill} 0 3px, ${fill === human ? seam.orange : seam.green} 3px 4px)`,
          ...a(`tr-layers ${grow}s ${IN + d}s steps(${layers}) both`),
        }}
      />
      <div style={{ height: 14, background: ink }} />
      <div style={{ height: 150, paddingTop: 18, boxSizing: 'border-box' }}>
        <div style={{ fontSize: 36, fontWeight: 700, lineHeight: 1.3 }}>{name}</div>
        <div style={{ fontSize: 26, color: muted }}>{metric}</div>
      </div>
    </div>
  );
};

// §6
const Ald: Page = () => (
  <Frame>
    <Title sub="205 篇原子層沉積與蝕刻論文，1,951 張圖。滿分 1，每一層代表 0.01">
      ALD／ALE 論文圖：看得懂是什麼，答不出數值
    </Title>
    <div style={{ position: 'absolute', left: PAD, width: 1300, top: 230, height: 690 }}>
      <Film x={0} layers={92} label="0.92" name="回答是非題" metric="F1" fill={can} d={0} />
      <Film x={440} layers={81} label="0.81" name="分辨是哪一種圖" metric="F1" fill={can} d={0.45} />
      <Film x={880} layers={9} label="0.09" name="回答具體數值或名稱" metric="完全相符" fill={human} d={1.35} />
    </div>
    <div style={{ position: 'absolute', left: 1450, right: PAD, top: 330, fontSize: 28, lineHeight: 1.6 }}>
      <p style={{ margin: 0 }}><b>F1</b> 兼顧漏抓與誤抓。<br /><b>完全相符</b>要一字不差，<br />特別嚴。</p>
      <p style={{ margin: '28px 0 0' }}>參賽的以開源模型為主，<br />不是各家旗艦。</p>
      <p style={{ margin: '28px 0 0' }}>評分和上一頁不同，<br />數字不能直接比。</p>
    </div>
    <Source>來源：ICDAR 2026 ALD/E 競賽，arXiv 2607.26848，2026 年 7 月預印本。各項第一名成績。</Source>
  </Frame>
);


const useCols = '340px 470px 460px 410px';
// §8
const FourWays: Page = () => (
  <Frame>
    <Title>你用過的 Gemini，其實有四種用法</Title>
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 192 }}>
      <Head cols={useCols}>
        <Cell>用法</Cell>
        <Cell>資料從哪來</Cell>
        <Cell>適合</Cell>
        <Cell>主要風險</Cell>
      </Head>
      <Row cols={useCols} h={124} d={0.1}>
        <Cell bold>Gemini 對話</Cell>
        <Cell>你貼的內容、模型的記憶、網路</Cell>
        <Cell>審單一文件、改寫、問概念</Cell>
        <Cell color={humanInk}>沒附出處時難查證</Cell>
      </Row>
      <Row cols={useCols} h={124} d={0.2}>
        <Cell bold>深度研究</Cell>
        <Cell>自己上網找大量來源</Cell>
        <Cell>陌生題目的初步綜述</Cell>
        <Cell color={humanInk}>引用可能捏造</Cell>
      </Row>
      <Row cols={useCols} h={124} d={0.3}>
        <Cell bold>Gemini Notebook</Cell>
        <Cell>以你上傳的資料為主</Cell>
        <Cell>讀透一批指定的論文</Cell>
        <Cell color={humanInk}>沒上傳的會漏掉，<br />沒關搜尋會混入外部資料</Cell>
      </Row>
      <Row cols={useCols} h={124} d={0.4}>
        <Cell bold>Gemini 任務</Cell>
        <Cell>你的信箱、文件和網路</Cell>
        <Cell>每週固定追蹤某個題目</Cell>
        <Cell color={humanInk}>會自己動手，也會讀信件</Cell>
      </Row>
    </div>
    <Fade d={0.7} style={{ position: 'absolute', left: PAD, right: PAD, top: 796, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
      <div style={{ background: can, color: white, padding: '26px 36px', fontSize: 34 }}>
        已經有論文 → <b>Gemini Notebook</b>
      </div>
      <div style={{ background: ink, color: white, padding: '26px 36px', fontSize: 34 }}>
        還不知道有哪些論文 → <b>深度研究</b>
      </div>
    </Fade>
  </Frame>
);


const Stage = ({ x, name, empty }: { x: number; name: string; empty?: boolean }) => (
  <div style={{ position: 'absolute', left: x, width: 320, top: 0 }}>
    <div style={{ fontSize: 32, fontWeight: 700, textAlign: 'center', color: empty ? humanInk : ink }}>{name}</div>
  </div>
);
const Card = ({ x, y, h, who, what, note, d }: { x: number; y: number; h: number; who: string; what: ReactNode; note?: ReactNode; d: number }) => (
  <Fade d={d} style={{ position: 'absolute', left: x, top: y, width: 320, height: h, boxSizing: 'border-box', background: white, borderTop: `8px solid ${can}`, padding: '18px 22px' }}>
    <div style={{ fontSize: 34, fontWeight: 700 }}>{who}</div>
    <div style={{ fontSize: 27, lineHeight: 1.45, marginTop: 6 }}>{what}</div>
    {note ? <div style={{ fontSize: 24, lineHeight: 1.4, marginTop: 8, color: muted }}>{note}</div> : null}
  </Fade>
);

// §11
const Industry: Page = () => {
  const a = useAnim();
  return (
    <Frame>
      <Title>同業已開始布局，還看不到量產效益</Title>
      <div style={{ position: 'absolute', left: PAD, right: PAD, top: 206, height: 720 }}>
        <Stage x={0} name="目標" />
        <Stage x={340} name="模擬結果" />
        <Stage x={680} name="已宣布" />
        <Stage x={1020} name="已展示" />
        <Stage x={1360} name="量產效益" empty />
        <div data-tr style={{ position: 'absolute', left: 0, width: 1340, top: 76, height: 8, background: can, transformOrigin: '0 50%', ...a(`tr-x 1s ${IN + 0.1}s ${OUT} both`) }} />
        <div style={{ position: 'absolute', left: 1360, width: 320, top: 76, height: 0, borderTop: `8px dotted ${human}` }} />
        <Node x={160} y={80} fill={can} d={0.2} />
        <Node x={500} y={80} fill={can} d={0.4} />
        <Node x={840} y={80} fill={can} d={0.6} />
        <Node x={1180} y={80} fill={can} d={0.8} />
        <Node x={1520} y={80} fill={human} d={1.1} />
        <Card x={0} y={124} h={330} d={0.35} who="三星" what={<>用 AI 篩選材料，開發從五年縮到兩年、實驗減少八成</>} note="是目標，不是成果" />
        <Card x={340} y={124} h={330} d={0.55} who="OpenAI" what={<>GPT-Ada 產生 RISC-V 核心，估計吞吐量 5 倍</>} note="沒有晶片量測，面積與功耗未說明" />
        <Card x={680} y={124} h={250} d={0.75} who="三星" what={<>與 Mistral 合作，在自家機房跑客製模型</>} note="2026 年 9 月" />
        <Card x={680} y={394} h={250} d={0.85} who="Intel" what={<>與 Google Cloud 合作<br />導入 Gemini 企業版</>} note="2026 年 7 月" />
        <Card x={1020} y={124} h={330} d={0.95} who="台積電" what={<>AI Design Kit：把製程規則整理成 AI 能用的格式，搭配 EDA 工具</>} note="未公布效益" />
        <Fade d={1.2} style={{ position: 'absolute', left: 1360, top: 124, width: 320, height: 330, boxSizing: 'border-box', border: `4px dashed ${human}`, display: 'grid', placeItems: 'center', textAlign: 'center', fontSize: 32, fontWeight: 700, lineHeight: 1.5, color: humanInk }}>
          <span>
            沒有找到
            <br />
            公開數據
          </span>
        </Fade>
        <div style={{ position: 'absolute', left: 0, width: 640, top: 510, fontSize: 32, lineHeight: 1.55 }}>
          <b>值得注意的方向</b>
          <br />
          台積電先整理內部知識給 AI 讀，三星把模型放進自家機房
        </div>
      </div>
      <Source>來源：Tom’s Hardware、Tech Wire Asia、韓聯社（轉述），2026 年 7–12 月報導。</Source>
    </Frame>
  );
};

const Box = ({ x, y, w, fill, color = white, children }: { x: number; y: number; w: number; fill: string; color?: string; children: ReactNode }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: 112, background: fill, color, display: 'grid', placeItems: 'center', textAlign: 'center', fontSize: 30, fontWeight: 700, lineHeight: 1.35 }}>
    <span>{children}</span>
  </div>
);

// §12
const Tcad: Page = () => {
  const a = useAnim();
  return (
    <Frame>
      <Title sub="元件：下閘極摻鎢氧化銦（IWO）電晶體，通道長 1 µm">案例：AI 跑 TCAD 校準，人逐次核准</Title>
      <div style={{ position: 'absolute', left: PAD, top: 236, width: 960, height: 660 }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 960, height: 200, background: '#f6d9c8' }} />
        <div style={{ position: 'absolute', left: 0, top: 210, width: 960, height: 200, background: '#cfe0d8' }} />
        <div style={{ position: 'absolute', left: 0, top: 420, width: 960, height: 200, background: pale }} />
        <div style={{ position: 'absolute', left: 24, top: 0, lineHeight: '200px', fontSize: 36, fontWeight: 700, color: humanInk }}>人</div>
        <div style={{ position: 'absolute', left: 24, top: 274, fontSize: 36, fontWeight: 700, lineHeight: 1.2 }}>AI<div style={{ fontSize: 24, fontWeight: 400 }}>GPT-5.5</div></div>
        <div style={{ position: 'absolute', left: 24, top: 420, lineHeight: '200px', fontSize: 34, fontWeight: 700 }}>TCAD</div>
        <svg width="960" height="620" viewBox="0 0 960 620" style={{ position: 'absolute', left: 0, top: 0 }} aria-hidden>
          <path data-tr d="M330 310 H700 V100 H900 V520 H330 V310" fill="none" stroke={ink} strokeWidth="6" pathLength={1} strokeDasharray="1" style={a(`tr-draw 1.2s ${IN + 0.1}s ${OUT} both`)} />
          <path data-tr style={a(`tr-in 0.3s ${IN + 1.1}s both`)} d="M539 292 L557 310 L539 328 M682 177 L700 159 L718 177 M882 330 L900 350 L918 330 M312 387 L330 369 L348 387" fill="none" stroke={ink} strokeWidth="6" />
        </svg>
        <div data-tr style={{ position: 'absolute', left: 0, top: 0, width: 26, height: 26, borderRadius: 13, background: white, border: `6px solid ${human}`, boxSizing: 'border-box', offsetPath: "path('M330 310 H700 V100 H900 V520 H330 V310')", offsetRotate: '0deg', offsetDistance: '18%', ...a('tr-run 6s 4s linear infinite') }} />
        <Box x={190} y={254} w={280} fill={can}>比對量測<br />與模擬曲線</Box>
        <Box x={560} y={254} w={280} fill={can}>挑物理模型<br />改參數</Box>
        <Box x={560} y={44} w={280} fill={human} color={ink}>核准，或退回</Box>
        <Box x={190} y={464} w={650} fill={ink}>Sentaurus 重新計算元件物理</Box>
      </div>
      <div style={{ position: 'absolute', left: 1140, right: PAD, top: 236 }}>
        <div style={{ fontSize: 30, color: muted }}>綜合誤差，五次核准後</div>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.2, whiteSpace: 'nowrap' }}>2.589 → 0.181</div>
        <div style={{ fontSize: 30, color: muted, marginTop: 22 }}>換條件、不重新調參，Vth 最大誤差</div>
        <div style={{ fontSize: 34, lineHeight: 1.5 }}>
          換汲極偏壓 <b>36.1 mV</b>
          <br />
          換通道長度 2 µm <b>46.2 mV</b>
        </div>
      </div>
      <Steps>
        <Step>
          <div style={{ position: 'absolute', left: 1140, right: PAD, top: 580, borderTop: `6px solid ${human}`, paddingTop: 20 }}>
            <div style={{ fontSize: 32, fontWeight: 700, color: humanInk }}>論文沒有證明的事</div>
            <ul style={{ listStyle: 'disc', margin: '10px 0 0', padding: '0 0 0 32px', fontSize: 29, lineHeight: 1.5 }}>
              <li>沒給 Vth 大小與元件變異，無法判斷誤差好壞</li>
              <li>沒和專家比較花費時間</li>
              <li>只有一種長通道元件，不能推論到短通道</li>
            </ul>
          </div>
        </Step>
      </Steps>
      <Source>來源：arXiv 2609.12184，2026 年 9 月預印本，三星贊助。綜合誤差為加權指標：電流（兩項）、Vth、導通電流、次臨界擺幅。</Source>
    </Frame>
  );
};


export default [Cover, AbilityMap, Horizon, Ald, FourWays, Industry, Tcad] satisfies Page[];
