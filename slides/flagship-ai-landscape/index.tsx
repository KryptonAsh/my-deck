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
    bg: '#F7F3EC',
    text: '#1F1D1A',
    accent: '#C85A2B',
  },
  fonts: {
    display:
      '"Microsoft JhengHei", "PingFang TC", "Noto Sans TC", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
    body: '"Microsoft JhengHei", "PingFang TC", "Noto Sans TC", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
  },
  typeScale: {
    hero: 104,
    body: 30,
  },
  radius: 16,
};

const ink = {
  surface: '#FFFDF9',
  surfaceTint: '#EFE9DE',
  surfaceAccent: '#FBECE4',
  soft: '#47423B',
  muted: '#746D63',
  rule: '#E3DBD0',
  ruleStrong: '#D3C9BA',
  sage: '#346356',
  sageBg: '#EBF3F0',
  slate: '#38526B',
  slateBg: '#ECF1F5',
  amber: '#A3621A',
  amberBg: '#F9F0DF',
};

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

const STYLE_ID = 'osd-styles-flagship-ai-landscape';
const css = `
  .fai-rise {
    animation: fai-rise 0.48s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  .fai-d1 { animation-delay: 0.06s; }
  .fai-d2 { animation-delay: 0.14s; }
  .fai-d3 { animation-delay: 0.22s; }
  [data-still] .fai-rise { animation: none !important; }
  @media (prefers-reduced-motion: reduce) {
    .fai-rise { animation: none !important; }
  }
  @keyframes fai-rise {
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

const serifAccent = 'Georgia, "Times New Roman", serif';

const PageShell = ({
  children,
  footerLabel = '2026 旗艦 AI 產品定位指南',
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
        padding: '100px 120px 110px 120px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: center ? 'center' : 'flex-start',
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      {/* Subtle top editorial hairline */}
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
      {/* Unified editorial footer */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          right: 120,
          bottom: 44,
          paddingTop: 18,
          borderTop: `1px solid ${ink.rule}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 22,
          color: ink.muted,
          letterSpacing: '0.02em',
        }}
      >
        <span>{footerLabel}</span>
        <span style={{ fontFamily: serifAccent, fontWeight: 700, color: ink.soft }}>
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
  marginBottom = 36,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  marginBottom?: number;
}) => (
  <div style={{ marginBottom }}>
    <div
      className="fai-rise"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        fontSize: 22,
        fontWeight: 700,
        color: 'var(--osd-accent)',
        letterSpacing: '0.08em',
        marginBottom: 12,
      }}
    >
      <span
        style={{
          width: 28,
          height: 3,
          background: 'var(--osd-accent)',
          display: 'inline-block',
        }}
      />
      <span>{eyebrow}</span>
    </div>
    <h2
      className="fai-rise fai-d1"
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 56,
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
        className="fai-rise fai-d2"
        style={{
          fontSize: 28,
          lineHeight: 1.4,
          color: ink.soft,
          margin: '12px 0 0 0',
        }}
      >
        {subtitle}
      </p>
    ) : null}
  </div>
);

const Badge = ({
  label,
  tone = 'accent',
}: {
  label: string;
  tone?: 'accent' | 'sage' | 'slate' | 'amber';
}) => {
  const map: Record<string, { bg: string; color: string }> = {
    accent: { bg: ink.surfaceAccent, color: 'var(--osd-accent)' },
    sage: { bg: ink.sageBg, color: ink.sage },
    slate: { bg: ink.slateBg, color: ink.slate },
    amber: { bg: ink.amberBg, color: ink.amber },
  };
  const c = map[tone];
  return (
    <span
      style={{
        display: 'inline-block',
        alignSelf: 'flex-start',
        width: 'fit-content',
        padding: '6px 16px',
        borderRadius: 999,
        background: c.bg,
        color: c.color,
        fontSize: 22,
        fontWeight: 700,
        lineHeight: 1.2,
      }}
    >
      {label}
    </span>
  );
};

const cardStyle: CSSProperties = {
  background: ink.surface,
  border: `1px solid ${ink.ruleStrong}`,
  borderRadius: 'var(--osd-radius)',
  padding: 36,
  boxSizing: 'border-box',
  boxShadow: '0 4px 18px rgba(31, 29, 26, 0.04)',
};

const RoleCard = ({
  num,
  role,
  form,
  metaphor,
  tone = 'accent',
}: {
  num: string;
  role: string;
  form: string;
  metaphor: string;
  tone?: 'accent' | 'sage' | 'slate' | 'amber';
}) => (
  <div
    style={{
      ...cardStyle,
      padding: '30px 34px',
      height: 238,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
        <span
          style={{
            fontFamily: serifAccent,
            fontSize: 34,
            fontWeight: 700,
            color: 'var(--osd-accent)',
          }}
        >
          {num}
        </span>
        <span style={{ fontSize: 36, fontWeight: 800, color: 'var(--osd-text)' }}>{role}</span>
      </div>
      <Badge label={form} tone={tone} />
    </div>
    <p
      style={{
        fontSize: 28,
        lineHeight: 1.48,
        color: ink.soft,
        margin: 0,
      }}
    >
      {metaphor}
    </p>
  </div>
);

const CampRow = ({
  company,
  brain,
  mainProducts,
  devTool,
  isLast = false,
}: {
  company: string;
  brain: string;
  mainProducts: string;
  devTool: string;
  isLast?: boolean;
}) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: '295px 235px 1fr 270px',
      alignItems: 'center',
      gap: 24,
      padding: '22px 28px',
      borderBottom: isLast ? 'none' : `1px solid ${ink.rule}`,
      background: ink.surface,
    }}
  >
    <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--osd-text)', whiteSpace: 'nowrap' }}>
      {company}
    </div>
    <div style={{ fontSize: 25, fontWeight: 700, color: 'var(--osd-accent)', whiteSpace: 'nowrap' }}>
      {brain}
    </div>
    <div style={{ fontSize: 26, color: ink.soft, lineHeight: 1.35 }}>{mainProducts}</div>
    <div style={{ fontSize: 24, color: ink.slate, fontWeight: 600, whiteSpace: 'nowrap' }}>
      {devTool}
    </div>
  </div>
);

const ProductCard = ({
  roleTag,
  tone = 'accent',
  name,
  positioning,
  highlight,
  example,
}: {
  roleTag: string;
  tone?: 'accent' | 'sage' | 'amber';
  name: string;
  positioning: string;
  highlight: string;
  example: string;
}) => (
  <div
    style={{
      ...cardStyle,
      padding: '32px 36px',
      height: 520,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: 20,
    }}
  >
    <div>
      <div style={{ marginBottom: 14 }}>
        <Badge label={roleTag} tone={tone} />
      </div>
      <h3
        style={{
          fontSize: 38,
          fontWeight: 800,
          margin: '0 0 10px 0',
          color: 'var(--osd-text)',
          lineHeight: 1.2,
        }}
      >
        {name}
      </h3>
      <p style={{ fontSize: 27, lineHeight: 1.44, color: ink.soft, margin: '0 0 16px 0' }}>
        {positioning}
      </p>
      <div
        style={{
          fontSize: 25,
          lineHeight: 1.44,
          color: 'var(--osd-text)',
          fontWeight: 600,
          paddingLeft: 18,
          borderLeft: `4px solid var(--osd-accent)`,
        }}
      >
        {highlight}
      </div>
    </div>
    <div
      style={{
        background: ink.surfaceTint,
        borderRadius: 12,
        padding: '18px 22px',
      }}
    >
      <div
        style={{
          fontSize: 22,
          fontWeight: 800,
          color: ink.sage,
          marginBottom: 6,
          letterSpacing: '0.04em',
        }}
      >
        日常辦公實例
      </div>
      <div style={{ fontSize: 25, lineHeight: 1.44, color: 'var(--osd-text)' }}>{example}</div>
    </div>
  </div>
);

const FootNoteStrip = ({ label, text }: { label: string; text: string }) => (
  <div
    style={{
      marginTop: 22,
      padding: '16px 26px',
      borderRadius: 12,
      background: ink.slateBg,
      display: 'flex',
      alignItems: 'center',
      gap: 18,
      fontSize: 25,
      color: ink.slate,
    }}
  >
    <span style={{ fontWeight: 800, whiteSpace: 'nowrap' }}>{label}</span>
    <span style={{ color: ink.soft }}>{text}</span>
  </div>
);

const TroubleRow = ({
  num,
  trouble,
  product,
  reason,
}: {
  num: string;
  trouble: string;
  product: string;
  reason: string;
}) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: '56px 535px 305px 1fr',
      alignItems: 'center',
      gap: 22,
      background: ink.surface,
      border: `1px solid ${ink.ruleStrong}`,
      borderRadius: 14,
      padding: '22px 28px',
    }}
  >
    <span
      style={{
        fontFamily: serifAccent,
        fontSize: 30,
        fontWeight: 700,
        color: 'var(--osd-accent)',
      }}
    >
      {num}
    </span>
    <span style={{ fontSize: 26, fontWeight: 700, color: 'var(--osd-text)' }}>{trouble}</span>
    <span>
      <Badge label={product} tone="accent" />
    </span>
    <span style={{ fontSize: 25, color: ink.soft, lineHeight: 1.38 }}>{reason}</span>
  </div>
);

const RelayCard = ({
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
      ...cardStyle,
      padding: '28px 26px',
      height: 510,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
    }}
  >
    <div>
      <div
        style={{
          fontFamily: serifAccent,
          fontSize: 24,
          fontWeight: 700,
          color: 'var(--osd-accent)',
          marginBottom: 8,
        }}
      >
        STEP {step}
      </div>
      <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--osd-text)', lineHeight: 1.2 }}>
        {name}
      </div>
      <div style={{ marginTop: 12, marginBottom: 20 }}>
        <Badge label={role} tone="slate" />
      </div>
      <p style={{ fontSize: 25, lineHeight: 1.48, color: ink.soft, margin: 0 }}>{task}</p>
    </div>
    <div
      style={{
        borderTop: `1px solid ${ink.rule}`,
        paddingTop: 16,
      }}
    >
      <div style={{ fontSize: 22, fontWeight: 800, color: ink.amber, marginBottom: 6 }}>
        開發圈口碑
      </div>
      <div style={{ fontSize: 24, lineHeight: 1.42, color: 'var(--osd-text)' }}>{impression}</div>
    </div>
  </div>
);

const StartStep = ({
  num,
  title,
  desc,
  picks,
}: {
  num: string;
  title: string;
  desc: string;
  picks: string;
}) => (
  <div
    style={{
      ...cardStyle,
      height: 490,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
    }}
  >
    <div>
      <div
        style={{
          fontFamily: serifAccent,
          fontSize: 64,
          fontWeight: 700,
          color: 'var(--osd-accent)',
          lineHeight: 1,
          marginBottom: 20,
        }}
      >
        {num}
      </div>
      <h3 style={{ fontSize: 36, fontWeight: 800, margin: '0 0 16px 0', lineHeight: 1.25 }}>
        {title}
      </h3>
      <p style={{ fontSize: 28, lineHeight: 1.5, color: ink.soft, margin: 0 }}>{desc}</p>
    </div>
    <div
      style={{
        background: ink.surfaceAccent,
        borderRadius: 12,
        padding: '18px 22px',
        fontSize: 26,
        fontWeight: 700,
        color: 'var(--osd-accent)',
        lineHeight: 1.4,
      }}
    >
      {picks}
    </div>
  </div>
);

/* ── Page 1: Cover ─────────────────────────────────────────────────────────── */
const Cover: Page = () => (
  <PageShell center footerLabel="給一般上班族的白話導覽・2026 年版">
    <div style={{ display: 'flex', alignItems: 'stretch', gap: 48 }}>
      <div
        className="fai-rise"
        style={{
          width: 10,
          borderRadius: 99,
          background: 'var(--osd-accent)',
          flexShrink: 0,
        }}
      />
      <div>
        <div
          className="fai-rise"
          style={{
            fontSize: 26,
            fontWeight: 700,
            color: 'var(--osd-accent)',
            letterSpacing: '0.14em',
            marginBottom: 28,
          }}
        >
          2026 旗艦 AI 生態專題手冊
        </div>
        <h1
          className="fai-rise fai-d1"
          style={{
            fontFamily: 'var(--osd-font-display)',
            fontSize: 'var(--osd-size-hero)',
            fontWeight: 900,
            lineHeight: 1.14,
            margin: '0 0 36px 0',
            color: 'var(--osd-text)',
          }}
        >
          旗艦 AI 產品定位圖鑑
        </h1>
        <p
          className="fai-rise fai-d2"
          style={{
            fontSize: 40,
            lineHeight: 1.45,
            color: ink.soft,
            margin: '0 0 52px 0',
            maxWidth: 1320,
          }}
        >
          從「聊天問答」到「各司其職的數位同事」——
          <br />
          不講工程師黑話，用日常辦公場景一次看懂六大陣營。
        </p>
        <div
          className="fai-rise fai-d3"
          style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}
        >
          <Badge label="Google" tone="accent" />
          <Badge label="Anthropic" tone="accent" />
          <Badge label="OpenAI" tone="accent" />
          <Badge label="SpaceXSI" tone="accent" />
          <Badge label="Meta" tone="sage" />
          <Badge label="Microsoft" tone="slate" />
        </div>
      </div>
    </div>
  </PageShell>
);
Cover.transition = settleTransition;

/* ── Page 2: Why So Many Products? ─────────────────────────────────────────── */
const WhySplit: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="核心觀念"
      title="為什麼現在 AI 突然分出這麼多產品？"
      subtitle="因為 AI 從「只會回文字」進化成「會自己動手做事」，同一個聊天框裝不下了。"
    />
    <div
      style={{
        background: ink.surfaceAccent,
        border: `1px solid ${ink.ruleStrong}`,
        borderRadius: 'var(--osd-radius)',
        padding: '24px 34px',
        marginBottom: 32,
        display: 'flex',
        alignItems: 'center',
        gap: 24,
      }}
    >
      <Badge label="白話翻譯" tone="accent" />
      <div style={{ fontSize: 30, lineHeight: 1.4, color: 'var(--osd-text)' }}>
        常聽到的 <strong>「AI 代理（數位幫手）」</strong>
        ，意思就是：不只陪你聊天，還能自己操作電腦或網頁、把整件事跑完。
      </div>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36 }}>
      <Steps>
        <div
          style={{
            ...cardStyle,
            padding: '40px 42px',
            height: 340,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 22,
          }}
        >
          <Badge label="過去・單一聊天視窗" tone="slate" />
          <h3 style={{ fontSize: 38, fontWeight: 800, margin: 0 }}>你問一句，它答一段</h3>
          <p style={{ fontSize: 30, lineHeight: 1.55, color: ink.soft, margin: 0 }}>
            回答雖然專業，但你還是得自己複製貼上到 Word、開 Excel 重算數字、再去信箱一封封寄出。
          </p>
        </div>
        <Step>
          <div
            style={{
              ...cardStyle,
              padding: '40px 42px',
              height: 340,
              borderColor: 'var(--osd-accent)',
              borderWidth: 2,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 22,
            }}
          >
            <Badge label="2026・按職場角色分工" tone="accent" />
            <h3 style={{ fontSize: 38, fontWeight: 800, margin: 0 }}>
              就像公司不會只有一位總機
            </h3>
            <p style={{ fontSize: 30, lineHeight: 1.55, color: ink.soft, margin: 0 }}>
              每家大廠把同一個旗艦大腦，拆成「問答顧問、文件實作員、全天候特助、專業工程師」四種工具。
            </p>
          </div>
        </Step>
      </Steps>
    </div>
  </PageShell>
);

/* ── Page 3: Four Workplace Roles ──────────────────────────────────────────── */
const FourRoles: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="分工地圖"
      title="用辦公室角色，秒懂四種 AI 產品"
      subtitle="記住這四種角色，以後看到任何新 AI 產品名，立刻就知道它能幫你做什麼。"
      marginBottom={28}
    />
    <Steps>
      <Step>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, marginBottom: 26 }}>
          <RoleCard
            num="01"
            role="問答顧問"
            form="一般聊天 App"
            tone="accent"
            metaphor="像坐在隔壁的同事：隨時陪你聊、查資料、給靈感、寫出信件草稿。"
          />
          <RoleCard
            num="02"
            role="文件實作員"
            form="檔案長任務模式"
            tone="sage"
            metaphor="像專案助理：交給它資料夾與目標，直接幫你產出整理好的 Excel、Word、簡報。"
          />
        </div>
      </Step>
      <Step>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
          <RoleCard
            num="03"
            role="全天候私人特助"
            form="24 小時雲端秘書"
            tone="amber"
            metaphor="像貼身秘書：關了電腦也在雲端幫你收信、盯死線、早上主動遞上重點晨報。"
          />
          <RoleCard
            num="04"
            role="專業軟體工程師"
            form="開發者專用工具"
            tone="slate"
            metaphor="像公司資訊部團隊：專門用來寫程式、建網站、修系統，一般上班族知道就好。"
          />
        </div>
      </Step>
    </Steps>
    <FootNoteStrip
      label="安心提示"
      text="不需要四種全都學！真正幫一般上班族省下大量時間的是 01～03，04 只要看懂新聞不迷路即可。"
    />
  </PageShell>
);

/* ── Page 4: Six Camps Overview ────────────────────────────────────────────── */
const OverviewMap: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="六大陣營總覽"
      title="誰家有哪些主力幫手？一張表看懂"
      subtitle="各家大廠都先練好旗艦大腦，再裝進不同產品裡服務不同情境。"
      marginBottom={28}
    />
    <div
      style={{
        borderRadius: 'var(--osd-radius)',
        border: `1px solid ${ink.ruleStrong}`,
        overflow: 'hidden',
        boxShadow: '0 4px 18px rgba(31, 29, 26, 0.04)',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '295px 235px 1fr 270px',
          gap: 24,
          padding: '18px 28px',
          background: ink.surfaceTint,
          fontSize: 24,
          fontWeight: 800,
          color: ink.soft,
        }}
      >
        <span>公司陣營</span>
        <span>旗艦大腦</span>
        <span>一般人／上班族主力產品</span>
        <span>給工程師用的工具</span>
      </div>
      <CampRow
        company="Google"
        brain="Gemini 4 系列"
        mainProducts="Gemini App（問答）＋ Tasks in Gemini（原 Spark）"
        devTool="Antigravity（agy）"
      />
      <CampRow
        company="Anthropic"
        brain="Claude Opus 5.6"
        mainProducts="統一版 Claude（整併聊天與 Cowork）、Duet（晨報）"
        devTool="Claude Code"
      />
      <CampRow
        company="OpenAI"
        brain="GPT-6 系列"
        mainProducts="ChatGPT（語音萬用）、Work & Dots（團隊週報）"
        devTool="Codex"
      />
      <CampRow
        company="SpaceXSI（原 xAI）"
        brain="Grok 4.7"
        mainProducts="Grok（即時新聞）、Grok Bot（示範即會機器人）"
        devTool="Grok Build"
      />
      <CampRow
        company="Meta"
        brain="Muse Spark"
        mainProducts="Muse（零門檻聊天軟體／智慧眼鏡個人幫手）"
        devTool="主打大眾與小老闆"
      />
      <CampRow
        company="Microsoft"
        brain="整合頂尖大腦"
        mainProducts="Microsoft Copilot（Office 代理模式＋Copilot Cowork）"
        devTool="主打 Office 辦公生態"
        isLast
      />
    </div>
  </PageShell>
);

/* ── Page 5: Google ────────────────────────────────────────────────────────── */
const GoogleCamp: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="陣營 01・GOOGLE"
      title="Google：搜尋、聊天與雲端秘書整合成單一入口"
      subtitle="旗艦大腦換代為 Gemini 4 Carbon / Neon（搭配 3.5 Flash），與 Gmail、日曆無縫接軌。"
      marginBottom={30}
    />
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36 }}>
      <ProductCard
        roleTag="問答顧問・一般人日常"
        tone="accent"
        name="Gemini App"
        positioning="最容易上手的全方位聊天、查資料與看圖看影片助理。"
        highlight="長文件摘要、多國語言翻譯與表格整理特別順手。"
        example="上傳一份 30 頁廠商英文型錄 PDF，請它用繁體中文列出三家價格與保固比較表，兩分鐘看完。"
      />
      <ProductCard
        roleTag="全天候特助・已整併進 Gemini App"
        tone="amber"
        name="Tasks in Gemini（原 Spark）"
        positioning="2026/10 改名整併！切到「任務」就能用，開放免費試用。"
        highlight="電腦關機也在雲端盯 Gmail 與日曆，幫你抓死線、寫回信草稿。"
        example="每天自動挑出快到期的繳費帳單、整理這週會議紀錄，先寫好追蹤信放在草稿匣，上班直接按寄出。"
      />
    </div>
    <FootNoteStrip
      label="給工程師的工具"
      text="Google Antigravity（簡稱 agy）— 幫開發團隊畫系統藍圖、指揮多位 AI 施工並支援手機遠端盯進度。"
    />
  </PageShell>
);

/* ── Page 6: Anthropic Part 1 ──────────────────────────────────────────────── */
const AnthropicPart1: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="陣營 02・ANTHROPIC（上）"
      title="Anthropic：把「聊天」與「改檔案」合而為一"
      subtitle="最新旗艦大腦 Claude Opus 5.6；2026 秋起已將聊天與原 Cowork 檔案實作整併為統一介面。"
      marginBottom={30}
    />
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36 }}>
      <ProductCard
        roleTag="統一版 Claude・日常寫作顧問"
        tone="accent"
        name="最像真人的文字寫手"
        positioning="同一個視窗直接開聊，文筆自然流暢、語氣拿捏精準。"
        highlight="商業書信、長報告潤飾與合約解析幾乎沒有生硬機器味。"
        example="貼上想拒絕客戶殺價的草稿，請它改寫成「委婉但堅定、保留後續合作空間」的正式商務回信。"
      />
      <ProductCard
        roleTag="統一版 Claude・自動切換原 Cowork"
        tone="sage"
        name="免切分頁的檔案實作員"
        positioning="系統自動判斷何時整理電腦資料夾，免手動切換模式。"
        highlight="告別複製貼上！批次改檔名、算總表，同視窗產出 Office 檔。"
        example="月底把 40 張發票照片與筆記放進資料夾，交代它核對金額、做成帶公式的 Excel 報銷表與主管摘要 Word。"
      />
    </div>
    <FootNoteStrip
      label="最新整併亮點"
      text="原本分開的 Claude Chat 與 Claude Cowork 已合而為一，在同一個畫面就能直接產出文件與簡報。"
    />
  </PageShell>
);

/* ── Page 7: Anthropic Part 2 (Claude Duet) ────────────────────────────────── */
const AnthropicPart2: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="陣營 02・ANTHROPIC（下）"
      title="Claude Duet：每天早上主動報到的貼身特助"
      subtitle="2026 年 12 月已在台灣等全球上線：主動抓出今天最急的事，重大動作一定先問過你。"
      marginBottom={30}
    />
    <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 36 }}>
      <div
        style={{
          ...cardStyle,
          height: 510,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <Badge label="主動式私人特助・幕僚長 App" tone="amber" />
          <h3 style={{ fontSize: 40, fontWeight: 800, margin: '18px 0 18px 0' }}>
            跨手機與電腦的背景幫手
          </h3>
          <p style={{ fontSize: 29, lineHeight: 1.5, color: ink.soft, margin: '0 0 24px 0' }}>
            串接你的信箱、行事曆與公司通訊軟體，在你休息或通勤時默默把跨部門雜訊濃縮成精簡重點。
          </p>
        </div>
        <div
          style={{
            background: ink.sageBg,
            borderRadius: 12,
            padding: '22px 26px',
            borderLeft: `5px solid ${ink.sage}`,
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 800, color: ink.sage, marginBottom: 8 }}>
            最讓人安心的安全把關
          </div>
          <div style={{ fontSize: 27, lineHeight: 1.45, color: 'var(--osd-text)' }}>
            凡是要「真的寄出信件、付款、刪除檔案」，一定先暫停並請你點頭確認，絕不自作主張。
          </div>
        </div>
      </div>
      <div
        style={{
          background: ink.surfaceTint,
          border: `1px solid ${ink.ruleStrong}`,
          borderRadius: 'var(--osd-radius)',
          padding: 34,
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
              marginBottom: 20,
              paddingBottom: 14,
              borderBottom: `1px solid ${ink.ruleStrong}`,
            }}
          >
            <span style={{ fontSize: 26, fontWeight: 800, color: 'var(--osd-text)' }}>
              早上 08:15 通勤晨報
            </span>
            <Badge label="實際畫面舉例" tone="sage" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ background: ink.surface, padding: '16px 20px', borderRadius: 12 }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--osd-accent)' }}>
                昨晚 30 封信件 → 3 條急件
              </div>
              <div style={{ fontSize: 25, color: ink.soft, marginTop: 4 }}>
                歐洲廠商確認交期提前兩天，需要今天中午前回覆。
              </div>
            </div>
            <div style={{ background: ink.surface, padding: '16px 20px', borderRadius: 12 }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: ink.sage }}>
                10:00 業務部會議已備妥附件
              </div>
              <div style={{ fontSize: 25, color: ink.soft, marginTop: 4 }}>
                對方上週提過的報價單已自動找出來放在這裡。
              </div>
            </div>
          </div>
        </div>
        <div
          style={{
            background: ink.surfaceAccent,
            padding: '14px 20px',
            borderRadius: 10,
            fontSize: 24,
            fontWeight: 700,
            color: 'var(--osd-accent)',
          }}
        >
          待你確認：是否立即寄出「確認交期回信草稿」？
        </div>
      </div>
    </div>
    <FootNoteStrip
      label="給工程師的工具"
      text="Claude Code — 工程師圈公認最擅長大改複雜程式的金牌主力。"
    />
  </PageShell>
);

/* ── Page 8: OpenAI ────────────────────────────────────────────────────────── */
const OpenAICamp: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="陣營 03・OPENAI"
      title="OpenAI：全民最熟的語音入口與部門週報空間"
      subtitle="旗艦大腦 GPT-6 系列，從個人最常聊的 ChatGPT，一路延伸到整個團隊共用的自動化看板。"
      marginBottom={30}
    />
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36 }}>
      <ProductCard
        roleTag="問答顧問・內建 GPT-Live 語音"
        tone="accent"
        name="ChatGPT"
        positioning="普及率最高的萬用入口，像打電話一樣隨時開口插話。"
        highlight="開手機鏡頭或分享螢幕，就能讓它直接看懂紙本文件與報表。"
        example="拿到密密麻麻的英文機器說明書，開語音加鏡頭對著拍問：「哪個數字不對勁？我該先檢查哪一項？」"
      />
      <ProductCard
        roleTag="團隊工作台＋排程幫手"
        tone="amber"
        name="ChatGPT Work 與 Dots"
        positioning="Dots 雲端定時跑任務，Work 是部門共享成果的看板。"
        highlight="複雜文件產出已融入主對話，成果變成團隊定時更新的知識頁。"
        example="設定讓 Dots 每週五下午兩點自動蒐集競品動態，整理成固定格式週報，直接更新到部門共用的 Work 看板。"
      />
    </div>
    <FootNoteStrip
      label="給工程師的工具"
      text="Codex — 穩定又划算的程式幫手，不只當「第二雙眼睛」抓錯，現在也能直接操作電腦畫面。"
    />
  </PageShell>
);

/* ── Page 9: SpaceXSI (formerly xAI) ───────────────────────────────────────── */
const XAICamp: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="陣營 04・SPACEXSI（原 XAI）"
      title="SpaceXSI：最新消息最靈通，網頁雜事「教一次就會」"
      subtitle="原 xAI 於 2026 年 10 月正式更名為 SpaceXSI；旗艦大腦 Grok 4.7 連通 X 即時討論。"
      marginBottom={30}
    />
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36 }}>
      <ProductCard
        roleTag="問答顧問・即時時事"
        tone="accent"
        name="Grok"
        positioning="專攻「此刻剛發生的最新消息」與網路真實討論風向。"
        highlight="反應最快、說話直接，不用自己一則一則翻新聞和社群貼文。"
        example="早上剛傳出合作大廠宣布併購或新法規臨時上路，幾分鐘內就幫你整理各方最新公告與市場第一手反應。"
      />
      <ProductCard
        roleTag="全天候特助・網頁流程"
        tone="sage"
        name="Grok Bot"
        positioning="專治每天或每月要在網頁上重複點一樣步驟的行政雜事。"
        highlight="不用寫程式！像帶新人一樣「親自操作一次給它看」，以後定時自動跑。"
        example="示範一次登入三個供應商網站下載對帳單 PDF 並寄給會計，以後每月 1 號早上九點它就自動辦妥。"
      />
    </div>
    <FootNoteStrip
      label="給工程師的工具"
      text="Grok Build — 由知名程式編輯器 Cursor 併購更名而來，讓工程師一邊看畫面一邊微調細節。"
    />
  </PageShell>
);

/* ── Page 10: Meta Muse ────────────────────────────────────────────────────── */
const MetaCamp: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="陣營 05・META（近期爆紅）"
      title="Meta Muse：專為不懂技術的一般人打造"
      subtitle="旗艦大腦 Muse Spark 同時驅動社群常見的 Meta AI，以及獨立幫你辦事的個人幫手 Muse。"
      marginBottom={30}
    />
    <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 36 }}>
      <div
        style={{
          ...cardStyle,
          height: 510,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Badge label="零門檻全民個人幫手" tone="sage" />
          <Badge label="提供免費額度試用" tone="amber" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div style={{ borderLeft: `4px solid var(--osd-accent)`, paddingLeft: 20 }}>
            <div style={{ fontSize: 30, fontWeight: 800 }}>不用學新軟體，傳訊息就能交辦</div>
            <div style={{ fontSize: 26, color: ink.soft, marginTop: 4 }}>
              直接在 WhatsApp、Messenger 傳訊，或戴智慧眼鏡開口就用。
            </div>
          </div>
          <div style={{ borderLeft: `4px solid ${ink.sage}`, paddingLeft: 20 }}>
            <div style={{ fontSize: 30, fontWeight: 800 }}>雲端獨立安全小電腦，不碰你的檔案</div>
            <div style={{ fontSize: 26, color: ink.soft, marginTop: 4 }}>
              專屬安全瀏覽器在雲端代你上網比價、查行程，不會動到你自己電腦資料。
            </div>
          </div>
          <div style={{ borderLeft: `4px solid ${ink.amber}`, paddingLeft: 20 }}>
            <div style={{ fontSize: 30, fontWeight: 800 }}>花錢或發訊息前，一定先問你</div>
            <div style={{ fontSize: 26, color: ink.soft, marginTop: 4 }}>
              凡是刷卡付款或對外回覆，必先傳訊請你確認才按下送出。
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          background: ink.surfaceTint,
          border: `1px solid ${ink.ruleStrong}`,
          borderRadius: 'var(--osd-radius)',
          padding: '28px 34px 32px 34px',
          height: 510,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ marginBottom: 14 }}>
            <Badge label="小老闆／行政日常實例" tone="sage" />
          </div>
          <div
            style={{
              background: ink.surface,
              borderRadius: 14,
              padding: '16px 22px',
              marginBottom: 14,
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 800, color: ink.muted, marginBottom: 4 }}>
              你在聊天室傳了一句話：
            </div>
            <div style={{ fontSize: 26, lineHeight: 1.44, color: 'var(--osd-text)' }}>
              「幫我比價五家文具批發網的 A4 影印紙 20 箱含運價，挑最划算的兩家列表，順便查下週三下午高鐵去高雄的車次。」
            </div>
          </div>
          <div
            style={{
              background: ink.sageBg,
              borderRadius: 14,
              padding: '16px 22px',
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 800, color: ink.sage, marginBottom: 4 }}>
              十幾分鐘後 Muse 回報：
            </div>
            <div style={{ fontSize: 25, lineHeight: 1.42, color: 'var(--osd-text)' }}>
              已整理好含運比價表與 3 班推薦車次，請確認要下訂哪一家與哪一班高鐵？
            </div>
          </div>
        </div>
        <div style={{ fontSize: 24, color: ink.soft, fontWeight: 600, lineHeight: 1.35 }}>
          外界口碑：像傳訊息請可靠朋友幫忙一樣自然，破圈速度最快。
        </div>
      </div>
    </div>
  </PageShell>
);

/* ── Page 11: Microsoft Copilot ────────────────────────────────────────────── */
const MicrosoftCamp: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="同場加映・MICROSOFT"
      title="Microsoft Copilot：Office 代理模式＋Copilot Cowork"
      subtitle="九成工作都在 Word、Excel、PowerPoint 裡？微軟升級成軟體內並排改與跨應用接力雙幫手。"
      marginBottom={30}
    />
    <div style={{ display: 'grid', gridTemplateColumns: '0.95fr 1.05fr', gap: 36 }}>
      <div
        style={{
          ...cardStyle,
          padding: '32px 34px',
          height: 510,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 18,
        }}
      >
        <div>
          <Badge label="Office 代理模式＋Copilot Cowork" tone="slate" />
          <h3 style={{ fontSize: 36, fontWeight: 800, margin: '16px 0 14px 0', lineHeight: 1.25 }}>
            左右並排改，還能跨應用接力
          </h3>
          <p style={{ fontSize: 26, lineHeight: 1.48, color: ink.soft, margin: 0 }}>
            <strong>代理模式</strong>讓左邊下指令、右邊直接改 Word / Excel / PPT；
            <strong>Copilot Cowork</strong> 則串起 Outlook 信箱與 Teams 會議，關鍵步驟必先請你核准。
          </p>
        </div>
        <div
          style={{
            background: ink.slateBg,
            borderRadius: 12,
            padding: '18px 22px',
            borderLeft: `5px solid ${ink.slate}`,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 800, color: ink.slate, marginBottom: 6 }}>
            公司最放心的權限與共編
          </div>
          <div style={{ fontSize: 25, lineHeight: 1.42, color: 'var(--osd-text)' }}>
            支援同事即時共同編輯，嚴格遵守企業權限，機密報表不會被當成公開教材學走或外洩。
          </div>
        </div>
      </div>
      <div
        style={{
          background: ink.surfaceTint,
          border: `1px solid ${ink.ruleStrong}`,
          borderRadius: 'var(--osd-radius)',
          padding: 34,
          height: 510,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ marginBottom: 18 }}>
            <Badge label="Office 一站搞定實例" tone="sage" />
          </div>
          <div
            style={{
              background: ink.surface,
              borderRadius: 12,
              padding: '18px 22px',
              marginBottom: 20,
              fontSize: 26,
              lineHeight: 1.45,
            }}
          >
            <strong>一句話交辦（丟入整年銷售 Excel）：</strong>
            「算出各地區季成長率並做圖表，寫成兩頁主管摘要，再轉成 6 頁週會簡報。」
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
            <div style={{ background: ink.sageBg, borderRadius: 12, padding: '18px 16px' }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: ink.sage }}>1. Excel</div>
              <div style={{ fontSize: 23, color: 'var(--osd-text)', marginTop: 6 }}>
                季成長率＋趨勢圖表
              </div>
            </div>
            <div style={{ background: ink.slateBg, borderRadius: 12, padding: '18px 16px' }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: ink.slate }}>2. Word</div>
              <div style={{ fontSize: 23, color: 'var(--osd-text)', marginTop: 6 }}>
                兩頁主管重點摘要
              </div>
            </div>
            <div style={{ background: ink.surfaceAccent, borderRadius: 12, padding: '18px 16px' }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--osd-accent)' }}>
                3. PowerPoint
              </div>
              <div style={{ fontSize: 23, color: 'var(--osd-text)', marginTop: 6 }}>
                6 頁週會簡報初稿
              </div>
            </div>
          </div>
        </div>
        <div style={{ fontSize: 25, color: ink.soft, fontWeight: 600 }}>
          在右側微調字體就能直接上台報告，完全不用學新軟體。
        </div>
      </div>
    </div>
  </PageShell>
);

/* ── Page 12: Office Troubles Comparison ───────────────────────────────────── */
const OfficeComparison: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="橫向對照・上班族篇"
      title="五種常見辦公煩惱，直接對號入座"
      subtitle="別從名字選產品，從你每天最頭痛的那件事反過來選。"
      marginBottom={24}
    />
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Steps>
        <Step>
          <TroubleRow
            num="01"
            trouble="電腦資料夾塞滿雜亂檔案，想整理成報表"
            product="統一版 Claude"
            reason="自動切換檔案實作（原 Cowork），整理並產出 Office 檔"
          />
        </Step>
        <Step>
          <TroubleRow
            num="02"
            trouble="工作全在 Word / Excel / PPT，不想切視窗"
            product="Microsoft Copilot"
            reason="代理模式並排改，搭配 Copilot Cowork 串起信箱與會議"
          />
        </Step>
        <Step>
          <TroubleRow
            num="03"
            trouble="信箱與日曆太亂，需要主動抓重點盯死線"
            product="Tasks / Claude Duet"
            reason="用 Google 切 Tasks in Gemini；重晨報與把關選 Duet"
          />
        </Step>
        <Step>
          <TroubleRow
            num="04"
            trouble="每個月都要在同幾個網頁重複點報表步驟"
            product="Grok Bot"
            reason="像教新人一樣操作一次給它看，以後定時自動跑"
          />
        </Step>
        <Step>
          <TroubleRow
            num="05"
            trouble="不想學新軟體，想用講的叫它比價訂行程"
            product="Meta Muse"
            reason="就在日常聊天軟體與智慧眼鏡裡，零技術門檻最親民"
          />
        </Step>
      </Steps>
    </div>
  </PageShell>
);

/* ── Page 13: Developer Community Impressions ──────────────────────────────── */
const DevImpressions: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="橫向對照・工程師圈口碑"
      title="假設公司要蓋「員工請假網站」，四大程式 AI 怎麼接力？"
      subtitle="一般人不用學這些工具，但用專案分工來看，一秒就能聽懂科技新聞在聊什麼。"
      marginBottom={26}
    />
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
      <Steps>
        <Step>
          <RelayCard
            step="01"
            name="Google agy"
            role="總建築師兼指揮官"
            task="動工前先畫出請假網站的藍圖與分工，派多位 AI 施工、驗收畫面並支援手機盯進度。"
            impression="規劃全局最省心、性價比高，還能切換別家大腦；但要適時停下核對細節。"
          />
        </Step>
        <Step>
          <RelayCard
            step="02"
            name="Claude Code"
            role="最資深主力大匠"
            task="負責最複雜的核心規則（特休、病假、多層簽核），一口氣連改幾十個檔案最穩。"
            impression="圈內公認實力最強、最聽得懂複雜要求；純打字畫面對新手較有距離感。"
          />
        </Step>
        <Step>
          <RelayCard
            step="03"
            name="OpenAI Codex"
            role="品質檢查員兼操作手"
            task="在雲端獨立練習室替系統全面健檢抓破口，現在還能直接操作電腦畫面協助測試。"
            impression="穩定划算，工程師愛用它當「第二雙眼睛」複查別家寫好的成果。"
          />
        </Step>
        <Step>
          <RelayCard
            step="04"
            name="Grok Build"
            role="精細視覺微調師"
            task="網站初版樣品出來後，一邊看畫面、一邊用滑鼠直覺調整按鈕位置與細節。"
            impression="由知名編輯器 Cursor 併購更名而來，左右對照修改順手、做初版特別快。"
          />
        </Step>
      </Steps>
    </div>
  </PageShell>
);

/* ── Page 14: Three-Step Action Guide ──────────────────────────────────────── */
const ActionGuide: Page = () => (
  <PageShell>
    <PageHeader
      eyebrow="行動指南"
      title="給上班族的三步驟起步法"
      subtitle="完全不需要每套都訂閱，按照你目前最想省時間的地方，先挑一個試用就好。"
      marginBottom={30}
    />
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
      <Steps>
        <Step>
          <StartStep
            num="01"
            title="先幫 Office 報表省力"
            desc="每天被 Word、Excel、簡報追著跑，從你最熟悉的檔案整理開始，最有感也最快回本。"
            picks="首選：Microsoft Copilot 或 統一版 Claude（原 Cowork）"
          />
        </Step>
        <Step>
          <StartStep
            num="02"
            title="把重複雜事交給雲端"
            desc="挑一件每週都在做的瑣事（整信箱、載對帳單、比價訂車票），體驗 AI 自己幫你跑完。"
            picks="首選：Tasks in Gemini / Claude Duet / Meta Muse / Grok Bot"
          />
        </Step>
        <Step>
          <StartStep
            num="03"
            title="日常聊天各取所長"
            desc="保留你習慣的問答方式，但依題目換對人問：寫信找文筆好的、追時事找最快的。"
            picks="寫信用 Claude・語音問用 ChatGPT・追新聞用 Grok"
          />
        </Step>
      </Steps>
    </div>
  </PageShell>
);

/* ── Page 15: Closing ──────────────────────────────────────────────────────── */
const Closing: Page = () => (
  <PageShell center footerLabel="2026 旗艦 AI 產品定位指南・給上班族的白話手冊">
    <div style={{ maxWidth: 1420 }}>
      <div
        className="fai-rise"
        style={{
          fontSize: 26,
          fontWeight: 700,
          color: 'var(--osd-accent)',
          letterSpacing: '0.14em',
          marginBottom: 28,
        }}
      >
        一句話帶走
      </div>
      <h2
        className="fai-rise fai-d1"
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 88,
          fontWeight: 900,
          lineHeight: 1.2,
          margin: '0 0 36px 0',
          color: 'var(--osd-text)',
        }}
      >
        別再把所有事，
        <br />
        都塞進同一個聊天框。
      </h2>
      <p
        className="fai-rise fai-d2"
        style={{
          fontSize: 38,
          lineHeight: 1.5,
          color: ink.soft,
          margin: '0 0 48px 0',
        }}
      >
        這週就挑一件你最煩的重複小事，找對角色、交給適合的數位同事試試看。
      </p>
      <div
        className="fai-rise fai-d3"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 18,
          background: ink.surface,
          border: `1px solid ${ink.ruleStrong}`,
          borderRadius: 999,
          padding: '16px 32px',
          fontSize: 28,
          fontWeight: 700,
          color: 'var(--osd-accent)',
        }}
      >
        <span>問答顧問</span>
        <span style={{ color: ink.ruleStrong }}>·</span>
        <span>文件實作員</span>
        <span style={{ color: ink.ruleStrong }}>·</span>
        <span>全天候特助</span>
        <span style={{ color: ink.ruleStrong }}>·</span>
        <span>專業工程師</span>
      </div>
    </div>
  </PageShell>
);
Closing.transition = settleTransition;

export const notes: (string | undefined)[] = [
  '開場破題：大家過去兩年都用過 AI 聊天，但今年開始新聞冒出一堆新名字與整併消息。今天不談工程師術語，用辦公室分工帶大家一次看懂。',
  '先用一句白話解釋什麼是「AI 代理」：不只回你一段字，而是真的會幫你動手做完。所以各家把功能按職場角色拆開，甚至開始整合成單一入口。',
  '這頁是整場最重要的地圖：請大家記住這四種角色。一般上班族只要先認識前三種，第四種知道是給資訊部工程師用的就好。',
  '快速掃過 2026 年底最新的六大陣營與主力產品，包含剛改名整併的 Tasks in Gemini、統一版 Claude 與更名為 SpaceXSI 的原 xAI。',
  '從大家最常接觸的 Google 開始：平常查資料用 Gemini App；原本獨立的 Gemini Spark 在 2026 年 10 月已改名為 Tasks in Gemini 並直接整併進輸入框上方，切換成任務模式還提供免費額度。',
  'Anthropic 最新大腦已升級到 Claude Opus 5.6，且 2026 年秋天起已將原本分開的 Chat 與 Cowork 合併成同一個統一介面——不用自己切分頁，聊到要整理 40 張發票做 Excel 時它會自動接手。',
  'Claude Duet 已於 2026 年 12 月在台灣等全球正式上線，特別適合每天信件爆量的主管或專案窗口：早上搭車直接看濃縮後的 3 條急件，寄信或付款前一定先問過你。',
  'OpenAI 除了內建 GPT-Live 語音視覺、可以邊開鏡頭邊用講的 ChatGPT，今年重點是讓 Dots 定時幫你跑週報，成果直接放進全團隊共用的 ChatGPT Work 看板。',
  '原 xAI 已於 2026 年 10 月正式更名為 SpaceXSI。Grok 追最新突發消息最快；更亮眼的是 Grok Bot——不用寫任何程式，你親自操作一次網頁給它看，以後每個月 1 號就自動下載對帳單寄給會計。',
  'Meta 的 Muse 是今年最破圈的黑馬，底層 Muse Spark 同時驅動社群常見的 Meta AI 與能獨立辦事的 Muse：就在聊天軟體裡交辦比價、訂車票，用獨立安全小電腦保護隱私，花錢前必確認。',
  '同場加映微軟 Copilot：現在升級為兩層幫手——Word、Excel、PPT 裡的代理模式可左右並排修改，Copilot Cowork 則跨 Outlook 信箱與 Teams 會議把多步驟工作串起來。',
  '幫大家收斂：選工具不要背名字，直接看自己最煩哪一件事，對號入座就能找到最順手的那一位幫手。',
  '最後用「公司蓋請假網站」的白話比喻，帶大家聽懂新聞常出現的四個寫程式 AI（Google agy、Claude Code、Codex、原 Cursor 併購更名的 Grok Build）在工程師圈各自扮演什麼角色。',
  '給大家的具體行動建議：不用全學也不要一次買一堆訂閱，照三步驟從最痛的一個小任務開始體驗。',
  '結尾回扣主軸：AI 已經進入分工時代，這週就挑一件重複雜事交給對的數位同事試試看。謝謝大家！',
];

export const meta: SlideMeta = {
  title: '2026 旗艦 AI 產品定位圖鑑',
  createdAt: '2026-12-25T14:40:15.278Z',
};

export default [
  Cover,
  WhySplit,
  FourRoles,
  OverviewMap,
  GoogleCamp,
  AnthropicPart1,
  AnthropicPart2,
  OpenAICamp,
  XAICamp,
  MetaCamp,
  MicrosoftCamp,
  OfficeComparison,
  DevImpressions,
  ActionGuide,
  Closing,
] satisfies Page[];
