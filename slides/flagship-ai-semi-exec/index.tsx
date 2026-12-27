import {
  type DesignSystem,
  type Page,
  type SlideMeta,
  type SlideTransition,
  Step,
  Steps,
  useIsActivePage,
  useSlidePageNumber,
} from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';

export const design: DesignSystem = {
  palette: {
    bg: '#F4F6F9',
    text: '#0F1C2E',
    accent: '#1B4D7E',
  },
  fonts: {
    display:
      '"Microsoft JhengHei", "PingFang TC", "Noto Sans TC", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
    body: '"Microsoft JhengHei", "PingFang TC", "Noto Sans TC", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
  },
  typeScale: {
    hero: 92,
    body: 28,
  },
  radius: 14,
};

const ui = {
  surface: '#FFFFFF',
  surfaceTint: '#EAF0F6',
  surfaceAccent: '#E3EEF8',
  inkSoft: '#3A4A5E',
  inkMuted: '#64748B',
  rule: '#DCE3EC',
  ruleStrong: '#C5D1DF',
  teal: '#0F6A73',
  tealBg: '#E4F4F5',
  copper: '#9A5B25',
  copperBg: '#FAF0E4',
  green: '#1F6B4B',
  greenBg: '#E6F4EC',
  red: '#A33333',
  redBg: '#FBEAEA',
  navyDeep: '#0D223B',
};

const numFont = 'Georgia, "Times New Roman", serif';

const EASE_OUT = 'cubic-bezier(0, 0, 0.2, 1)';
const EASE_IN = 'cubic-bezier(0.4, 0, 1, 1)';
const HOLD: Keyframe[] = [{ opacity: 1 }, { opacity: 1 }];

export const transition: SlideTransition = {
  duration: 260,
  exit: { duration: 260, easing: EASE_IN, keyframes: HOLD },
  enter: {
    duration: 260,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: 'translateY(6px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
  },
};

const settleTransition: SlideTransition = {
  duration: 280,
  exit: { duration: 280, easing: EASE_IN, keyframes: HOLD },
  enter: {
    duration: 280,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: 'translateY(10px)', filter: 'blur(3px)' },
      { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' },
    ],
  },
};

const STYLE_ID = 'osd-styles-flagship-ai-semi-exec';
const css = `
  .se-rise {
    animation: se-rise 0.46s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  .se-d1 { animation-delay: 0.06s; }
  .se-d2 { animation-delay: 0.14s; }
  .se-d3 { animation-delay: 0.22s; }
  [data-still] .se-rise { animation: none !important; }
  @media (prefers-reduced-motion: reduce) {
    .se-rise { animation: none !important; }
  }
  @keyframes se-rise {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

if (typeof document !== 'undefined') {
  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = STYLE_ID;
    document.head.appendChild(style);
  }
  if (style.textContent !== css) style.textContent = css;
}

type Tone = 'accent' | 'teal' | 'copper' | 'green' | 'red' | 'navy';

const toneMap: Record<Tone, { bg: string; color: string }> = {
  accent: { bg: ui.surfaceAccent, color: 'var(--osd-accent)' },
  teal: { bg: ui.tealBg, color: ui.teal },
  copper: { bg: ui.copperBg, color: ui.copper },
  green: { bg: ui.greenBg, color: ui.green },
  red: { bg: ui.redBg, color: ui.red },
  navy: { bg: ui.navyDeep, color: '#FFFFFF' },
};

const Badge = ({ label, tone = 'accent' }: { label: string; tone?: Tone }) => {
  const c = toneMap[tone];
  return (
    <span
      style={{
        display: 'inline-block',
        alignSelf: 'flex-start',
        width: 'fit-content',
        padding: '6px 15px',
        borderRadius: 999,
        background: c.bg,
        color: c.color,
        fontSize: 22,
        fontWeight: 700,
        lineHeight: 1.2,
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </span>
  );
};

const cardBase: CSSProperties = {
  background: ui.surface,
  border: `1px solid ${ui.ruleStrong}`,
  borderRadius: 'var(--osd-radius)',
  padding: '30px 34px',
  boxSizing: 'border-box',
  boxShadow: '0 4px 18px rgba(15, 28, 46, 0.04)',
};

const PageShell = ({
  children,
  footerLabel = '2026 旗艦 AI 產品生態與能力邊界指南・前瞻研發主管版',
  center = false,
}: {
  children: ReactNode;
  footerLabel?: string;
  center?: boolean;
}) => {
  const active = useIsActivePage();
  const { current, total } = useSlidePageNumber();
  return (
    <div
      data-still={!active || undefined}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: 'var(--osd-bg)',
        color: 'var(--osd-text)',
        fontFamily: 'var(--osd-font-body)',
        boxSizing: 'border-box',
        padding: '100px 120px 108px 120px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: center ? 'center' : 'flex-start',
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          background: 'var(--osd-accent)',
        }}
      />
      {children}
      <div
        style={{
          position: 'absolute',
          left: 120,
          right: 120,
          bottom: 42,
          paddingTop: 16,
          borderTop: `1px solid ${ui.rule}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 22,
          color: ui.inkMuted,
          letterSpacing: '0.02em',
        }}
      >
        <span>{footerLabel}</span>
        <span style={{ fontFamily: numFont, fontWeight: 700, color: ui.inkSoft }}>
          {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
};

const PageHeader = ({
  eyebrow,
  title,
  subtitle,
  marginBottom = 32,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  marginBottom?: number;
}) => (
  <div style={{ marginBottom }}>
    <div
      className="se-rise"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        fontSize: 22,
        fontWeight: 700,
        color: ui.teal,
        letterSpacing: '0.08em',
        marginBottom: 10,
      }}
    >
      <span
        style={{
          width: 26,
          height: 3,
          background: ui.teal,
          display: 'inline-block',
        }}
      />
      <span>{eyebrow}</span>
    </div>
    <h2
      className="se-rise se-d1"
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 54,
        fontWeight: 800,
        lineHeight: 1.18,
        margin: 0,
        color: 'var(--osd-text)',
      }}
    >
      {title}
    </h2>
    {subtitle ? (
      <p
        className="se-rise se-d2"
        style={{
          fontSize: 26,
          lineHeight: 1.4,
          color: ui.inkSoft,
          margin: '10px 0 0 0',
        }}
      >
        {subtitle}
      </p>
    ) : null}
  </div>
);

const FootStrip = ({
  label,
  text,
  tone = 'teal',
}: {
  label: string;
  text: string;
  tone?: 'teal' | 'copper' | 'accent';
}) => {
  const c = toneMap[tone];
  return (
    <div
      style={{
        marginTop: 22,
        padding: '15px 24px',
        borderRadius: 12,
        background: c.bg,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        fontSize: 24,
      }}
    >
      <span style={{ fontWeight: 800, color: c.color, whiteSpace: 'nowrap' }}>{label}</span>
      <span style={{ color: 'var(--osd-text)' }}>{text}</span>
    </div>
  );
};

const TierCard = ({
  num,
  title,
  tag,
  tone,
  output,
  value,
}: {
  num: string;
  title: string;
  tag: string;
  tone: Tone;
  output: string;
  value: string;
}) => (
  <div
    style={{
      ...cardBase,
      padding: '26px 32px',
      height: 244,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: 12,
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
        <span
          style={{
            fontFamily: numFont,
            fontSize: 32,
            fontWeight: 700,
            color: 'var(--osd-accent)',
          }}
        >
          {num}
        </span>
        <span style={{ fontSize: 33, fontWeight: 800, color: 'var(--osd-text)' }}>{title}</span>
      </div>
      <Badge label={tag} tone={tone} />
    </div>
    <div style={{ fontSize: 25, color: ui.inkSoft, lineHeight: 1.4 }}>{output}</div>
    <div
      style={{
        fontSize: 24,
        fontWeight: 700,
        color: ui.teal,
        borderTop: `1px solid ${ui.rule}`,
        paddingTop: 12,
      }}
    >
      {value}
    </div>
  </div>
);

const CampOverviewRow = ({
  company,
  model,
  products,
  security,
  isLast = false,
}: {
  company: string;
  model: string;
  products: string;
  security: string;
  isLast?: boolean;
}) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '240px 295px 540px 1fr',
        alignItems: 'center',
        gap: 24,
        padding: '20px 26px',
        borderBottom: isLast ? 'none' : `1px solid ${ui.rule}`,
        background: ui.surface,
      }}
    >
    <div style={{ fontSize: 27, fontWeight: 800, color: 'var(--osd-text)', whiteSpace: 'nowrap' }}>
      {company}
    </div>
    <div style={{ fontSize: 23, fontWeight: 700, color: 'var(--osd-accent)', whiteSpace: 'nowrap' }}>
      {model}
    </div>
    <div style={{ fontSize: 24, color: ui.inkSoft, lineHeight: 1.35 }}>{products}</div>
    <div style={{ fontSize: 23, color: ui.teal, fontWeight: 600, lineHeight: 1.35 }}>
      {security}
    </div>
  </div>
);

const GoogleColCard = ({
  tag,
  tone,
  name,
  role,
  strength,
  example,
}: {
  tag: string;
  tone: Tone;
  name: string;
  role: string;
  strength: string;
  example: string;
}) => (
  <div
    style={{
      ...cardBase,
      padding: '26px 28px',
      height: 515,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: 16,
    }}
  >
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Badge label={tag} tone={tone} />
      <h3 style={{ fontSize: 32, fontWeight: 800, margin: 0, lineHeight: 1.2 }}>{name}</h3>
      <p style={{ fontSize: 24, lineHeight: 1.44, color: ui.inkSoft, margin: 0 }}>{role}</p>
      <div
        style={{
          fontSize: 23,
          lineHeight: 1.42,
          fontWeight: 600,
          color: 'var(--osd-text)',
          paddingLeft: 14,
          borderLeft: `4px solid var(--osd-accent)`,
        }}
      >
        {strength}
      </div>
    </div>
    <div
      style={{
        background: ui.surfaceTint,
        borderRadius: 10,
        padding: '16px 18px',
      }}
    >
      <div style={{ fontSize: 22, fontWeight: 800, color: ui.teal, marginBottom: 4 }}>
        半導體研發場景
      </div>
      <div style={{ fontSize: 23, lineHeight: 1.42, color: 'var(--osd-text)' }}>{example}</div>
    </div>
  </div>
);

const DualProductCard = ({
  tag,
  tone,
  name,
  positioning,
  highlight,
  exampleLabel = '研發場景實例',
  example,
}: {
  tag: string;
  tone: Tone;
  name: string;
  positioning: string;
  highlight: string;
  exampleLabel?: string;
  example: string;
}) => (
  <div
    style={{
      ...cardBase,
      padding: '30px 34px',
      height: 510,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: 18,
    }}
  >
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Badge label={tag} tone={tone} />
      <h3 style={{ fontSize: 36, fontWeight: 800, margin: 0, lineHeight: 1.2 }}>{name}</h3>
      <p style={{ fontSize: 26, lineHeight: 1.44, color: ui.inkSoft, margin: 0 }}>{positioning}</p>
      <div
        style={{
          fontSize: 24,
          lineHeight: 1.42,
          color: 'var(--osd-text)',
          fontWeight: 600,
          paddingLeft: 16,
          borderLeft: `4px solid var(--osd-accent)`,
        }}
      >
        {highlight}
      </div>
    </div>
    <div
      style={{
        background: ui.surfaceTint,
        borderRadius: 12,
        padding: '18px 22px',
      }}
    >
      <div style={{ fontSize: 22, fontWeight: 800, color: ui.teal, marginBottom: 4 }}>
        {exampleLabel}
      </div>
      <div style={{ fontSize: 24, lineHeight: 1.44, color: 'var(--osd-text)' }}>{example}</div>
    </div>
  </div>
);

const RiskCard = ({
  badge,
  tone,
  borderColor,
  items,
  rule,
}: {
  badge: string;
  tone: Tone;
  borderColor: string;
  items: string;
  rule: string;
}) => (
  <div
    style={{
      ...cardBase,
      padding: '24px 26px',
      borderTop: `5px solid ${borderColor}`,
      height: 330,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: 14,
    }}
  >
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Badge label={badge} tone={tone} />
      <div style={{ fontSize: 24, lineHeight: 1.45, color: 'var(--osd-text)', fontWeight: 600 }}>
        {items}
      </div>
    </div>
    <div
      style={{
        borderTop: `1px solid ${ui.rule}`,
        paddingTop: 12,
        fontSize: 23,
        lineHeight: 1.4,
        color: ui.inkSoft,
      }}
    >
      {rule}
    </div>
  </div>
);

const MatrixRow = ({
  num,
  pain,
  product,
  guardrail,
}: {
  num: string;
  pain: string;
  product: string;
  guardrail: string;
}) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: '52px 510px 275px 1fr',
      alignItems: 'center',
      gap: 20,
      background: ui.surface,
      border: `1px solid ${ui.ruleStrong}`,
      borderRadius: 12,
      padding: '20px 26px',
    }}
  >
    <span style={{ fontFamily: numFont, fontSize: 28, fontWeight: 700, color: 'var(--osd-accent)' }}>
      {num}
    </span>
    <span style={{ fontSize: 25, fontWeight: 700, color: 'var(--osd-text)' }}>{pain}</span>
    <Badge label={product} tone="accent" />
    <span style={{ fontSize: 23, color: ui.inkSoft, lineHeight: 1.35 }}>{guardrail}</span>
  </div>
);

const GuardrailCard = ({
  num,
  title,
  desc,
}: {
  num: string;
  title: string;
  desc: string;
}) => (
  <div
    style={{
      ...cardBase,
      padding: '26px 28px',
      borderLeft: `5px solid ${ui.copper}`,
      height: 295,
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
    }}
  >
    <div style={{ fontFamily: numFont, fontSize: 24, fontWeight: 700, color: ui.copper }}>
      防線 {num}
    </div>
    <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--osd-text)', lineHeight: 1.25 }}>
      {title}
    </div>
    <div style={{ fontSize: 24, lineHeight: 1.46, color: ui.inkSoft }}>{desc}</div>
  </div>
);

const DevRelayCard = ({
  step,
  name,
  role,
  task,
  impression,
}: {
  step: string;
  name: string;
  role: string;
  task: string;
  impression: string;
}) => (
  <div
    style={{
      ...cardBase,
      padding: '26px 24px',
      height: 515,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: 14,
    }}
  >
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ fontFamily: numFont, fontSize: 22, fontWeight: 700, color: ui.teal }}>
        STAGE {step}
      </div>
      <div style={{ fontSize: 30, fontWeight: 800, color: 'var(--osd-text)', lineHeight: 1.2 }}>
        {name}
      </div>
      <Badge label={role} tone="accent" />
      <p style={{ fontSize: 23, lineHeight: 1.46, color: ui.inkSoft, margin: '4px 0 0 0' }}>{task}</p>
    </div>
    <div style={{ borderTop: `1px solid ${ui.rule}`, paddingTop: 14 }}>
      <div style={{ fontSize: 22, fontWeight: 800, color: ui.copper, marginBottom: 4 }}>
        開發圈口碑
      </div>
      <div style={{ fontSize: 23, lineHeight: 1.4, color: 'var(--osd-text)' }}>{impression}</div>
    </div>
  </div>
);

const PhaseCard = ({
  phase,
  horizon,
  title,
  action,
  goal,
}: {
  phase: string;
  horizon: string;
  title: string;
  action: string;
  goal: string;
}) => (
  <div
    style={{
      ...cardBase,
      padding: '30px 30px',
      height: 495,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: 16,
    }}
  >
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span
          style={{
            fontFamily: numFont,
            fontSize: 48,
            fontWeight: 700,
            color: 'var(--osd-accent)',
            lineHeight: 1,
          }}
        >
          {phase}
        </span>
        <Badge label={horizon} tone="teal" />
      </div>
      <h3 style={{ fontSize: 31, fontWeight: 800, margin: 0, lineHeight: 1.28 }}>{title}</h3>
      <p style={{ fontSize: 25, lineHeight: 1.48, color: ui.inkSoft, margin: 0 }}>{action}</p>
    </div>
    <div
      style={{
        background: ui.surfaceAccent,
        borderRadius: 10,
        padding: '16px 20px',
        fontSize: 23,
        fontWeight: 700,
        color: 'var(--osd-accent)',
        lineHeight: 1.4,
      }}
    >
      {goal}
    </div>
  </div>
);

/* ── Page 1: Cover ─────────────────────────────────────────────────────────── */
const Cover: Page = () => (
  <PageShell center footerLabel="前瞻半導體研發主管簡報・2026 年 12 月最新查核版">
    <div style={{ display: 'flex', alignItems: 'stretch', gap: 44 }}>
      <div
        className="se-rise"
        style={{
          width: 10,
          borderRadius: 99,
          background: 'var(--osd-accent)',
          flexShrink: 0,
        }}
      />
      <div>
        <div
          className="se-rise"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
            marginBottom: 26,
          }}
        >
          <Badge label="EXECUTIVE BRIEFING・2026 Q4" tone="navy" />
          <span style={{ fontSize: 24, fontWeight: 700, color: ui.teal }}>
            不講軟體黑話・聚焦能力邊界與導入前提
          </span>
        </div>
        <h1
          className="se-rise se-d1"
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 'var(--osd-size-hero)',
            fontWeight: 900,
            lineHeight: 1.16,
            margin: '0 0 32px 0',
            color: 'var(--osd-text)',
          }}
        >
          2026 旗艦 AI 產品生態
          <br />
          與研發能力邊界地圖
        </h1>
        <p
          className="se-rise se-d2"
          style={{
            fontSize: 34,
            lineHeight: 1.48,
            color: ui.inkSoft,
            margin: '0 0 44px 0',
            maxWidth: 1320,
          }}
        >
          從「審文件與讀論文」出發，一次釐清六大陣營最新整併現況、
          <br />
          半導體文件的真實失效點，以及團隊可落地的使用紅線。
        </p>
        <div className="se-rise se-d3" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Badge label="Google" tone="accent" />
          <Badge label="Anthropic" tone="accent" />
          <Badge label="OpenAI" tone="accent" />
          <Badge label="SpaceXSI" tone="accent" />
          <Badge label="Meta" tone="copper" />
          <Badge label="Microsoft" tone="teal" />
        </div>
      </div>
    </div>
  </PageShell>
);
Cover.transition = settleTransition;

/* ── Page 2: Anchor From Current Experience ────────────────────────────────── */
const CurrentAnchor: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="現況定位"
      title="從你已用過的起點，看 2026 年 AI 走到哪裡"
      subtitle="審文件、讀半導體論文與接觸 Gemini Notebook 是第 1 階段；今年各家已跨入代理執行時代。"
      marginBottom={30}
    />
    <div
      style={{
        background: ui.navyDeep,
        color: '#FFFFFF',
        borderRadius: 'var(--osd-radius)',
        padding: '22px 32px',
        marginBottom: 28,
        display: 'flex',
        alignItems: 'center',
        gap: 22,
      }}
    >
      <Badge label="核心演進" tone="teal" />
      <div style={{ fontSize: 27, lineHeight: 1.4 }}>
        <strong>代理式執行（Agentic Execution）</strong>
        ：AI 不再只回一段參考文字，而是能依授權跨資料夾產出成品、背景定時追蹤，或協助自建分析工具。
      </div>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 34 }}>
      <Steps>
        <div
          style={{
            ...cardBase,
            padding: '34px 38px',
            height: 340,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 18,
          }}
        >
          <Badge label="你目前熟悉的使用起點" tone="copper" />
          <h3 style={{ fontSize: 34, fontWeight: 800, margin: 0 }}>單次問答與文獻摘要</h3>
          <p style={{ fontSize: 26, lineHeight: 1.5, color: ui.inkSoft, margin: 0 }}>
            丟單份論文或文件給 Gemini 摘要、翻譯與初審；因為不確定準度與能力邊界，較少深入嵌入日常研發流程。
          </p>
        </div>
        <Step>
          <div
            style={{
              ...cardBase,
              padding: '34px 38px',
              height: 340,
              borderColor: 'var(--osd-accent)',
              borderWidth: 2,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 18,
            }}
          >
            <Badge label="2026 年底實際能力範疇" tone="accent" />
            <h3 style={{ fontSize: 34, fontWeight: 800, margin: 0 }}>可追溯深讀 → 成品產出 → 自建工具</h3>
            <p style={{ fontSize: 26, lineHeight: 1.5, color: ui.inkSoft, margin: 0 }}>
              先用鎖定來源降幻覺，再將跨檔比對、公開情報定時追蹤交給代理；同時必須劃清 IP 紅線與覆核關卡。
            </p>
          </div>
        </Step>
      </Steps>
    </div>
  </PageShell>
);

/* ── Page 3: Four Capability Tiers ─────────────────────────────────────────── */
const FourTiers: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="能力光譜"
      title="用「能力四階梯」快速定位所有 AI 產品"
      subtitle="不必背一堆產品型號，先看這項工具幫你承擔哪一層級的工作輸出。"
      marginBottom={26}
    />
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
      <Steps>
        <Step>
          <TierCard
            num="L1"
            title="文獻解析與文件初審"
            tag="目前起點"
            tone="copper"
            output="輸出：摘要、翻譯、多文獻觀點比對、原文頁碼標定。"
            value="價值：快速抓論文脈絡與初篩長文件（Gemini / Notebook）。"
          />
        </Step>
        <Step>
          <TierCard
            num="L2"
            title="跨檔實作與成品產出"
            tag="直接省工時"
            tone="accent"
            output="輸出：授權資料夾或 Office 並排直出 Excel 對照表與評審簡報。"
            value="價值：告別複製貼上與人工整併（統一版 Claude / Copilot）。"
          />
        </Step>
        <Step>
          <TierCard
            num="L3"
            title="背景監控與排程代理"
            tag="主動盯進度"
            tone="teal"
            output="輸出：每日重點晨報、定期公開論文／公告追蹤、草擬追蹤信。"
            value="價值：自動化週期情報與跨時區整理（Tasks / Duet / Dots）。"
          />
        </Step>
        <Step>
          <TierCard
            num="L4"
            title="無程式碼自建內部工具"
            tag="研發加速新選項"
            tone="navy"
            output="輸出：量測資料清理腳本、良率小儀表板、批次轉檔工具。"
            value="價值：非軟體工程師也能做探索工具，不必排隊等 IT 半年。"
          />
        </Step>
      </Steps>
    </div>
  </PageShell>
);

/* ── Page 4: Six Camps Overview ────────────────────────────────────────────── */
const OverviewMap: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="六大陣營總覽・2026/12 最新"
      title="主力模型、最新整併現況與企業資安備註"
      subtitle="2026 下半年多廠已將「聊天」與「代理執行」重新整合回單一入口，減少手動切換。"
      marginBottom={24}
    />
    <div
      style={{
        borderRadius: 'var(--osd-radius)',
        border: `1px solid ${ui.ruleStrong}`,
        overflow: 'hidden',
        boxShadow: '0 4px 18px rgba(15, 28, 46, 0.04)',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '240px 295px 540px 1fr',
          gap: 24,
          padding: '16px 26px',
          background: ui.navyDeep,
          fontSize: 23,
          fontWeight: 700,
          color: '#FFFFFF',
        }}
      >
        <span>公司陣營</span>
        <span>旗艦模型</span>
        <span>主力產品（2026 年底最新命名）</span>
        <span>企業導入與資安備註</span>
      </div>
      <CampOverviewRow
        company="Google"
        model="Gemini 4 Carbon / Neon"
        products="Gemini App、Gemini Notebook、Tasks in Gemini"
        security="Notebook 企業版資料隔離並可直連 M365"
      />
      <CampOverviewRow
        company="Anthropic"
        model="Claude Opus 5.6"
        products="統一版 Claude（整併 Cowork）、Claude Duet"
        security="長文細審口碑佳；機密須走企業隔離合約版"
      />
      <CampOverviewRow
        company="OpenAI"
        model="GPT-6 系列"
        products="ChatGPT（GPT-Live）、Work & Dots、Codex"
        security="團隊看板成熟；內部資料須走企業版控管"
      />
      <CampOverviewRow
        company="SpaceXSI（原 xAI）"
        model="Grok 4.7"
        products="Grok、Grok Bot、Grok Build（原 Cursor）"
        security="公開輿情與定期抓表最快，不放內部機密"
      />
      <CampOverviewRow
        company="Meta"
        model="Muse Spark"
        products="Muse（同模型亦驅動社群常見 Meta AI）"
        security="消費級生態定位，不建議用於公司內部研發"
      />
      <CampOverviewRow
        company="Microsoft"
        model="整合自家與合作模型"
        products="Copilot（Office 代理模式＋Copilot Cowork）"
        security="貼近大廠 M365 合規，仍須防內部權限過寬"
        isLast
      />
    </div>
  </PageShell>
);

/* ── Page 5: Google Three Modes ────────────────────────────────────────────── */
const GoogleCamp: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="陣營 01・GOOGLE（從熟悉起點延伸）"
      title="先切清楚 Google 三個工具的分工與邊界"
      subtitle="旗艦模型換代為 Gemini 4 Carbon / Neon（搭 3.5 Flash）；NotebookLM 已正名為 Gemini Notebook。"
      marginBottom={24}
    />
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }}>
      <Steps>
        <Step>
          <GoogleColCard
            tag="開放探索・即時問答"
            tone="accent"
            name="Gemini App"
            role="適合發散查證、跨領域概念釐清與單份公開 PDF 快速翻譯初審。"
            strength="反應快、支援圖文多模態；但開放問答偶有腦補風險。"
            example="快速讀懂一份跨領域公開技術白皮書，抓出核心主張與待確認問題。"
          />
        </Step>
        <Step>
          <GoogleColCard
            tag="來源鎖定・強烈建議深用"
            tone="teal"
            name="Gemini Notebook"
            role="原 NotebookLM，已與 Gemini 雙向同步；回答嚴格限定於上傳文獻並附出處跳轉。"
            strength="大幅降幻覺；企業版支援資料隔離且能安全匯入 M365 檔案。"
            example="放入 25 篇公開 IEDM / VLSI 論文，交叉整理電性、熱預算與材料差異供逐條覆核。"
          />
        </Step>
        <Step>
          <GoogleColCard
            tag="背景排程・已整併進 App"
            tone="copper"
            name="Tasks in Gemini"
            role="原 Gemini Spark，2026/10 整併至輸入框上方「任務」模式，開放免費試用。"
            strength="電腦關機也在雲端追蹤資訊，自動整理摘要寫進信箱草稿匣。"
            example="每週自動追蹤關鍵設備商公告與主要研討會公開論文動態，定時彙整成團隊快訊。"
          />
        </Step>
      </Steps>
    </div>
    <FootStrip
      label="關鍵提醒"
      tone="copper"
      text="即便使用 Gemini Notebook 鎖定來源，論文中的 log-scale 圖表數值與測試條件註腳仍須點回原文確認。"
    />
  </PageShell>
);

/* ── Page 6: Anthropic Part 1 ──────────────────────────────────────────────── */
const AnthropicPart1: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="陣營 02・ANTHROPIC（上）"
      title="統一版 Claude：長規格書細審與跨檔實作合一"
      subtitle="最新旗艦 Claude Opus 5.6；2026 秋已整併原 Chat 與 Cowork，系統依任務自動切換代理模式。"
      marginBottom={26}
    />
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 34 }}>
      <DualProductCard
        tag="統一介面・深度文本審查"
        tone="accent"
        name="長文件與邏輯細審標竿"
        positioning="科技圈公認對長技術文件、條款細節與邏輯脈絡掌握度最高。"
        highlight="文字精準克制、不浮誇，特別適合審查長規格與起草高層摘要。"
        exampleLabel="公開文件與合規審查實例"
        example="讀入多頁公開產業標準或英文技術規範，快速標出前後章節條件不一致處與重點條款頁碼供工程師覆核。"
      />
      <DualProductCard
        tag="自動切換・原 Cowork 實作能力"
        tone="teal"
        name="授權單一資料夾直出成品"
        positioning="免手動切分頁！授權單一資料夾即可批次產出成品。"
        highlight="直接生成帶公式的 Excel 對照表與簡報初稿，省去反覆複製貼上。"
        exampleLabel="企業隔離合約版＋合於 NDA 前提"
        example="將三家材料規格書與去敏整理表放入專案夾，產出純度、可靠度與交期比較 Excel 與 8 頁評審初稿（關鍵公差須逐條覆核）。"
      />
    </div>
    <FootStrip
      label="資安前提"
      tone="copper"
      text="公開規格立即可試用；凡涉及廠商 NDA 規格書或內部實驗數據，必須透過公司核准的企業隔離合約版執行。"
    />
  </PageShell>
);

/* ── Page 7: Anthropic Part 2 (Claude Duet) ────────────────────────────────── */
const AnthropicPart2: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="陣營 02・ANTHROPIC（下）"
      title="Claude Duet：跨時區晨報與強制人工核准關卡"
      subtitle="2026 年 12 月已在台灣等全球上線；主動整理跨國專案往來，敏感動作一律先停等主管拍板。"
      marginBottom={26}
    />
    <div style={{ display: 'grid', gridTemplateColumns: '1.06fr 0.94fr', gap: 34 }}>
      <div
        style={{
          ...cardBase,
          height: 510,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 18,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Badge label="主動式幕僚長 App" tone="accent" />
          <h3 style={{ fontSize: 36, fontWeight: 800, margin: 0 }}>把跨時區雜訊收斂成決策清單</h3>
          <p style={{ fontSize: 25, lineHeight: 1.5, color: ui.inkSoft, margin: 0 }}>
            跨手機與電腦運作，在背景彙整信箱、行事曆與團隊通訊訊息，上班前主動整理今日最急待決事項。
          </p>
        </div>
        <div
          style={{
            background: ui.copperBg,
            borderRadius: 12,
            padding: '20px 24px',
            borderLeft: `5px solid ${ui.copper}`,
          }}
        >
          <div style={{ fontSize: 23, fontWeight: 800, color: ui.copper, marginBottom: 6 }}>
            控管邊界務必分清
          </div>
          <div style={{ fontSize: 24, lineHeight: 1.45, color: 'var(--osd-text)' }}>
            對外寄信或改資料必經<strong>強制人工核准</strong>；但「動作前核准」只防誤發，不等於資料未離內網——串接公司信箱仍須企業合約授權。
          </div>
        </div>
      </div>
      <div
        style={{
          background: ui.surfaceTint,
          border: `1px solid ${ui.ruleStrong}`,
          borderRadius: 'var(--osd-radius)',
          padding: '28px 32px',
          height: 510,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 18,
              paddingBottom: 14,
              borderBottom: `1px solid ${ui.ruleStrong}`,
            }}
          >
            <span style={{ fontSize: 26, fontWeight: 800 }}>08:00 跨時區研發晨報</span>
            <Badge label="企業核准環境實例" tone="teal" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ background: ui.surface, padding: '16px 20px', borderRadius: 10 }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--osd-accent)' }}>
                美／日／歐往來 28 封信 → 3 項待拍板
              </div>
              <div style={{ fontSize: 23, color: ui.inkSoft, marginTop: 4 }}>
                日本設備夥伴回報測試時程調整，需確認下週驗證窗口是否順延。
              </div>
            </div>
            <div style={{ background: ui.surface, padding: '16px 20px', borderRadius: 10 }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: ui.teal }}>
                10:00 技術審查會背景資料已歸檔
              </div>
              <div style={{ fontSize: 23, color: ui.inkSoft, marginTop: 4 }}>
                已彙整上次審查追蹤清單與本週議程重點置於附件。
              </div>
            </div>
          </div>
        </div>
        <div
          style={{
            background: ui.navyDeep,
            color: '#FFFFFF',
            padding: '14px 20px',
            borderRadius: 10,
            fontSize: 23,
            fontWeight: 700,
          }}
        >
          核准關卡：是否寄出「驗證時程確認回信草稿」？［待主管確認］
        </div>
      </div>
    </div>
    <FootStrip
      label="同廠開發代理"
      tone="accent"
      text="Claude Code — 開發圈公認處理複雜多檔案邏輯最強的金牌主力（詳見第 14 頁）。"
    />
  </PageShell>
);

/* ── Page 8: OpenAI ────────────────────────────────────────────────────────── */
const OpenAICamp: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="陣營 03・OPENAI"
      title="OpenAI：即時語音視覺解圖與部門共享趨勢看板"
      subtitle="旗艦 GPT-6 系列兼具高自然度多模態對談，以及把情報從個人對話沉澱至部門看板的協作能力。"
      marginBottom={26}
    />
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 34 }}>
      <DualProductCard
        tag="即時多模態・內建 GPT-Live"
        tone="accent"
        name="ChatGPT 語音與畫面共享"
        positioning="低延遲全雙工語音，可隨時打斷追問並共享螢幕或紙本鏡頭。"
        highlight="看複雜架構圖或英文白皮書時，像與隨身顧問口頭快速拆解脈絡。"
        exampleLabel="公開文件或企業隔離版實例"
        example="共享一篇公開發表的先進元件架構方塊圖，口頭追問與傳統流程差異及潛在整合瓶頸（關鍵數值仍對照原文）。"
      />
      <DualProductCard
        tag="團隊工作台＋排程雲端代理"
        tone="teal"
        name="ChatGPT Work 與 Dots"
        positioning="Dots 在雲端定時跑任務，Work 負責部門成果沉澱。"
        highlight="複雜文件產出已融入主對話，情報不再散落在個人私人聊天室。"
        exampleLabel="公開情報定時沉澱實例"
        example="設定 Dots 每週五自動彙整公開專利動向與主要對手技術發布，更新至部門共用 Work 看板供全員查閱。"
      />
    </div>
    <FootStrip
      label="同廠開發代理"
      tone="accent"
      text="Codex — 穩定划算的品質驗證與桌面操作幫手，工程師愛用來當獨立第二雙眼睛抓錯。"
    />
  </PageShell>
);

/* ── Page 9: SpaceXSI (formerly xAI) ───────────────────────────────────────── */
const SpaceXSICamp: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="陣營 04・SPACEXSI（原 XAI）"
      title="SpaceXSI：即時產業情報最快，公開網站定期抓表直覺"
      subtitle="原 xAI 於 2026 年 10 月正式更名為 SpaceXSI；旗艦 Grok 4.7 深度連通 X 平台即時討論。"
      marginBottom={26}
    />
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 34 }}>
      <DualProductCard
        tag="即時輿情・突發事件最速"
        tone="accent"
        name="Grok"
        positioning="掌握剛發生的公開公告與技術圈反應，直白不官腔。"
        highlight="專攻公開外部情報，不建議輸入任何公司內部機密文件。"
        exampleLabel="公開產業情報實例"
        example="出口管制新規發布或晶圓／設備大廠法說會剛結束，幾分鐘內彙整公開聲明、分析師重點與技術圈實務解讀。"
      />
      <DualProductCard
        tag="示範學習・網頁自動化機器人"
        tone="teal"
        name="Grok Bot"
        positioning="常駐雲端瀏覽器，專治重複登入公開網頁抓報表。"
        highlight="免寫程式！親自操作一次給它看，就能定時自動跑。"
        exampleLabel="公開標準與資料抓取實例"
        example="示範一次到數個公開標準協會與產業網站抓取每月修訂表與統計，之後每月初自動整理清單發送提醒。"
      />
    </div>
    <FootStrip
      label="同廠開發代理"
      tone="accent"
      text="Grok Build — 由原人氣編輯器 Cursor 併購更名而來，視覺化微調圖表與介面最直覺。"
    />
  </PageShell>
);

/* ── Page 10: Meta vs Microsoft (Consumer vs Enterprise) ───────────────────── */
const ConsumerVsEnterprise: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="陣營 05 & 06・資安與定位分水嶺"
      title="Meta Muse（消費級）vs Microsoft Copilot（企業級）"
      subtitle="放在一起看最清楚：誰代表大眾普及趨勢，誰最貼近半導體大廠的 M365 合規工作流。"
      marginBottom={24}
    />
    <div style={{ display: 'grid', gridTemplateColumns: '0.92fr 1.08fr', gap: 34 }}>
      <Steps>
        <Step>
          <div
            style={{
              ...cardBase,
              height: 515,
              borderTop: `5px solid ${ui.copper}`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Badge label="Meta・消費級普及標竿" tone="copper" />
              <h3 style={{ fontSize: 34, fontWeight: 800, margin: 0 }}>Muse（模型 Muse Spark）</h3>
              <p style={{ fontSize: 24, lineHeight: 1.48, color: ui.inkSoft, margin: 0 }}>
                同模型驅動社群 Meta AI 與獨立代理 Muse；透過聊天軟體與 AI 智慧眼鏡即可辦事，代表零門檻代理已進入大眾日常。
              </p>
            </div>
            <div
              style={{
                background: ui.redBg,
                borderRadius: 12,
                padding: '18px 22px',
                borderLeft: `4px solid ${ui.red}`,
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 800, color: ui.red, marginBottom: 4 }}>
                對主管的定位建議
              </div>
              <div style={{ fontSize: 24, lineHeight: 1.42, color: 'var(--osd-text)' }}>
                適合體驗消費級代理（個人差旅、生活雜事）；屬消費生態，<strong>不建議用於任何公司內部研發資料</strong>。
              </div>
            </div>
          </div>
        </Step>
        <Step>
          <div
            style={{
              ...cardBase,
              height: 515,
              borderTop: `5px solid ${ui.teal}`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Badge label="Microsoft・M365 企業雙層代理" tone="teal" />
              <h3 style={{ fontSize: 34, fontWeight: 800, margin: 0 }}>
                Copilot 代理模式 ＋ Copilot Cowork
              </h3>
              <p style={{ fontSize: 24, lineHeight: 1.46, color: ui.inkSoft, margin: 0 }}>
                <strong>代理模式</strong>在 Word / Excel / PPT 內左右並排即時改；
                <strong>Copilot Cowork</strong> 串起 Outlook 與 Teams 多步驟任務並設人工核准檢查點（客戶資料不用於訓練公開模型）。
              </p>
            </div>
            <div
              style={{
                background: ui.copperBg,
                borderRadius: 12,
                padding: '18px 22px',
                borderLeft: `4px solid ${ui.copper}`,
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 800, color: ui.copper, marginBottom: 4 }}>
                務實資安提醒（企業版仍須管兩關）
              </div>
              <div style={{ fontSize: 23, lineHeight: 1.42, color: 'var(--osd-text)' }}>
                (1) 防<strong>內部權限過寬</strong>導致跨專案／跨客戶 NDA 資料串出；(2) 核心製程參數與高度機密良率仍須依公司分級與私有部署規範決定。
              </div>
            </div>
          </div>
        </Step>
      </Steps>
    </div>
  </PageShell>
);

/* ── Page 11: Capability Boundary & 3 Failure Modes ────────────────────────── */
const BoundariesAndFailures: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="主管核心頁・能力邊界與風險"
      title="什麼能放心交辦？半導體文件哪裡最容易翻車？"
      subtitle="先看清楚邊界與失效模式，才能把 AI 放進對的位置，而不是盲目信任或完全不用。"
      marginBottom={22}
    />
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginBottom: 22 }}>
      <Steps>
        <Step>
          <RiskCard
            badge="綠燈・適合前期整理"
            tone="green"
            borderColor={ui.green}
            items="公開論文脈絡綜整、跨時區會議與信件濃縮、非機密表格轉簡報、公開動態追蹤。"
            rule="原則：搭配來源鎖定工具加速前期彙整，大幅壓低重複整理時間。"
          />
        </Step>
        <Step>
          <RiskCard
            badge="黃燈・初篩定位必覆核"
            tone="copper"
            borderColor={ui.copper}
            items="多論文電性數據橫比、長規格書公差與例外條款、專利請求項（claims）差異、實驗異常歸因與公式推導。"
            rule="原則：讓 AI 3 分鐘標出該看哪幾頁，關鍵數值與條款必逐條人工覆核。"
          />
        </Step>
        <Step>
          <RiskCard
            badge="紅燈・資安與 IP 紅線"
            tone="red"
            borderColor={ui.red}
            items="未公開先進製程參數、核心良率原始資料、嚴格客戶／供應商 NDA 與未申請專利。"
            rule="原則：嚴禁進個人消費版；企業雲端版亦須先查內部權限切分與私有部署規定。"
          />
        </Step>
      </Steps>
    </div>
    <div
      style={{
        background: ui.navyDeep,
        color: '#FFFFFF',
        borderRadius: 'var(--osd-radius)',
        padding: '22px 30px',
      }}
    >
      <div style={{ fontSize: 22, fontWeight: 800, color: '#7DD3FC', marginBottom: 10 }}>
        半導體文件三大真實翻車模式（即使使用鎖定來源工具仍會發生）
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, fontSize: 22, lineHeight: 1.42 }}>
        <div>
          <strong>1. 圖表與 log-scale 判讀失真</strong>
          <div style={{ color: '#CBD5E1', marginTop: 4 }}>
            I-V 曲線、TEM 與重疊曲線常看錯圖例或量級。
          </div>
        </div>
        <div>
          <strong>2. 遺漏測試條件與註腳</strong>
          <div style={{ color: '#CBD5E1', marginTop: 4 }}>
            不同溫度、電壓或基準數據硬併同表易錯比。
          </div>
        </div>
        <div>
          <strong>3. 漏讀請求項與例外但書</strong>
          <div style={{ color: '#CBD5E1', marginTop: 4 }}>
            規格公差或請求項漏讀一條但書就會誤判。
          </div>
        </div>
      </div>
    </div>
  </PageShell>
);

/* ── Page 12: R&D Pain-Point Decision Matrix ───────────────────────────────── */
const DecisionMatrix: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="一頁式決策矩陣"
      title="五種研發與管理痛點：選對工具，同時守住前提"
      subtitle="選工具不只看功能強弱，必須同時綁定「資料分級」與「工程覆核前提」。"
      marginBottom={22}
    />
    <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
      <Steps>
        <Step>
          <MatrixRow
            num="01"
            pain="深讀 20+ 篇前瞻論文，怕 AI 憑空捏造數據"
            product="Gemini Notebook"
            guardrail="公開論文立即可用；須點回原文覆核圖表與測試條件註腳"
          />
        </Step>
        <Step>
          <MatrixRow
            num="02"
            pain="多份長規格書整理成對照 Excel 與評審簡報"
            product="統一版 Claude"
            guardrail="含廠商 NDA 須走企業隔離合約版，關鍵公差逐條覆核"
          />
        </Step>
        <Step>
          <MatrixRow
            num="03"
            pain="在 M365 內將彙總數據轉成報告與簡報"
            product="Microsoft Copilot"
            guardrail="先收斂內部資料夾權限防跨專案串漏，最高機密依分級"
          />
        </Step>
        <Step>
          <MatrixRow
            num="04"
            pain="定期追蹤公開論文、專利或跨時區專案待辦"
            product="Tasks / Duet / Dots"
            guardrail="公開情報立即可試；串公司信箱須企業授權，寄信必核准"
          />
        </Step>
        <Step>
          <MatrixRow
            num="05"
            pain="追出口管制／法說會或定期抓公開網頁表"
            product="Grok ＋ Grok Bot"
            guardrail="嚴格限用於公開資訊與公開網站，不輸入任何內部機密"
          />
        </Step>
      </Steps>
    </div>
  </PageShell>
);

/* ── Page 13: Why Execs Care About Dev Agents + 3 Guardrails ───────────────── */
const WhyDevAgents: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="第 4 層能力・非軟體團隊的新槓桿"
      title="不懂程式的主管，為何要關注開發代理與三條防線？"
      subtitle="製程／元件工程師不必再排隊等 IT 半年才能做量測小工具，但主管拍板前必須先立規矩。"
      marginBottom={24}
    />
    <div
      style={{
        background: ui.surfaceAccent,
        border: `1px solid ${ui.ruleStrong}`,
        borderRadius: 'var(--osd-radius)',
        padding: '20px 30px',
        marginBottom: 26,
        fontSize: 26,
        lineHeight: 1.45,
        color: 'var(--osd-text)',
      }}
    >
      <strong style={{ color: 'var(--osd-accent)' }}>核心價值：</strong>
      2026 年的開發代理讓略懂工程邏輯但不寫程式的研發人員，能以自然語言快速做出「量測檔清理、批次轉檔、良率分佈檢視」等探索性內部小工具。
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }}>
      <Steps>
        <Step>
          <GuardrailCard
            num="01"
            title="Golden Dataset 反驗"
            desc="最怕不是當機，而是畫出漂亮圖表但單位換算或 wafer/die 對應邏輯出錯——必以標準答案集反驗。"
          />
        </Step>
        <Step>
          <GuardrailCard
            num="02"
            title="去敏模擬樣本開發"
            desc="嚴禁將真實機台原始數據直接丟給雲端代理；應先用去識別化／模擬樣本產出工具，再移回公司內網或本機跑真實數據。"
          />
        </Step>
        <Step>
          <GuardrailCard
            num="03"
            title="界定探索輔助邊界"
            desc="定位為前期探索與個人／小組加速用；未經正規軟體驗證與交接前，不得以無人維護的黑箱腳本進入正式評審或簽核流程。"
          />
        </Step>
      </Steps>
    </div>
  </PageShell>
);

/* ── Page 14: Four Dev Agents Comparison ───────────────────────────────────── */
const DevAgentsComparison: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="開發圈真實口碑・白話對照"
      title="自建「實驗量測與良率小工具」：四大代理怎麼分工？"
      subtitle="理解這四款新聞常出現的工具定位，便於與 IT 或內部工程師溝通評估導入。"
      marginBottom={24}
    />
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 22 }}>
      <Steps>
        <Step>
          <DevRelayCard
            step="01"
            name="Google agy"
            role="系統總建築師"
            task="動工前先拆解工具架構藍圖、派多位 AI 分工實作並開瀏覽器驗證畫面，支援手機盯進度。"
            impression="全局規劃最省心、性價比高且可切換他廠模型；推進快，須適時停下對齊需求。"
          />
        </Step>
        <Step>
          <DevRelayCard
            step="02"
            name="Claude Code"
            role="核心重裝主力"
            task="處理最複雜的多檔案邏輯（如多種機台格式解析與異常判定規則）時穩定度最高。"
            impression="圈內公認複雜邏輯與精準度最強；偏純文字操作介面、較耗額度。"
          />
        </Step>
        <Step>
          <DevRelayCard
            step="03"
            name="OpenAI Codex"
            role="品質驗證與操作手"
            task="在獨立雲端環境全面健檢抓邏輯漏洞與當機風險，現更擴展支援操作電腦畫面測試。"
            impression="穩定划算，工程師最愛用它當「獨立第二雙眼睛」複查別家產出。"
          />
        </Step>
        <Step>
          <DevRelayCard
            step="04"
            name="Grok Build"
            role="介面互動微調師"
            task="初版樣品產出後，視覺化左右對照微調儀表板圖表排版與互動篩選。"
            impression="由原人氣編輯器 Cursor 併購更名，視覺化調整最直覺、出初版特別快。"
          />
        </Step>
      </Steps>
    </div>
  </PageShell>
);

/* ── Page 15: Three-Phase Practical Roadmap ────────────────────────────────── */
const AdoptionRoadmap: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="務實導入建議"
      title="前瞻研發主管的三階段低風險驗證路徑"
      subtitle="不必一次導入整套系統；從零資安風險的公開文獻開始，逐步擴大到受控團隊試點。"
      marginBottom={26}
    />
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 30 }}>
      <Steps>
        <Step>
          <PhaseCard
            phase="01"
            horizon="本週即可試"
            title="升級公開文獻深讀"
            action="把正在追蹤的 15–30 篇公開前瞻論文放進 Gemini Notebook，親手測試來源鎖定比對與圖表／註腳判讀準度。"
            goal="目標：零資安風險下建立對 L1 邊界的真實手感。"
          />
        </Step>
        <Step>
          <PhaseCard
            phase="02"
            horizon="兩週內驗證"
            title="單一重複痛點受控試點"
            action="公開情報定期追蹤用 Tasks in Gemini / Dots / Grok Bot；涉及內部文件前，先向 IT 確認企業版 Copilot 與資料分級權限。"
            goal="目標：釐清公開與企業環境分工，驗證 L2/L3 省時效益。"
          />
        </Step>
        <Step>
          <PhaseCard
            phase="03"
            horizon="一季內評估"
            title="小組自建探索小工具"
            action="挑一個重複清理量測檔的小痛點，嚴守「模擬樣本開發＋內網運行＋Golden Dataset 反驗」三防線試作工具。"
            goal="目標：以實際省下的工程工時量化 ROI，再決定推廣規模。"
          />
        </Step>
      </Steps>
    </div>
  </PageShell>
);

/* ── Page 16: Closing ──────────────────────────────────────────────────────── */
const Closing: Page = () => (
  <PageShell center footerLabel="2026 旗艦 AI 產品生態與能力邊界指南・前瞻研發主管版">
    <div style={{ maxWidth: 1460 }}>
      <div className="se-rise" style={{ marginBottom: 26 }}>
        <Badge label="KEY TAKEAWAY" tone="navy" />
      </div>
      <h2
        className="se-rise se-d1"
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 82,
          fontWeight: 900,
          lineHeight: 1.2,
          margin: '0 0 32px 0',
          color: 'var(--osd-text)',
        }}
      >
        先劃清邊界，再放大槓桿：
        <br />
        把前期整理交給 AI，把判斷留給人。
      </h2>
      <p
        className="se-rise se-d2"
        style={{
          fontSize: 34,
          lineHeight: 1.5,
          color: ui.inkSoft,
          margin: '0 0 44px 0',
        }}
      >
        從公開文獻的 Gemini Notebook 開始建立手感，在資料分級與工程覆核框架內，讓團隊把時間真正花在前瞻突破上。
      </p>
      <div
        className="se-rise se-d3"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 18,
          background: ui.surface,
          border: `1px solid ${ui.ruleStrong}`,
          borderRadius: 999,
          padding: '15px 30px',
          fontSize: 25,
          fontWeight: 700,
          color: 'var(--osd-accent)',
        }}
      >
        <span>L1 文獻解析</span>
        <span style={{ color: ui.ruleStrong }}>→</span>
        <span>L2 跨檔實作</span>
        <span style={{ color: ui.ruleStrong }}>→</span>
        <span>L3 背景監控</span>
        <span style={{ color: ui.ruleStrong }}>→</span>
        <span>L4 受控自建工具</span>
      </div>
    </div>
  </PageShell>
);
Closing.transition = settleTransition;

export const notes: (string | undefined)[] = [
  '開場破題：這份簡報專為前瞻半導體研發主管整理，不談軟體工程黑話，直接從你用過的 Gemini 審文件與讀論文出發，盤點 2026 年底各家產品的能力邊界、失效點與企業資安前提。',
  '現況錨點：你目前熟悉的是單次問答與文獻綜整，這其實是第一層；2026 年各家大廠已全面跨入代理式執行，關鍵問題不再是 AI 聰不聰明，而是哪些能放心交辦、哪些必須守住紅線。',
  '能力四階梯：用 L1 到 L4 來看各家產品就不會被型號淹沒——L1 是讀與審，L2 是直接出 Excel 與簡報成品，L3 是 24 小時主動盯情報與跨時區信件，L4 則是讓非軟體背景工程師也能做出探索性小工具。',
  '六大陣營總覽：快速掃描截至 2026 年 12 月最新命名與整併，包含 Gemini Notebook、Tasks in Gemini、統一版 Claude、更名為 SpaceXSI 的原 xAI，以及每家最關鍵的企業導入資安備註。',
  '從你最熟的 Google 延伸：釐清三個相近工具的分工。特別推薦重新認識更名後的 Gemini Notebook（原 NotebookLM），鎖定文獻來源可大幅降低幻覺，但記得圖表 log-scale 與註腳仍須點回原文確認。',
  'Anthropic 的核心優勢是長規格書細節掌握度高，且 2026 秋已把聊天與原 Cowork 檔案實作合而為一。請特別強調：涉及廠商 NDA 或內部初測數據時，必須走公司核准的企業隔離合約版。',
  'Claude Duet 已於 12 月在台灣上線，適合處理美日歐跨時區專案信件。這裡務必幫主管分清：強制人工核准是防止誤寄或誤改，不等於資料沒離開內網，串公司信箱前仍須企業合約授權。',
  'OpenAI 兩大亮點：GPT-Live 適合看著公開架構圖直接用講的追問拆解脈絡；Dots 搭配 ChatGPT Work 則把每週專利與對手技術追蹤沉澱成部門共享看板。',
  '原 xAI 已於 10 月正式更名為 SpaceXSI。Grok 追突發法說會與出口管制輿情最快；Grok Bot 只要示範操作一次公開網頁就能定期抓表，兩者都建議嚴格限定在公開外部情報使用。',
  '把 Meta 與 Microsoft 放一起對照最清楚：Meta Muse 代表零門檻消費代理普及度，但不放公司機密；Microsoft Copilot 最貼近大廠 M365 合規流程，但仍要提醒內部權限過寬與最高機密分級兩道實務關卡。',
  '這頁是整場主管最看重的核心：綠燈適合前期整理，黃燈用來 3 分鐘定位頁碼但絕不可跳過人工覆核，紅燈嚴禁進消費版；同時點破半導體文件最常翻車的 log 圖表、測試條件註腳與請求項但書三大失效點。',
  '一頁式痛點決策矩陣：把五種半導體研發主管最常見的痛點，直接對應到首選產品與不可省略的資料分級／覆核前提，方便會後直接查表評估。',
  '談 L4 開發代理時，重點不是要主管寫程式，而是讓製程／元件工程師不必等 IT 半年才能做量測小工具；同時主管拍板前務必先立下 Golden Dataset 反驗、去敏樣本開發、探索輔助邊界三條防線。',
  '以自建實驗量測與良率小工具為例，白話對照新聞常出現的四個開發代理（Google agy、Claude Code、OpenAI Codex、原 Cursor 更名的 Grok Build）在開發圈的分工與口碑。',
  '務實的三階段導入路線：本週先用公開論文試 Gemini Notebook 建立真實手感，兩週內受控驗證單一重複痛點，一季內再以三防線試點小組自建量測小工具並量化 ROI。',
  '結尾收斂：先劃清資安與工程覆核邊界，再放心放大 AI 槓桿——把耗時的前期整理交給 AI，把真正關鍵的工程判斷留給研發團隊。',
];

export const meta: SlideMeta = {
  title: '2026 旗艦 AI 產品生態與能力邊界（前瞻研發主管版）',
  createdAt: '2026-12-25T16:16:19.635Z',
};

export default [
  Cover,
  CurrentAnchor,
  FourTiers,
  OverviewMap,
  GoogleCamp,
  AnthropicPart1,
  AnthropicPart2,
  OpenAICamp,
  SpaceXSICamp,
  ConsumerVsEnterprise,
  BoundariesAndFailures,
  DecisionMatrix,
  WhyDevAgents,
  DevAgentsComparison,
  AdoptionRoadmap,
  Closing,
] satisfies Page[];
