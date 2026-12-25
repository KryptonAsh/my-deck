---
name: Front Desk 服務台
description: 把 AI 產品畫成辦公室服務台的三位同事。平塗色塊、圓體大字、人物從桌後冒出來。
mode: light
---

# Front Desk 服務台

## Palette

| Role   | Value     | Notes |
| ------ | --------- | ----- |
| bg     | `#dfe9ff` | 頁面底色，淺天藍 |
| text   | `#1a1c4a` | 主要文字、桌面線條、頭髮，深靛藍 |
| accent | `#2b4fd7` | 等於「聊天與交辦」的角色色 |
| muted  | `#4a4f7d` | 副標、註解、頁尾 |
| line   | `#a9b9e6` | 表格分隔線 |
| sun    | `#ffc629` | 人物膚色、螢光筆、便利貼、齒輪。只當填色，不當文字色 |
| chat   | `#2b4fd7` | 角色色：聊天與交辦 |
| helper | `#c02f86` | 角色色：個人助理 |
| code   | `#1a7f3c` | 角色色：寫程式 |

三個角色色已用色盲檢查工具驗證（相鄰 ΔE 9.1，通過），上面一律放白字。角色色只能代表角色，不能拿來當一般強調色；要強調請用螢光筆 `Mark`。

## Typography

- Display font: `"Chiron GoRound TC", "Microsoft JhengHei", "PingFang TC", sans-serif`，字重 900。
- Body font: 同一個字族，字重 500，重點 700。
- 離線字型：`@assets/fonts/ChironGoRoundTC-common.woff2`（可變字重 200–900，含 Big5 常用字與注音，約 2.9 MB，OFL 授權見 `assets/fonts/OFL.txt`）。正式簡報從這裡載入，不需要網路。
- Webfont import（只有示範檔使用）：`https://fonts.googleapis.com/css2?family=Chiron+GoRound+TC:wght@200..900&display=swap`
- Type-scale：
  - Hero title 168 px
  - 公司招牌 88 px、頁標題 72 px
  - 桌子正面的產品名 52 px
  - Body 32–36 px
  - Caption 26–28 px，頁尾 22 px

## Layout

- 左右留白 120 px，頁標題 top 76 px，靠左。
- 版型 1「服務台」：桌面線固定在 y=690。線上方是人物和對話框，線下方是滿版角色色塊。三欄邊界為 0 / 640 / 1240 / 1920，第一欄文字左緣 120 px 對齊標題。
- 版型 2「櫃台式表格」：色塊表頭，人物從表頭後面探頭。
- 版型 3「便利貼」：三張黃色便利貼，微微傾斜。
- 版型 4「橫條」：左邊人物、右邊滿版角色色橫條。
- 版型 5「長條圖」：單一角色色，數字直接標在長條旁。
- 對話框與標題的斷行用 `<br />` 手動決定，不要留單一個字在最後一行。

## Fixed components

直接複製。用到的 import：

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

簡報檔最上方先宣告樣式 id，並載入離線字型（id 後綴換成該簡報的資料夾名稱）：

```tsx
import fontUrl from '@assets/fonts/ChironGoRoundTC-common.woff2';

const FD_STYLE_ID = 'osd-styles-<slide-id>';
const FONT_STYLE_ID = 'osd-webfont-<slide-id>';
const FONT_CSS = `@font-face { font-family: "Chiron GoRound TC"; src: url("${fontUrl}") format("woff2"); font-weight: 200 900; font-display: swap; }`;
```

### Title、Footer 與所有元件

```tsx
export const design: DesignSystem = {
  palette: { bg: '#dfe9ff', text: '#1a1c4a', accent: '#2b4fd7' },
  fonts: {
    display: '"Chiron GoRound TC", "Microsoft JhengHei", "PingFang TC", sans-serif',
    body: '"Chiron GoRound TC", "Microsoft JhengHei", "PingFang TC", sans-serif',
  },
  typeScale: { hero: 168, body: 32 },
  radius: 24,
};

const ink = '#1a1c4a';
const muted = '#4a4f7d';
const sun = '#ffc629';
const line = '#a9b9e6';

// 角色色：同一種角色在整份簡報永遠用同一個顏色與同一個人物
const role = {
  chat: { label: '聊天與交辦', fill: '#2b4fd7' },
  helper: { label: '個人助理', fill: '#c02f86' },
  code: { label: '寫程式', fill: '#1a7f3c' },
} as const;
type Role = keyof typeof role;

const PAD = 120;
// 新頁淡入後才開始進場動畫
const IN = 0.2;
const POP = 'cubic-bezier(0.2, 1.3, 0.4, 1)';

/* 動畫：只在觀眾正在看的那一頁播放，縮圖與匯出直接顯示完成狀態 */
const FD_CSS = `
@keyframes fd-pop { from { transform: translateY(102%) } to { transform: translateY(0) } }
@keyframes fd-say { from { opacity: 0; transform: scale(0.6) } to { opacity: 1; transform: scale(1) } }
@keyframes fd-swipe { from { background-size: 0% 46% } to { background-size: 100% 46% } }
@keyframes fd-grow { from { transform: scaleX(0) } to { transform: scaleX(1) } }
@keyframes fd-drive { from { transform: translateX(-1100px) } to { transform: translateX(0) } }
@keyframes fd-spin { to { transform: rotate(360deg) } }
@keyframes fd-breathe { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(5px) } }
@keyframes fd-blink { 0%, 94%, 100% { transform: scaleY(1) } 97% { transform: scaleY(0.1) } }
@keyframes fd-wave { 0%, 60%, 100% { transform: rotate(0) } 70%, 90% { transform: rotate(14deg) } 80% { transform: rotate(-6deg) } }
@keyframes fd-type { 0%, 100% { opacity: 1 } 50% { opacity: 0.35 } }
@media (prefers-reduced-motion: reduce) { [data-fd] { animation: none !important } }
`;
if (typeof document !== 'undefined') {
  let el = document.getElementById(FD_STYLE_ID);
  if (!el) {
    el = document.createElement('style');
    el.id = FD_STYLE_ID;
    document.head.appendChild(el);
  }
  if (el.textContent !== FD_CSS) el.textContent = FD_CSS;
}

const Anim = ({
  play,
  style,
  children,
}: {
  play: string;
  style?: CSSProperties;
  children?: ReactNode;
}) => {
  const live = useIsActivePage();
  return (
    <div data-fd style={{ ...style, animation: live ? play : undefined }}>
      {children}
    </div>
  );
};

/* ---------- 版面骨架 ---------- */

const Footer = ({ tone = muted, dateTone = tone }: { tone?: string; dateTone?: string }) => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        bottom: 36,
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: 22,
        fontWeight: 500,
        color: tone,
      }}
    >
      <span style={{ color: dateTone }}>資料整理：2026-12-25</span>
      <span>
        {current} / {total}
      </span>
    </div>
  );
};

const Frame = ({
  children,
  tone,
  dateTone,
}: {
  children: ReactNode;
  tone?: string;
  dateTone?: string;
}) => (
  <div
    style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      overflow: 'hidden',
      background: 'var(--osd-bg)',
      color: 'var(--osd-text)',
      fontFamily: 'var(--osd-font-body)',
      fontSize: 'var(--osd-size-body)',
      fontWeight: 500,
      lineHeight: 1.45,
    }}
  >
    {children}
    <Footer tone={tone} dateTone={dateTone} />
  </div>
);

const Title = ({ children, sub }: { children: ReactNode; sub?: ReactNode }) => (
  <header style={{ position: 'absolute', left: PAD, right: PAD, top: 76 }}>
    <h2
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 72,
        fontWeight: 900,
        lineHeight: 1.2,
        margin: 0,
      }}
    >
      {children}
    </h2>
    {sub ? <p style={{ fontSize: 32, color: muted, margin: '12px 0 0' }}>{sub}</p> : null}
  </header>
);

/* ---------- 三個人物 ---------- */

const Eyes = ({ d }: { d: number }) => {
  const live = useIsActivePage();
  const blink: CSSProperties = {
    transformBox: 'fill-box',
    transformOrigin: 'center',
    animation: live ? `fd-blink 4.6s ${d}s infinite` : undefined,
  };
  return (
    <>
      <circle data-fd cx="100" cy="92" r="6.5" fill={ink} style={blink} />
      <circle data-fd cx="140" cy="92" r="6.5" fill={ink} style={blink} />
    </>
  );
};

const Person = ({ kind, w = 240, d = 0 }: { kind: Role; w?: number; d?: number }) => {
  const live = useIsActivePage();
  const fill = role[kind].fill;
  const loop = (a: string): CSSProperties => ({ animation: live ? a : undefined });
  return (
    <svg
      viewBox="0 0 240 260"
      width={w}
      height={(w * 260) / 240}
      style={{ display: 'block', overflow: 'visible' }}
      role="img"
      aria-label={role[kind].label}
    >
      <g data-fd style={loop(`fd-breathe 3.6s ${d}s ease-in-out infinite`)}>
        {kind === 'helper' ? <circle cx="120" cy="24" r="24" fill={ink} /> : null}
        {kind === 'chat' ? (
          <g
            data-fd
            style={{
              transformOrigin: '196px 210px',
              ...loop(`fd-wave 5s ${d + 1}s ease-in-out infinite`),
            }}
          >
            <path d="M190 226 L212 152" stroke={fill} strokeWidth="36" strokeLinecap="round" />
            <circle cx="216" cy="130" r="20" fill={sun} />
          </g>
        ) : null}
        {/* 身體往下多畫一截，彈跳時不會露出底邊；多的部分由外層裁掉 */}
        <path d="M18 360 V216 a58 58 0 0 1 58 -58 h88 a58 58 0 0 1 58 58 V360 Z" fill={fill} />
        <rect x="98" y="126" width="44" height="52" rx="20" fill="#eda900" />
        <rect x="68" y="36" width="104" height="116" rx="50" fill={sun} />
        {kind === 'chat' ? (
          <>
            <path d="M64 88 C56 26 100 14 128 22 C168 18 184 48 176 88 C168 66 150 56 122 60 C98 62 74 66 64 88 Z" fill={ink} />
            <path d="M100 116 Q120 138 140 116" fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" />
          </>
        ) : null}
        {kind === 'helper' ? (
          <>
            <path d="M62 128 V84 C62 40 92 30 120 30 S178 40 178 84 V128 C168 112 170 86 158 70 C134 76 96 72 82 66 C70 84 72 112 62 128 Z" fill={ink} />
            <path d="M102 118 Q120 132 138 118" fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" />
            <g transform="rotate(-6 150 222)">
              <rect x="112" y="182" width="78" height="170" rx="8" fill="#ffffff" />
              <rect x="134" y="174" width="34" height="16" rx="6" fill={ink} />
              <path d="M124 210 l6 6 l10 -12 M124 238 l6 6 l10 -12" fill="none" stroke={fill} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M150 212 h28 M150 240 h28" stroke={line} strokeWidth="7" strokeLinecap="round" />
            </g>
          </>
        ) : null}
        {kind === 'code' ? (
          <>
            <path d="M62 78 C62 38 88 24 120 24 S178 38 178 78 Z" fill={ink} />
            <rect x="56" y="70" width="128" height="13" rx="6.5" fill={ink} />
            <g fill="#ffffff" stroke={ink} strokeWidth="6">
              <circle cx="100" cy="100" r="19" />
              <circle cx="140" cy="100" r="19" />
            </g>
            <path d="M108 134 h24" stroke={ink} strokeWidth="6" strokeLinecap="round" />
          </>
        ) : null}
        {kind === 'code' ? (
          <g transform="translate(0 8)">
            <Eyes d={d} />
          </g>
        ) : (
          <Eyes d={d} />
        )}
      </g>
      {kind === 'code' ? (
        <>
          <rect x="46" y="184" width="148" height="170" rx="10" fill={ink} />
          <path
            data-fd
            d="M98 206 l-18 17 l18 17 M142 206 l18 17 l-18 17 M127 202 l-14 42"
            fill="none"
            stroke="#ffffff"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={loop(`fd-type 1.4s ${d}s steps(2) infinite`)}
          />
        </>
      ) : null}
    </svg>
  );
};

/* 從桌子後面冒出來的人。clip 的下緣就是桌面 */
const PopUp = ({
  kind,
  w = 240,
  d = 0,
  morph,
}: {
  kind: Role;
  w?: number;
  d?: number;
  morph?: string;
}) => {
  const box: CSSProperties = {
    width: w,
    height: Math.round((w * 260) / 240),
    overflow: 'hidden',
  };
  const person = <Person kind={kind} w={w} d={d} />;
  if (morph)
    return (
      <MorphElement id={morph}>
        <div style={box}>{person}</div>
      </MorphElement>
    );
  return (
    <div style={box}>
      <Anim play={`fd-pop 0.5s ${IN + d}s ${POP} both`}>{person}</Anim>
    </div>
  );
};

const Bubble = ({ children, d = 0 }: { children: ReactNode; d?: number }) => (
  <Anim
    play={`fd-say 0.3s ${IN + d}s ${POP} both`}
    style={{
      position: 'relative',
      display: 'inline-block',
      background: '#ffffff',
      borderRadius: 'var(--osd-radius)',
      padding: '20px 28px',
      fontSize: 30,
      lineHeight: 1.4,
      transformOrigin: '80px 100%',
    }}
  >
    {children}
    <svg
      width="44"
      height="30"
      viewBox="0 0 44 30"
      style={{ position: 'absolute', left: 64, top: 'calc(100% - 1px)' }}
      aria-hidden
    >
      <path d="M0 0 H44 L16 30 Z" fill="#ffffff" />
    </svg>
  </Anim>
);

/* ---------- 版型 1：服務台 ---------- */

const DESK_TOP = 690;

// 一個座位：對話框、人物、桌子正面。x 與 w 是桌子的範圍，pad 是文字左緣
const Desk = ({
  kind,
  x,
  w,
  pad = 40,
  d = 0,
  says,
  name,
  what,
  limit,
  morph,
  shade,
}: {
  kind: Role;
  x: number;
  w: number;
  pad?: number;
  d?: number;
  says: ReactNode;
  name: ReactNode;
  what: ReactNode;
  limit?: ReactNode;
  morph?: string;
  shade?: boolean;
}) => (
  <section style={{ position: 'absolute', left: x, top: 0, width: w, height: 1080 }}>
    <div style={{ position: 'absolute', left: pad, right: 28, bottom: 1080 - DESK_TOP + 296 }}>
      <Bubble d={d + 0.4}>{says}</Bubble>
    </div>
    <div style={{ position: 'absolute', left: pad - 8, bottom: 1080 - DESK_TOP }}>
      <PopUp kind={kind} w={250} d={d} morph={morph} />
    </div>
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: DESK_TOP,
        bottom: 0,
        boxSizing: 'border-box',
        padding: `46px 28px 0 ${pad}px`,
        background: role[kind].fill,
        boxShadow: shade ? 'inset 0 0 0 999px rgba(26, 28, 74, 0.22)' : undefined,
        color: '#ffffff',
      }}
    >
      <h3
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 52,
          fontWeight: 900,
          lineHeight: 1.2,
          margin: 0,
        }}
      >
        {name}
      </h3>
      <p style={{ fontSize: 34, lineHeight: 1.4, margin: '14px 0 0' }}>{what}</p>
      {limit ? <p style={{ fontSize: 28, lineHeight: 1.45, margin: '12px 0 0' }}>{limit}</p> : null}
    </div>
    <div
      style={{ position: 'absolute', left: 0, right: 0, top: DESK_TOP, height: 14, background: ink }}
    />
  </section>
);

// 公司頁的招牌：公司名、一句話定位、補充說明
const Sign = ({ name, tag, note }: { name: string; tag: string; note?: ReactNode }) => (
  <header
    style={{
      position: 'absolute',
      left: PAD,
      right: PAD,
      top: 64,
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
    }}
  >
    <div>
      <h2
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 88,
          fontWeight: 900,
          lineHeight: 1.1,
          margin: 0,
        }}
      >
        {name}
      </h2>
      <p style={{ fontSize: 40, fontWeight: 700, margin: '6px 0 0' }}>{tag}</p>
    </div>
    {note ? (
      <p style={{ fontSize: 26, lineHeight: 1.5, color: muted, margin: '14px 0 0' }}>{note}</p>
    ) : null}
  </header>
);

/* ---------- 版型 2：櫃台式表格 ---------- */

const Mark = ({ children, d = 0.3 }: { children: ReactNode; d?: number }) => {
  const live = useIsActivePage();
  return (
    <span
      data-fd
      style={{
        padding: '0 8px',
        margin: '0 -8px',
        backgroundImage: `linear-gradient(${sun}, ${sun})`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: '0 82%',
        backgroundSize: '100% 46%',
        fontWeight: 700,
        animation: live ? `fd-swipe 0.35s ${IN + d}s ease-out both` : undefined,
      }}
    >
      {children}
    </span>
  );
};

const HeadCell = ({ children, bg = ink }: { children?: ReactNode; bg?: string }) => (
  <div
    style={{
      background: bg,
      color: '#ffffff',
      fontSize: 30,
      fontWeight: 700,
      height: 68,
      display: 'flex',
      alignItems: 'center',
      paddingLeft: 32,
    }}
  >
    {children}
  </div>
);

const Row = ({ cols, h, children }: { cols: string; h: number; children: ReactNode }) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: cols,
      alignItems: 'center',
      height: h,
      boxSizing: 'border-box',
      borderBottom: `2px solid ${line}`,
      fontSize: 34,
    }}
  >
    {children}
  </div>
);

const Cell = ({ children, bold }: { children?: ReactNode; bold?: boolean }) => (
  <div style={{ paddingLeft: 32, fontWeight: bold ? 900 : 500 }}>{children}</div>
);

/* ---------- 版型 3：便利貼 ---------- */

const Note = ({
  x,
  tilt,
  icon,
  head,
  body,
}: {
  x: number;
  tilt: number;
  icon: ReactNode;
  head: ReactNode;
  body: ReactNode;
}) => (
  <div style={{ position: 'absolute', left: x, top: 288, width: 512, transform: `rotate(${tilt}deg)` }}>
    <div
      style={{
        height: 600,
        boxSizing: 'border-box',
        padding: '52px 48px',
        background: sun,
        clipPath: 'polygon(0 0, 100% 0, 100% 88%, 86% 100%, 0 100%)',
      }}
    >
      {icon}
      <h3
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 46,
          fontWeight: 900,
          lineHeight: 1.3,
          margin: '36px 0 0',
        }}
      >
        {head}
      </h3>
      <p style={{ fontSize: 32, lineHeight: 1.45, margin: '20px 0 0' }}>{body}</p>
    </div>
    <svg
      width="72"
      height="72"
      viewBox="0 0 72 72"
      style={{ position: 'absolute', right: 0, bottom: 0 }}
      aria-hidden
    >
      <path d="M0 72 L72 0 H12 a12 12 0 0 0 -12 12 Z" fill="#e0a400" />
    </svg>
  </div>
);

/* ---------- 版型 4：橫條 ---------- */

const Stripe = ({
  kind,
  h,
  you,
  it,
}: {
  kind: Role;
  h: number;
  you: ReactNode;
  it: ReactNode;
}) => (
  <div style={{ position: 'relative', height: h, color: '#ffffff' }}>
    <div style={{ position: 'absolute', left: PAD + 10, bottom: 0, height: 206, overflow: 'hidden' }}>
      <Person kind={kind} w={190} />
    </div>
    <div style={{ position: 'absolute', left: 372, right: 0, top: 0, bottom: 0, background: role[kind].fill }} />
    <div style={{ position: 'absolute', left: 0, width: 372, bottom: 0, height: 10, background: ink }} />
    <div
      style={{
        position: 'absolute',
        left: 420,
        right: PAD,
        top: 0,
        bottom: 0,
        display: 'grid',
        gridTemplateColumns: '230px 1fr 1fr',
        columnGap: 48,
        alignItems: 'center',
        fontSize: 34,
      }}
    >
      <span style={{ fontWeight: 900, fontSize: 40 }}>{role[kind].label}</span>
      <span>{you}</span>
      <span style={{ fontWeight: 700 }}>{it}</span>
    </div>
  </div>
);

/* ---------- 版型 5：長條圖 ---------- */

const Bar = ({
  name,
  note,
  value,
  d,
}: {
  name: string;
  note?: string;
  value: number;
  d: number;
}) => (
  <div style={{ display: 'grid', gridTemplateColumns: '360px 1fr', alignItems: 'center', height: 118 }}>
    <div style={{ lineHeight: 1.25 }}>
      <div style={{ fontSize: 36, fontWeight: 900 }}>{name}</div>
      {note ? <div style={{ fontSize: 24, color: muted }}>{note}</div> : null}
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
      <Anim
        play={`fd-grow 0.6s ${IN + d}s cubic-bezier(0, 0, 0.2, 1) both`}
        style={{
          width: value * 14.5,
          height: 56,
          background: role.code.fill,
          borderRadius: '0 4px 4px 0',
          transformOrigin: '0 50%',
        }}
      />
      <Anim
        play={`fd-say 0.25s ${IN + d + 0.5}s ease-out both`}
        style={{ fontSize: 40, fontWeight: 900, transformOrigin: '0 50%' }}
      >
        {value.toFixed(1)}%
      </Anim>
    </div>
  </div>
);

/* ---------- 齒輪（模型＝引擎） ---------- */

const Gear = ({ size, spin = 14, hole = '#ffffff' }: { size: number; spin?: number; hole?: string }) => {
  const live = useIsActivePage();
  return (
    <svg
      data-fd
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden
      style={{ display: 'block', animation: live ? `fd-spin ${spin}s linear infinite` : undefined }}
    >
      <g fill={sun}>
        <circle cx="50" cy="50" r="36" />
        <rect x="41" y="2" width="18" height="96" rx="5" />
        <rect x="41" y="2" width="18" height="96" rx="5" transform="rotate(45 50 50)" />
        <rect x="41" y="2" width="18" height="96" rx="5" transform="rotate(90 50 50)" />
        <rect x="41" y="2" width="18" height="96" rx="5" transform="rotate(135 50 50)" />
      </g>
      <circle cx="50" cy="50" r="15" fill={hole} />
    </svg>
  );
};

/* ---------- 換頁 ---------- */

// 舊頁先淡出、新頁再淡入，避免兩頁文字疊在一起。所有頁面共用同一個底色，所以可以經過底色
const fade: Pick<SlideTransition, 'throughBackground' | 'exit' | 'enter'> = {
  throughBackground: true,
  exit: { duration: 120, easing: 'ease-in', keyframes: [{ opacity: 1 }, { opacity: 0 }] },
  enter: {
    duration: 200,
    delay: 120,
    easing: 'cubic-bezier(0, 0, 0.2, 1)',
    keyframes: [{ opacity: 0 }, { opacity: 1 }],
  },
};
export const transition: SlideTransition = { duration: 320, ...fade };
const morphTransition: SlideTransition = {
  duration: 320,
  ...fade,
  morph: { duration: 700, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
};
```

## Motion

- Philosophy: rich。動作都來自辦公室情境，不使用泛用的「淡入上移」。
- 動作詞彙只有這幾個：
  - `fd-pop`：人物從桌子後面冒出來，左到右依序。
  - `fd-say`：人物就定位後，對話框彈開。
  - `fd-swipe`：螢光筆劃過重點。
  - `fd-grow`：長條從左邊長出來。
  - `fd-spin`、`fd-drive`：齒輪轉動、車子開進來，只用在「模型是引擎」的比喻。
  - 待機：呼吸、眨眼、揮手、打字，幅度很小。
- 換頁：舊頁 0.12 秒淡出，新頁 0.2 秒淡入，不同時淡化，避免兩頁文字重疊。進場動畫等新頁出現後才開始（`IN`）。
- 同一個人物跨頁時用 `MorphElement`，一份簡報一次就好。前後兩頁的桌面線要在同一個高度，人物才不會浮起來。
- 數字與標籤要等它所屬的圖形畫完才出現。
- 逐步顯示（`Steps`）只用在順序有意義的頁面。第一項不包 `Step`，避免畫面空白。
- 所有動畫經過 `useIsActivePage()`，縮圖與匯出會直接顯示完成畫面。系統設定「減少動態效果」時自動關閉。

Keyframes 都在上面的 `FD_CSS` 裡。

## Aesthetic

平塗插畫加大色塊，像親切的辦公室櫃台。三位同事是整份簡報的主角，其他元素保持安靜：沒有陰影、沒有漸層、沒有大寫小標、沒有裝飾性編號。圓角只出現在人物、對話框和小標籤上，桌子和表格是直角。避免把所有內容都裝進一樣的圓角卡片。

## Example usage

```tsx
// 封面
const Cover: Page = () => (
  <Frame tone="#ffffff">
    <h1
      style={{
        position: 'absolute',
        left: PAD,
        top: 96,
        fontFamily: 'var(--osd-font-display)',
        fontSize: 'var(--osd-size-hero)',
        fontWeight: 900,
        lineHeight: 1.12,
        margin: 0,
      }}
    >
      主流 AI 產品
      <br />
      怎麼分工
    </h1>
    <p style={{ position: 'absolute', left: PAD, top: 500, fontSize: 44, fontWeight: 700, margin: 0 }}>
      同一家公司有好幾個 AI，
      <br />
      各做各的事
    </p>
    <div style={{ position: 'absolute', left: 900, bottom: 280 }}>
      <PopUp kind="chat" w={330} d={0.2} />
    </div>
    <div style={{ position: 'absolute', left: 1206, bottom: 280 }}>
      <PopUp kind="helper" w={330} d={0.42} />
    </div>
    <div style={{ position: 'absolute', left: 1512, bottom: 280 }}>
      <PopUp kind="code" w={330} d={0.64} />
    </div>
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 280, background: ink }} />
    <div style={{ position: 'absolute', left: 930, bottom: 168, width: 270, height: 72, background: role.chat.fill, color: '#ffffff', fontSize: 34, fontWeight: 900, display: 'grid', placeItems: 'center', borderRadius: 10 }}>
      聊天與交辦
    </div>
    <div style={{ position: 'absolute', left: 1236, bottom: 168, width: 270, height: 72, background: role.helper.fill, color: '#ffffff', fontSize: 34, fontWeight: 900, display: 'grid', placeItems: 'center', borderRadius: 10 }}>
      個人助理
    </div>
    <div style={{ position: 'absolute', left: 1542, bottom: 168, width: 270, height: 72, background: role.code.fill, color: '#ffffff', fontSize: 34, fontWeight: 900, display: 'grid', placeItems: 'center', borderRadius: 10 }}>
      寫程式
    </div>
  </Frame>
);
```
