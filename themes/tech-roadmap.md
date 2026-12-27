---
name: Tech Roadmap 技術藍圖
description: 像內部 roadmap 會議的簡報。淺灰底、墨綠配亮橘，頁底一條軌道標示講到哪一段。
mode: light
---

# Tech Roadmap 技術藍圖

## Palette

| Role   | Value     | Notes |
| ------ | --------- | ----- |
| bg     | `#e8ecea` | 帶一點綠的淺灰 |
| text   | `#0f3329` | 墨綠：文字、軸線、表頭 |
| accent | `#f0661b` | 橘：人要接手、有風險、還沒有的部分。只當填色 |
| human text | `#ad430a` | 橘的文字版 |
| can    | `#2f7a61` | 綠：AI 可以做的部分、已完成的進度 |
| muted  | `#4a6158` | 副標、來源、註解 |
| line   | `#b3c1ba` | 分隔線、格線 |
| pale   | `#d2dcd7` | 未完成的軌道、底色塊 |

**顏色有固定意思：綠是 AI 可以做，橘是人要接手。** 不要拿橘色當一般裝飾。

## Typography

- Display 與 body 同一個字族：`"IBM Plex Sans TC", "Microsoft JhengHei", "PingFang TC", sans-serif`。
- 只用兩種字重：400 與 700。
- 離線字型：`@assets/fonts/IBMPlexSansTC-Regular-common.woff2`、`IBMPlexSansTC-Bold-common.woff2`（Big5 常用字加常用符號，各約 0.75 MB，授權見 `assets/fonts/IBMPlexSansTC-OFL.txt`）。
- Webfont import（只有示範檔使用）：`https://cdn.jsdelivr.net/npm/@fontsource/ibm-plex-sans-tc@6/400.css` 與 `700.css`
- Type-scale：封面 128 px、頁標題 64 px、大數字 76–104 px、內文 30–38 px、來源與軌道 22 px。

## Layout

- 左右留白 120 px，靠左。標題 top 68 px，直接寫結論。
- 內容區 y=190–920。來源列 y=934。軌道 y=1000。
- 全部直角，沒有圓角、陰影、漸層。唯一的圓形是軌道標記。
- 版型：甘特封面、能力尺（節點落點）、對數軸趨勢圖、逐層堆疊的長條、對照表、成熟度路線圖、泳道流程。每種在示範檔各有一頁。
- 有數據的頁面一定放 `Source`：來源、日期、是否預印本、測試限制。

## Fixed components

```tsx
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
```

簡報檔最上方先宣告樣式 id 並載入離線字型：

```tsx
import fontRegular from '@assets/fonts/IBMPlexSansTC-Regular-common.woff2';
import fontBold from '@assets/fonts/IBMPlexSansTC-Bold-common.woff2';

const TR_STYLE_ID = 'osd-styles-<slide-id>';
```

`Track` 裡的章節名稱與頁碼範圍，每份簡報要自己改。

### Title、Footer 與所有元件

```tsx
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
```

## Motion

- Philosophy: rich。動作都在說明資料怎麼來：線畫出來、長條長出來、節點落在刻度上。
- 動作詞彙：`tr-x`（橫向延伸）、`tr-y`（誤差範圍展開）、`tr-draw`（畫線）、`tr-node`（節點落點）、`tr-layers`（逐層沉積）、`tr-run`（流程迴圈上的標記）、`tr-tilt`（角度偏轉）、`tr-in`（標籤出現）。
- 順序：先軸線，再圖形，最後數字。箭頭等線畫完才出現。
- 換頁：舊頁 0.12 秒淡出，新頁 0.2 秒淡入，軌道標記同時滑到下一站（`MorphElement id="now"`，每一頁都有）。
- 逐步顯示只用在「先看現象，再看做法或限制」的頁面，第一項不包 `Step`。
- 動畫經過 `useIsActivePage()`，縮圖與匯出直接顯示完成畫面。

## Aesthetic

內部技術藍圖的語言：軌道、節點、泳道、刻度。圖表是主角，文字負責說結論。不要人物插圖、不要圖示裝飾、不要把內容切成一樣的卡片。

## Example usage

```tsx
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
```
