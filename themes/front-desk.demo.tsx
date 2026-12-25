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

// 示範檔不能匯入本地素材，所以字型走 Google Fonts；正式簡報用 assets/fonts/ 的離線字型
const FD_STYLE_ID = 'osd-styles-front-desk-demo';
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
@import url('https://fonts.googleapis.com/css2?family=Chiron+GoRound+TC:wght@200..900&display=swap');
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

const MailIcon = () => (
  <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden>
    <rect x="6" y="20" width="84" height="58" rx="10" fill={ink} />
    <path d="M14 30 L48 56 L82 30" fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const LockIcon = () => (
  <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden>
    <path d="M28 46 V32 a20 20 0 0 1 40 0 V46" fill="none" stroke={ink} strokeWidth="10" />
    <rect x="14" y="42" width="68" height="48" rx="10" fill={ink} />
    <circle cx="48" cy="66" r="8" fill="#ffffff" />
  </svg>
);
const CheckIcon = () => (
  <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden>
    <circle cx="42" cy="42" r="30" fill="#ffffff" stroke={ink} strokeWidth="9" />
    <path d="M65 65 L86 86" stroke={ink} strokeWidth="13" strokeLinecap="round" />
    <path d="M29 42 l9 10 l17 -20" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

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

// §2
const Roles: Page = () => (
  <Frame tone="#ffffff">
    <Title>三種產品，像辦公室裡的三種人</Title>
    <Desk
      kind="chat"
      x={0}
      w={640}
      pad={120}
      d={0.1}
      morph="chat"
      says={
        <>
          例：把這份 Excel
          <br />
          做成 10 頁簡報
        </>
      }
      name="聊天與交辦"
      what="坐你旁邊的萬能同事"
      limit="你先開口問"
    />
    <Desk
      kind="helper"
      x={640}
      w={600}
      d={0.35}
      says={
        <>
          例：每天早上整理信箱，
          <br />
          告訴你哪三封要先回
        </>
      }
      name="個人助理"
      what="會自己盯進度的秘書"
      limit="它會主動找你"
    />
    <Desk
      kind="code"
      x={1240}
      w={680}
      d={0.6}
      says="例：做一個部門請假登記網頁"
      name="寫程式"
      what="外包的工程師"
      limit="你開需求"
    />
  </Frame>
);

const mergeCols = '300px 1fr';
// §2 後半
const Merge: Page = () => (
  <Frame dateTone="#ffffff">
    <Title sub="以前要自己切換「聊天」或「做事」">
      今年最大的變化：聊天和做事合併了
    </Title>
    <div style={{ position: 'absolute', left: 112, bottom: 1080 - DESK_TOP }}>
      <PopUp kind="chat" w={390} morph="chat" />
    </div>
    <div style={{ position: 'absolute', left: 0, width: 680, top: DESK_TOP, bottom: 0, background: role.chat.fill, borderTop: `14px solid ${ink}`, boxSizing: 'border-box', padding: '48px 0 0 120px', color: '#ffffff', fontSize: 52, fontWeight: 900, lineHeight: 1.35 }}>
      現在直接
      <br />
      講需求就好
    </div>
    <div style={{ position: 'absolute', left: 760, right: PAD, top: 320 }}>
      <Row cols={mergeCols} h={190}>
        <span style={{ fontSize: 52, fontWeight: 900 }}>Claude</span>
        <span>
          <Mark d={0.3}>9 月 16 日</Mark>
          <br />
          專門處理長工作的 Cowork，併入 Claude
        </span>
      </Row>
      <Row cols={mergeCols} h={190}>
        <span style={{ fontSize: 52, fontWeight: 900 }}>ChatGPT</span>
        <span>
          <Mark d={0.5}>12 月 14 日</Mark>
          <br />
          Chat（聊天）和 Work（做事）合併
        </span>
      </Row>
      <Row cols={mergeCols} h={190}>
        <span style={{ fontSize: 52, fontWeight: 900 }}>Gemini</span>
        <span>
          <span style={{ color: muted, fontWeight: 700 }}>尚未合併</span>
          <br />
          保留「聊天／任務」切換鈕
        </span>
      </Row>
    </div>
  </Frame>
);
Merge.transition = morphTransition;
Roles.transition = morphTransition;

// §4.4
const SpaceXSI: Page = () => (
  <Frame tone="#ffffff">
    <Sign
      name="SpaceXSI"
      tag="一次請一整隊 AI 同事"
      note={
        <>
          馬斯克的 AI 公司，以前叫 xAI、SpaceXAI，10 月起改名。
          <br />
          Grok Build 前身是很紅的程式編輯器 Cursor。
        </>
      }
    />
    <Desk
      kind="chat"
      x={0}
      w={640}
      pad={120}
      d={0.1}
      says={
        <>
          例：網友現在怎麼討論
          <br />
          某個新產品
        </>
      }
      name="Grok"
      what={
        <>
          和社群平台 X 綁在一起的
          <br />
          聊天助理
        </>
      }
    />
    <Desk
      kind="helper"
      x={640}
      w={600}
      d={0.3}
      says={
        <>
          例：一個整理廣告成效，
          <br />
          另一個核對報帳
        </>
      }
      name="Grok Bot"
      what={
        <>
          一隊 Bot，各有名字和職務，
          <br />
          能進 Teams 和會議
        </>
      }
    />
    <Desk
      kind="code"
      x={1240}
      w={680}
      d={0.5}
      says="例：工程師邊寫，AI 邊補、邊改"
      name="Grok Build"
      what="可以自己選用其他公司的模型"
    />
  </Frame>
);

const mapCols = '360px 440px 440px 440px';
// §3
const ProductMap: Page = () => (
  <Frame>
    <Title>六家公司，三種產品，一張表看完</Title>
    <div style={{ position: 'absolute', left: 512, bottom: 768 }}>
      <PopUp kind="chat" w={106} d={0.1} />
    </div>
    <div style={{ position: 'absolute', left: 952, bottom: 768 }}>
      <PopUp kind="helper" w={106} d={0.25} />
    </div>
    <div style={{ position: 'absolute', left: 1392, bottom: 768 }}>
      <PopUp kind="code" w={106} d={0.4} />
    </div>
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 312 }}>
      <div style={{ display: 'grid', gridTemplateColumns: mapCols }}>
        <HeadCell>公司</HeadCell>
        <HeadCell bg={role.chat.fill}>聊天與交辦</HeadCell>
        <HeadCell bg={role.helper.fill}>個人助理</HeadCell>
        <HeadCell bg={role.code.fill}>寫程式</HeadCell>
      </div>
      <Row cols={mapCols} h={98}>
        <Cell bold>OpenAI</Cell>
        <Cell>ChatGPT</Cell>
        <Cell>dots</Cell>
        <Cell>Codex</Cell>
      </Row>
      <Row cols={mapCols} h={98}>
        <Cell bold>Anthropic</Cell>
        <Cell>Claude</Cell>
        <Cell>Claude Duet</Cell>
        <Cell>Claude Code</Cell>
      </Row>
      <Row cols={mapCols} h={98}>
        <Cell bold>Google</Cell>
        <Cell>Gemini</Cell>
        <Cell>Gemini 任務</Cell>
        <Cell>Antigravity</Cell>
      </Row>
      <Row cols={mapCols} h={98}>
        <Cell bold>SpaceXSI</Cell>
        <Cell>Grok</Cell>
        <Cell>Grok Bot</Cell>
        <Cell>Grok Build</Cell>
      </Row>
      <Row cols={mapCols} h={98}>
        <Cell bold>Meta</Cell>
        <Cell>Meta AI</Cell>
        <Cell>Muse</Cell>
        <Cell>Muse Code</Cell>
      </Row>
      <Row cols={mapCols} h={98}>
        <Cell bold>Microsoft</Cell>
        <Cell>Microsoft 365 Copilot</Cell>
        <Cell>—</Cell>
        <Cell>GitHub Copilot</Cell>
      </Row>
    </div>
  </Frame>
);

// §5
const SameTask: Page = () => (
  <Frame>
    <Title sub="情境：每週一要交部門週報">同一件事，交給三種產品</Title>
    <div style={{ position: 'absolute', left: 698, right: PAD, top: 250, display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 48, fontSize: 30, fontWeight: 700 }}>
      <span>你要做的</span>
      <span>它會做的</span>
    </div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 312 }}>
      <Steps>
        <Stripe kind="chat" h={220} you="週一上傳 Excel，說「做成週報」" it="給你一份 Word 或簡報" />
        <Step>
          <Stripe
            kind="helper"
            h={220}
            you={
              <>
                交代一次「每週一早上
                <br />
                準備好週報」
              </>
            }
            it="自己抓資料、先寫好，等你確認"
          />
        </Step>
        <Step>
          <Stripe
            kind="code"
            h={220}
            you="說明週報規則，請工程師操作"
            it={
              <>
                做出一個會自動
                <br />
                產生週報的小系統
              </>
            }
          />
        </Step>
      </Steps>
    </div>
  </Frame>
);

// §6.1
const Usage: Page = () => (
  <Frame>
    <Title sub="過去一年用過的 AI 寫程式工具，可複選">最多工程師用過的是 Claude Code</Title>
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 268 }}>
      <Bar name="Claude Code" value={65.5} d={0.1} />
      <Bar name="GitHub Copilot" value={58.7} d={0.2} />
      <Bar name="Codex" value={29.5} d={0.3} />
      <Bar name="Cursor" note="現在的 Grok Build" value={25.5} d={0.4} />
      <Bar name="Antigravity" value={16.0} d={0.5} />
    </div>
    <div style={{ position: 'absolute', right: 160, top: 580 }}>
      <PopUp kind="code" w={290} d={0.6} />
    </div>
    <div style={{ position: 'absolute', left: 1400, right: 0, top: 894, height: 14, background: ink }} />
    <p style={{ position: 'absolute', left: PAD, top: 930, fontSize: 28, color: muted, margin: 0 }}>
      「用過的人多」不等於「比較好」。來源：Stack Overflow 2026 年調查，約 1.2 萬人回答。
    </p>
  </Frame>
);

// §9
const Habits: Page = () => (
  <Frame>
    <Title>交給 AI 之前的三個習慣</Title>
    <Steps>
        <Note
          x={120}
          tilt={-1.6}
          icon={<MailIcon />}
          head={
            <>
              寄信、付款、刪除，
              <br />
              設定成「先問我」
            </>
          }
          body="這三件事做錯了很難收回"
        />
      <Step>
        <Note
          x={704}
          tilt={1}
          icon={<LockIcon />}
          head={
            <>
              公司機密，先問過
              <br />
              資訊部門再上傳
            </>
          }
          body="先弄清楚資料會存在哪裡"
        />
      </Step>
      <Step>
        <Note
          x={1288}
          tilt={-0.8}
          icon={<CheckIcon />}
          head={
            <>
              數字和日期，
              <br />
              自己核對一次
            </>
          }
          body={
            <>
              AI 有時會把沒做完的事
              <br />
              說成做完了
            </>
          }
        />
      </Step>
    </Steps>
  </Frame>
);

export default [Cover, Roles, Merge, SpaceXSI, ProductMap, SameTask, Usage, Habits] satisfies Page[];
