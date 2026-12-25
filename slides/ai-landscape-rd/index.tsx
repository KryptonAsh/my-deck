import {
  type DesignSystem,
  MorphElement,
  type Page,
  type SlideMeta,
  type SlideTransition,
  Step,
  Steps,
  useIsActivePage,
  useSlidePageNumber,
} from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';
import fontRegular from '@assets/fonts/IBMPlexSansTC-Regular-common.woff2';
import fontBold from '@assets/fonts/IBMPlexSansTC-Bold-common.woff2';

// 內容來源：content/ai-landscape-rd.md。改內容請先改該文件，再同步到這裡。
// 視覺來源：themes/tech-roadmap.md。每頁上方的註解標明對應的內容章節。

const TR_STYLE_ID = 'osd-styles-ai-landscape-rd';
const FONT_STYLE_ID = 'osd-webfont-ai-landscape-rd';
const FONT_CSS = `
@font-face { font-family: "IBM Plex Sans TC"; src: url("${fontRegular}") format("woff2"); font-weight: 400; font-display: swap; }
@font-face { font-family: "IBM Plex Sans TC"; src: url("${fontBold}") format("woff2"); font-weight: 700; font-display: swap; }
`;
if (typeof document !== 'undefined') {
  let el = document.getElementById(FONT_STYLE_ID);
  if (!el) {
    el = document.createElement('style');
    el.id = FONT_STYLE_ID;
    document.head.appendChild(el);
  }
  if (el.textContent !== FONT_CSS) el.textContent = FONT_CSS;
}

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
    <Lane from={1} to={2} total={total} now={now}>重點</Lane>
    <Lane from={3} to={8} total={total} now={now}>能力邊界</Lane>
    <Lane from={9} to={10} total={total} now={now}>你的工具</Lane>
    <Lane from={11} to={13} total={total} now={now}>產業現況</Lane>
    <Lane from={14} to={14} total={total} now={now}>機密</Lane>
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

const Point = ({ big, head, act }: { big: string; head: ReactNode; act: ReactNode }) => (
  <div style={{ height: 236, display: 'grid', gridTemplateColumns: '480px 1fr', alignItems: 'center', borderTop: `2px solid ${line}` }}>
    <div style={{ fontSize: 104, fontWeight: 700, lineHeight: 1 }}>{big}</div>
    <div>
      <div style={{ fontSize: 38, fontWeight: 700, lineHeight: 1.4 }}>{head}</div>
      <div style={{ fontSize: 32, marginTop: 12, color: humanInk }}>你可以：{act}</div>
    </div>
  </div>
);

// §1
const Points: Page = () => (
  <Frame>
    <Title>文字可以交給它起草，數值和判斷留給人</Title>
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 196 }}>
      <Steps>
        <Point big="67.6%" head="讀論文圖的數值，最好的模型只對這麼多。摘要也有約一成會多說" act="關鍵結論回原文核對，圖上的數值自己讀" />
        <Step>
          <Point big="40 小時" head={
              <>
                專家要花這麼久的軟體類工作，最新模型約一半機率能完成
                <br />
                <span style={{ marginLeft: '-0.5em' }}>（沒測過半導體）</span>
              </>
            } act="先問成功率、是量測還是模擬、人做了哪一段" />
        </Step>
        <Step>
          <Point big="布局中" head="同業已經開始，但公開資訊多是宣布、目標或模擬，沒有量產效益數據" act="個人版只放公開資料，未公開文件先問資安" />
        </Step>
      </Steps>
    </div>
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

// §4
const Summary: Page = () => (
  <Frame>
    <Title sub="摘要裡出現原文沒有的內容，占多少比例">請它摘要文件，約一成會多說</Title>
    <div style={{ position: 'absolute', left: PAD, top: 256 }}>
      <Bar name="GPT-6 Sol" nameW={300} value={6.5} scale={36} label="6.5%" d={0.1} h={118} />
      <Bar name="GPT-6 Astra" nameW={300} value={8.7} scale={36} label="8.7%" d={0.22} h={118} />
      <Bar name="Claude Opus 5.5" nameW={300} value={9.9} scale={36} label="9.9%" d={0.34} h={118} />
      <Bar name={<>Gemini 4 Argon<div style={{ fontSize: 24, fontWeight: 400, color: muted }}>12 月已停用</div></>} nameW={300} value={12.1} scale={36} label="12.1%" d={0.46} h={118} />
      <p style={{ width: 860, fontSize: 28, color: muted, margin: '28px 0 0' }}>
        只測多說，沒測漏說，也沒測審稿能力。<br />
        測的是一般文件，不是半導體技術報告。
      </p>
    </div>
    <Steps>
      <Step>
        <div style={{ position: 'absolute', left: 1080, width: 720, top: 250, height: 640, background: ink, color: white, boxSizing: 'border-box', padding: '48px 52px' }}>
          <div style={{ fontSize: 30, color: '#a9c4b8' }}>不要只說</div>
          <div style={{ position: 'relative', display: 'inline-block', fontSize: 38, marginTop: 6 }}>
            幫我審這份報告
            <OnStep a={`tr-x 0.35s 0.5s ${OUT} both`} style={{ position: 'absolute', left: -8, right: -8, top: 27, height: 5, background: human, transformOrigin: '0 50%' }} />
          </div>
          <OnStep a="tr-in 0.35s 1s ease-out both">
          <div style={{ fontSize: 30, color: '#a9c4b8', marginTop: 44 }}>改成</div>
          <div style={{ fontSize: 38, fontWeight: 700, lineHeight: 1.55, marginTop: 6 }}>
            逐條列出這份報告的結論，
            <br />
            指出對應的實驗數據、圖號
            <br />
            和量測條件。
            <br />
            找不到的，標記為「缺」。
          </div>
          <div style={{ fontSize: 30, marginTop: 44, color: '#ffb48a' }}>這樣每一條都能回原文核對</div>
          </OnStep>
        </div>
      </Step>
    </Steps>
    <Source>來源：Vectara 摘要測試，2026-11-24 更新。</Source>
  </Frame>
);

// §5
const Figures: Page = () => {
  const a = useAnim();
  return (
    <Frame>
      <Title sub="真實論文圖的讀值正確率：化學與材料，24 類圖表">讀圖表：懂原理，讀不準</Title>
      <div style={{ position: 'absolute', left: PAD, top: 262 }}>
        <Bar name="GPT-6 Astra" nameW={300} value={67.6} scale={5} full={100} label="67.6%" fill={can} d={0.1} h={118} />
        <Bar name="Claude Opus 5.5" nameW={300} value={65} scale={5} full={100} label="65.0%" fill={can} d={0.25} h={118} />
        <Bar name="其餘九個模型" nameW={300} from={46.3} value={63.2} scale={5} full={100} label="46–63%" fill={can} d={0.4} h={118} />
        <p style={{ width: 880, fontSize: 32, lineHeight: 1.6, margin: '36px 0 0' }}>
          每個模型都通過原理測驗，問題出在讀圖。
          <br />
          <b>推論：數據和預期不符時，特別可能讀錯。</b>
        </p>
      </div>
      <div style={{ position: 'absolute', left: 1140, right: PAD, top: 250, height: 640, background: white }}>
        <div style={{ position: 'absolute', left: 44, right: 44, top: 32, fontSize: 34, fontWeight: 700, lineHeight: 1.4 }}>
          圖沒變，只把圖說寫反，
          <br />
          接觸角就讀偏 30.6 度
        </div>
        <svg width="660" height="360" viewBox="0 0 660 360" style={{ position: 'absolute', left: 0, top: 160 }} aria-hidden>
          <path d="M190 290 C165 140 250 96 340 96 C430 96 515 140 490 290 Z" fill={pale} />
          <line x1="60" x2="600" y1="290" y2="290" stroke={ink} strokeWidth="6" />
          <g transform="translate(490 290)">
            <line x1="0" y1="0" x2="37" y2="-222" stroke={can} strokeWidth="7" />
            <g data-tr style={{ transform: 'rotate(-30.6deg)', ...a(`tr-tilt 1s ${IN + 0.7}s cubic-bezier(0.4, 0, 0.2, 1) both`) }}>
              <line x1="0" y1="0" x2="37" y2="-222" stroke={human} strokeWidth="7" strokeDasharray="16 10" />
            </g>
          </g>
          <text x="540" y="84" fontSize="28" fontWeight="700" fill={can}>原本</text>
          <text x="372" y="72" fontSize="28" fontWeight="700" fill={humanInk} textAnchor="end">讀偏</text>
        </svg>
        <div style={{ position: 'absolute', left: 44, right: 44, bottom: 28, fontSize: 26, lineHeight: 1.45, color: muted }}>
          GPT-5.6 Sol，正確率同時降 21.7 個百分點。<br />角度差依比例，方向與液滴為示意。
        </div>
      </div>
      <Source>來源：MeasureTwin，arXiv 2612.32751，2026 年 12 月預印本，1,245 題。只查到摘要，未確認「正確」容許多少誤差。</Source>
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

// §7
const Citations: Page = () => (
  <Frame>
    <Title sub="AI 附上的引用網址，從未存在過的比例（前幾代模型）">找文獻：引用會捏造，但可以查出來</Title>
    <div style={{ position: 'absolute', left: PAD, top: 262 }}>
      <Bar name={<>Gemini 2.5 Pro<br />深度研究</>} nameW={320} value={13.3} scale={38} label="13.3%" d={0.1} h={128} />
      <Bar name={<>Gemini 2.5 Pro<br />加搜尋</>} nameW={320} value={4.8} scale={38} label="4.8%" d={0.25} h={128} />
      <Bar name={<>OpenAI<br />深度研究</>} nameW={320} value={3.5} scale={38} label="3.5%" d={0.4} h={128} />
      <Bar name={<>Claude 3.7 Sonnet<br />加搜尋</>} nameW={320} value={3.2} scale={38} label="3.2%" d={0.55} h={128} />
      <p style={{ fontSize: 28, color: muted, margin: '24px 0 0' }}>報告越長、引用越多，不代表越可靠。</p>
    </div>
    <Steps>
      <Step>
        <div style={{ position: 'absolute', left: 1140, right: PAD, top: 250, height: 640, background: white, boxSizing: 'border-box', padding: '40px 48px' }}>
          <div style={{ fontSize: 36, fontWeight: 700, lineHeight: 1.4 }}>讓它逐一檢查網址再修正</div>
          <div style={{ fontSize: 28, color: muted, marginTop: 6 }}>Gemini 2.5 Pro 打不開的網址</div>
          <div style={{ marginTop: 36, fontSize: 30 }}>檢查前</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <OnStep a={`tr-x 0.6s 0.3s ${OUT} both`} style={{ width: 232, height: 56, background: human, transformOrigin: '0 50%' }} />
            <OnStep a="tr-in 0.2s 0.85s both" style={{ fontSize: 44, fontWeight: 700 }}>6.1%</OnStep>
          </div>
          <OnStep a="tr-in 0.3s 1.3s both">
            <div style={{ marginTop: 28, fontSize: 30 }}>檢查後</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{ width: 4, height: 56, background: can }} />
              <b style={{ fontSize: 44 }}>0.1%</b>
            </div>
          </OnStep>
          <div style={{ marginTop: 40, fontSize: 30, lineHeight: 1.55, borderTop: `2px solid ${line}`, paddingTop: 24 }}>
            網址存在，不代表論文支持那句話。
            <br />
            <span style={{ color: humanInk, fontWeight: 700 }}>這一步還是要人看。</span>
          </div>
        </div>
      </Step>
    </Steps>
    <Source>來源：arXiv 2604.03173，2026 年 4 月預印本。左右是兩組測試：左為捏造的網址，右為打不開的網址（含後來消失的）。</Source>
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

const Sheet = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width="150" height="196" fill={white} stroke={ink} strokeWidth="4" />
    <path d="M22 34 H128 M22 62 H128 M22 90 H100" stroke={line} strokeWidth="8" />
    <path d="M24 170 L58 128 L88 150 L126 112" fill="none" stroke={can} strokeWidth="6" />
  </g>
);

// §9
const Notebook: Page = () => {
  const a = useAnim();
  return (
    <Frame>
      <Title sub="以前叫 NotebookLM，2026 年 7 月改名">Gemini Notebook：讀透一批指定的論文</Title>
      <svg width="1680" height="330" viewBox="0 0 1680 330" style={{ position: 'absolute', left: PAD, top: 220 }} aria-hidden>
        <Sheet x={2} y={30} />
        <Sheet x={42} y={56} />
        <Sheet x={82} y={82} />
        <path data-tr d="M262 180 H420" stroke={ink} strokeWidth="6" pathLength={1} strokeDasharray="1" style={a(`tr-draw 0.4s ${IN + 0.2}s ${OUT} both`)} />
        <path data-tr d="M1010 180 H1150" stroke={ink} strokeWidth="6" pathLength={1} strokeDasharray="1" style={a(`tr-draw 0.4s ${IN + 0.8}s ${OUT} both`)} />
        <path data-tr d="M406 164 L424 180 L406 196" fill="none" stroke={ink} strokeWidth="6" style={a(`tr-in 0.2s ${IN + 0.5}s both`)} />
        <path data-tr d="M1136 164 L1154 180 L1136 196" fill="none" stroke={ink} strokeWidth="6" style={a(`tr-in 0.2s ${IN + 1.1}s both`)} />
        <g data-tr style={a(`tr-in 0.4s ${IN + 1.1}s ease-out both`)}>
          <rect x="1176" y="40" width="500" height="60" fill={ink} />
          <rect x="1176" y="100" width="500" height="190" fill={white} />
          <path d="M1176 163 H1676 M1176 226 H1676 M1340 40 V290 M1508 40 V290" stroke={line} strokeWidth="3" />
          <g fontSize="26" fill={white} fontWeight="700"><text x="1194" y="80">元件</text><text x="1358" y="80">指標</text><text x="1526" y="80">條件</text></g>
          <g fill={can}><rect x="1194" y="122" width="96" height="16" /><rect x="1358" y="122" width="76" height="16" /><rect x="1526" y="122" width="90" height="16" /><rect x="1194" y="186" width="80" height="16" /><rect x="1358" y="186" width="96" height="16" /><rect x="1526" y="186" width="70" height="16" /><rect x="1194" y="250" width="104" height="16" /><rect x="1358" y="250" width="64" height="16" /><rect x="1526" y="250" width="84" height="16" /></g>
          <g fill={ink}><circle cx="1652" cy="130" r="11" /><circle cx="1652" cy="194" r="11" /><circle cx="1652" cy="258" r="11" /></g>
        </g>
      </svg>
      <Fade d={0.45} style={{ position: 'absolute', left: 560, width: 570, top: 252, background: can, color: white, boxSizing: 'border-box', padding: '26px 34px', fontSize: 30, lineHeight: 1.55 }}>
        哪幾篇用了同一種前驅物？
        <br />
        哪些結論互相矛盾？
        <br />
        把結構、指標、條件整理成表
      </Fade>
      <div style={{ position: 'absolute', left: PAD, top: 556, fontSize: 32, fontWeight: 700 }}>上傳論文</div>
      <div style={{ position: 'absolute', left: 560, top: 556, fontSize: 32, fontWeight: 700 }}>針對這批論文提問</div>
      <div style={{ position: 'absolute', left: 1296, top: 556, fontSize: 32, fontWeight: 700 }}>
        整理成表，<span style={{ color: can }}>附出處</span>可點回原文
      </div>
      <div style={{ position: 'absolute', left: PAD, right: PAD, top: 660, display: 'grid', gridTemplateColumns: '440px 736px 1fr', borderTop: `3px solid ${ink}`, paddingTop: 26 }}>
        <div>
          <div style={{ fontSize: 32, fontWeight: 700 }}>容量</div>
          <div style={{ fontSize: 30, marginTop: 8 }}>免費版每本 50 份資料，<br />Pro 版 300 份</div>
        </div>
        <div>
          <div style={{ fontSize: 32, fontWeight: 700 }}>網路搜尋可以完全關掉</div>
          <div style={{ fontSize: 30, marginTop: 8 }}>12 月 9 日起提供開關。<br />降低混入外部資料的機會，仍可能誤讀</div>
        </div>
        <div>
          <div style={{ fontSize: 32, fontWeight: 700 }}>數值怎麼處理</div>
          <div style={{ fontSize: 30, marginTop: 8 }}>文字和表格裡的：它整理，你核對<br /><span style={{ color: humanInk, fontWeight: 700 }}>圖上的：自己讀</span></div>
        </div>
      </div>
      <Source>來源：Google 說明頁與第三方整理，2026 年 12 月。</Source>
    </Frame>
  );
};

const prodCols = '260px 430px 380px 300px 310px';
// §10
const Products: Page = () => (
  <Frame>
    <Title>產品很多，其實只有三類</Title>
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 186 }}>
      <Head cols={prodCols}>
        <Cell>公司</Cell>
        <Cell>旗艦模型</Cell>
        <div style={{ gridColumn: '3 / 6', display: 'grid', gridTemplateColumns: '380px 300px 310px', height: 64, alignItems: 'center', background: can }}>
          <Cell>對話與長任務</Cell>
          <Cell>主動助理</Cell>
          <Cell>執行工具</Cell>
        </div>
      </Head>
      <Row cols={prodCols} h={84} d={0.1}><Cell bold>Google</Cell><Cell>Gemini 4 Carbon</Cell><Cell>Gemini</Cell><Cell>Gemini 任務</Cell><Cell>Antigravity</Cell></Row>
      <Row cols={prodCols} h={84} d={0.18}><Cell bold>OpenAI</Cell><Cell>GPT-6.3 Astra</Cell><Cell>ChatGPT</Cell><Cell>dots</Cell><Cell>Codex</Cell></Row>
      <Row cols={prodCols} h={84} d={0.26}><Cell bold>Anthropic</Cell><Cell>Fable 5.2、Opus 5.6</Cell><Cell>Claude</Cell><Cell>Claude Duet</Cell><Cell>Claude Code</Cell></Row>
      <Row cols={prodCols} h={84} d={0.34}><Cell bold>SpaceXSI</Cell><Cell>Grok 4.7</Cell><Cell>Grok</Cell><Cell>Grok Bot</Cell><Cell>Grok Build</Cell></Row>
      <Row cols={prodCols} h={84} d={0.42}><Cell bold>Microsoft</Cell><Cell>可選多家模型</Cell><Cell>Microsoft 365 Copilot</Cell><Cell>—</Cell><Cell>GitHub Copilot</Cell></Row>
    </div>
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 710, display: 'grid', gridTemplateColumns: '400px 420px 1fr', columnGap: 40, fontSize: 30, lineHeight: 1.5 }}>
      <div><b style={{ color: can }}>對話與長任務</b><br />你給題目，它交成果</div>
      <div><b style={{ color: can }}>主動助理</b><br />它盯進度，有事才找你</div>
      <div><b style={{ color: can }}>執行工具</b><br />市面上叫「寫程式工具」。它能操作電腦、執行軟體，<br />所以也能跑模擬：後面的 TCAD 案例就是用 Codex</div>
    </div>
    <Source>SpaceXSI 原名 xAI、SpaceXAI。前面的測試成績多半來自早一版的模型。整理日期 2026-12-25。</Source>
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

const Place = ({ x, w, top, name, sub, fate, fit, d }: { x: number; w: number; top: string; name: string; sub: string; fate: ReactNode; fit: string; d: number }) => {
  const a = useAnim();
  return (
    <div style={{ position: 'absolute', left: x, width: w, top: 0, height: 512, background: white }}>
      <div data-tr style={{ height: 16, background: top, transformOrigin: '0 50%', ...a(`tr-x 0.45s ${IN + d}s ${OUT} both`) }} />
      <div style={{ padding: '24px 28px' }}>
        <div style={{ fontSize: 36, fontWeight: 700, lineHeight: 1.3 }}>{name}</div>
        <div style={{ fontSize: 26, color: muted }}>{sub}</div>
        <div style={{ fontSize: 30, lineHeight: 1.5, marginTop: 20, height: 236 }}>{fate}</div>
        <div style={{ fontSize: 26, color: muted }}>適合放</div>
        <div style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.35 }}>{fit}</div>
      </div>
    </div>
  );
};

// §13
const Secret: Page = () => {
  const a = useAnim();
  return (
    <Frame>
      <Title sub="內部文件、投稿前草稿、合作方的保密文件都算。付費的個人版也是個人版">未公開的文件，不要放進個人版</Title>
      <div style={{ position: 'absolute', left: PAD, right: PAD, top: 236, height: 512 }}>
        <Place x={0} w={400} top={human} d={0.1} name="個人版 Gemini" sub="含付費的 AI Pro" fate={<>部分對話由人工審閱，也可能用來改進模型。<br />Google 提醒<br />不要輸入機密</>} fit="已公開的論文" />
        <Place x={416} w={400} top={human} d={0.25} name="個人版 Notebook" sub="Gemini Notebook" fate={<>上傳內容不經人工審閱，也不用來訓練。<br />從 Gemini 使用時，<br />適用 Gemini 的條款</>} fit="已公開的論文" />
        <Place x={864} w={400} top={can} d={0.4} name="公司的 Workspace" sub="公司簽約的 Google 帳號" fate={<>未經公司許可，不會人工審閱，也不會用來訓練 Google 的模型</>} fit="依公司資安規定" />
        <Place x={1280} w={400} top={can} d={0.55} name="自家機房" sub="模型裝在公司裡" fate={<>資料留在公司內。Gemini、Claude、OpenAI 都已有方案</>} fit="製程與元件資料" />
        <div data-tr style={{ position: 'absolute', left: 836, top: -10, width: 8, height: 532, background: ink, transformOrigin: '50% 0', ...a(`tr-y 0.6s ${IN + 0.7}s ${OUT} both`) }} />
      </div>
      <Fade d={1} style={{ position: 'absolute', left: PAD, right: PAD, top: 806, fontSize: 32, lineHeight: 1.45 }}>
        <b style={{ color: humanInk }}>Gemini 任務要特別小心：</b>它會讀信箱和文件。不要連接有公司信件的個人帳號。
      </Fade>
      <Source>來源：Google 隱私說明頁（Gemini、Gemini Notebook、Workspace），2026 年 12 月查閱。粗線是公司管得到的界線。</Source>
    </Frame>
  );
};

export const meta: SlideMeta = {
  title: 'AI 能替研發部門做到哪裡',
  createdAt: '2026-12-25T15:51:54.478Z',
  theme: 'tech-roadmap',
};

export default [
  Cover,
  Points,
  AbilityMap,
  Horizon,
  Summary,
  Figures,
  Ald,
  Citations,
  FourWays,
  Notebook,
  Products,
  Industry,
  Tcad,
  Secret,
] satisfies Page[];
