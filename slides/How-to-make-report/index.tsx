import { type DesignSystem, type Page, type SlideMeta, useSlidePageNumber } from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';

export const design: DesignSystem = {
  palette: { bg: '#f7f8fa', text: '#111827', accent: '#1d4ed8' },
  fonts: {
    display: '"Noto Sans TC", "Microsoft JhengHei", "PingFang TC", system-ui, sans-serif',
    body: '"Noto Sans TC", "Microsoft JhengHei", "PingFang TC", system-ui, sans-serif',
  },
  typeScale: { hero: 92, body: 32 },
  radius: 16,
};

const ROUTE_A = '#1d4ed8';
const ROUTE_A_SOFT = '#eef4ff';
const ROUTE_B = '#0f766e';
const ROUTE_B_SOFT = '#ecfaf6';
const WARN = '#b45309';
const WARN_SOFT = '#fef7e6';
const DANGER = '#b91c1c';
const DANGER_SOFT = '#fef2f2';
const MUTED = '#526071';
const RULE = '#dce3ee';
const SURFACE = '#ffffff';
const PANEL = '#edf1f7';

const fill: CSSProperties = {
  width: '100%',
  height: '100%',
  background: 'var(--osd-bg)',
  color: 'var(--osd-text)',
  fontFamily: 'var(--osd-font-body)',
  position: 'relative',
  boxSizing: 'border-box',
};

const Shell = ({
  eyebrow,
  eyebrowColor = ROUTE_A,
  title,
  children,
}: {
  eyebrow: string;
  eyebrowColor?: string;
  title: ReactNode;
  children: ReactNode;
}) => {
  const { current, total } = useSlidePageNumber();
  return (
    <div style={{ ...fill, padding: '100px 120px 96px' }}>
      <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: '0.1em', color: eyebrowColor }}>
        {eyebrow}
      </div>
      <h2
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 54,
          fontWeight: 800,
          lineHeight: 1.22,
          margin: '14px 0 0',
          letterSpacing: '-0.01em',
        }}
      >
        {title}
      </h2>
      <div style={{ marginTop: 40 }}>{children}</div>
      <div
        style={{
          position: 'absolute',
          left: 120,
          right: 120,
          bottom: 40,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 22,
          color: MUTED,
          borderTop: `2px solid ${RULE}`,
          paddingTop: 14,
        }}
      >
        <span>前瞻半導體主管 AI 實戰｜Gemini 畫布（Canvas）× NotebookLM</span>
        <span style={{ fontWeight: 700 }}>
          {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
};

const PillTag = ({ label, color, bg }: { label: string; color: string; bg: string }) => (
  <span
    style={{
      display: 'inline-block',
      padding: '10px 24px',
      borderRadius: 999,
      background: bg,
      color,
      fontSize: 24,
      fontWeight: 700,
      border: `2px solid ${color}`,
    }}
  >
    {label}
  </span>
);

const StepCard = ({
  num,
  title,
  body,
  tag,
  accent,
}: {
  num: string;
  title: string;
  body: string;
  tag: string;
  accent: string;
}) => (
  <div
    style={{
      background: SURFACE,
      border: `2px solid ${RULE}`,
      borderTop: `8px solid ${accent}`,
      borderRadius: 'var(--osd-radius)',
      padding: '32px 32px 30px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      boxSizing: 'border-box',
    }}
  >
    <div>
      <div style={{ fontSize: 24, fontWeight: 800, color: accent, letterSpacing: '0.08em' }}>
        {num}
      </div>
      <div style={{ fontSize: 36, fontWeight: 800, marginTop: 12, lineHeight: 1.25 }}>{title}</div>
      <p style={{ fontSize: 29, lineHeight: 1.55, color: MUTED, margin: '18px 0 0' }}>{body}</p>
    </div>
    <div
      style={{
        marginTop: 24,
        padding: '12px 18px',
        background: PANEL,
        borderRadius: 10,
        fontSize: 24,
        fontWeight: 600,
        color: 'var(--osd-text)',
      }}
    >
      {tag}
    </div>
  </div>
);

const RouteCard = ({
  badge,
  title,
  subtitle,
  point1,
  point2,
  verdict,
  color,
  soft,
}: {
  badge: string;
  title: string;
  subtitle: string;
  point1: string;
  point2: string;
  verdict: string;
  color: string;
  soft: string;
}) => (
  <div
    style={{
      background: SURFACE,
      border: `2px solid ${RULE}`,
      borderTop: `10px solid ${color}`,
      borderRadius: 'var(--osd-radius)',
      padding: '34px 38px 32px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      boxSizing: 'border-box',
    }}
  >
    <div>
      <div style={{ fontSize: 24, fontWeight: 800, color }}>{badge}</div>
      <div style={{ fontSize: 40, fontWeight: 800, marginTop: 10, lineHeight: 1.2 }}>{title}</div>
      <div style={{ fontSize: 25, color: MUTED, marginTop: 8 }}>{subtitle}</div>
      <ul
        style={{
          fontSize: 29,
          lineHeight: 1.55,
          margin: '24px 0 0',
          paddingLeft: 32,
          color: 'var(--osd-text)',
        }}
      >
        <li style={{ marginBottom: 14 }}>{point1}</li>
        <li>{point2}</li>
      </ul>
    </div>
    <div
      style={{
        marginTop: 26,
        padding: '16px 22px',
        background: soft,
        borderRadius: 12,
        fontSize: 27,
        fontWeight: 700,
        color,
      }}
    >
      {verdict}
    </div>
  </div>
);

const CalloutBar = ({
  label,
  text,
  color,
  soft,
}: {
  label: string;
  text: string;
  color: string;
  soft: string;
}) => (
  <div
    style={{
      background: soft,
      borderLeft: `8px solid ${color}`,
      borderRadius: 12,
      padding: '20px 28px',
      display: 'flex',
      alignItems: 'center',
      gap: 20,
    }}
  >
    <span
      style={{
        fontSize: 24,
        fontWeight: 800,
        color,
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </span>
    <span style={{ fontSize: 28, lineHeight: 1.45, color: 'var(--osd-text)' }}>{text}</span>
  </div>
);

const TipRow = ({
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
      background: SURFACE,
      border: `2px solid ${RULE}`,
      borderRadius: 'var(--osd-radius)',
      padding: '22px 28px',
      display: 'flex',
      alignItems: 'flex-start',
      gap: 22,
    }}
  >
    <div
      style={{
        width: 48,
        height: 48,
        borderRadius: 12,
        background: ROUTE_A,
        color: SURFACE,
        fontSize: 26,
        fontWeight: 800,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        marginTop: 2,
      }}
    >
      {num}
    </div>
    <div>
      <div style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.25 }}>{title}</div>
      <div style={{ fontSize: 26, color: MUTED, lineHeight: 1.45, marginTop: 8 }}>{desc}</div>
    </div>
  </div>
);

const EditQuoteCard = ({
  tag,
  quote,
  accent,
}: {
  tag: string;
  quote: string;
  accent: string;
}) => (
  <div
    style={{
      background: SURFACE,
      border: `2px solid ${RULE}`,
      borderLeft: `8px solid ${accent}`,
      borderRadius: 'var(--osd-radius)',
      padding: '26px 32px',
    }}
  >
    <div style={{ fontSize: 24, fontWeight: 800, color: accent }}>{tag}</div>
    <div style={{ fontSize: 30, fontWeight: 600, lineHeight: 1.48, marginTop: 12 }}>{quote}</div>
  </div>
);

const FlowBox = ({
  title,
  sub,
  highlight,
}: {
  title: string;
  sub: string;
  highlight?: boolean;
}) => (
  <div
    style={{
      flex: 1,
      background: highlight ? ROUTE_A_SOFT : PANEL,
      border: `2px solid ${highlight ? ROUTE_A : RULE}`,
      borderRadius: 12,
      padding: '18px 22px',
      boxSizing: 'border-box',
    }}
  >
    <div style={{ fontSize: 28, fontWeight: 800, color: highlight ? ROUTE_A : 'var(--osd-text)' }}>
      {title}
    </div>
    <div style={{ fontSize: 23, color: MUTED, marginTop: 6, lineHeight: 1.35 }}>{sub}</div>
  </div>
);

const FlowArrow = () => (
  <div style={{ fontSize: 36, fontWeight: 800, color: ROUTE_A, padding: '0 6px' }}>→</div>
);

const LimitCard = ({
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
      background: SURFACE,
      border: `2px solid ${RULE}`,
      borderTop: `8px solid ${WARN}`,
      borderRadius: 'var(--osd-radius)',
      padding: '32px 32px 30px',
      boxSizing: 'border-box',
    }}
  >
    <div style={{ fontSize: 24, fontWeight: 800, color: WARN }}>{num}</div>
    <div style={{ fontSize: 34, fontWeight: 800, marginTop: 12, lineHeight: 1.25 }}>{title}</div>
    <p style={{ fontSize: 28, lineHeight: 1.55, color: MUTED, margin: '18px 0 0' }}>{desc}</p>
  </div>
);

const CompareRow = ({
  dimension,
  routeA,
  routeB,
  alt,
}: {
  dimension: string;
  routeA: string;
  routeB: string;
  alt?: boolean;
}) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: '320px 1fr 1fr',
      background: alt ? PANEL : SURFACE,
      borderBottom: `2px solid ${RULE}`,
      alignItems: 'center',
    }}
  >
    <div style={{ padding: '24px 28px', fontSize: 28, fontWeight: 800, color: 'var(--osd-text)' }}>
      {dimension}
    </div>
    <div
      style={{
        padding: '24px 28px',
        fontSize: 27,
        lineHeight: 1.45,
        borderLeft: `2px solid ${RULE}`,
        color: 'var(--osd-text)',
      }}
    >
      {routeA}
    </div>
    <div
      style={{
        padding: '24px 28px',
        fontSize: 27,
        lineHeight: 1.45,
        borderLeft: `2px solid ${RULE}`,
        color: 'var(--osd-text)',
      }}
    >
      {routeB}
    </div>
  </div>
);

const RedLineCard = ({
  title,
  desc,
  color,
  soft,
}: {
  title: string;
  desc: string;
  color: string;
  soft: string;
}) => (
  <div
    style={{
      background: soft,
      borderTop: `8px solid ${color}`,
      borderRadius: 'var(--osd-radius)',
      padding: '26px 28px',
      boxSizing: 'border-box',
    }}
  >
    <div style={{ fontSize: 30, fontWeight: 800, color }}>{title}</div>
    <div style={{ fontSize: 26, lineHeight: 1.5, marginTop: 12, color: 'var(--osd-text)' }}>
      {desc}
    </div>
  </div>
);

/* ==================== PAGES ==================== */

const Cover: Page = () => (
  <div
    style={{
      ...fill,
      padding: '120px 140px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    }}
  >
    <div style={{ display: 'flex', gap: 16 }}>
      <PillTag label="GOOGLE AI 實戰教學" color={ROUTE_A} bg={ROUTE_A_SOFT} />
      <PillTag label="前瞻半導體主管專屬" color={ROUTE_B} bg={ROUTE_B_SOFT} />
    </div>
    <h1
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 'var(--osd-size-hero)',
        fontWeight: 900,
        lineHeight: 1.16,
        margin: '40px 0 0',
        letterSpacing: '-0.02em',
      }}
    >
      從前瞻半導體論文
      <br />
      到 <span style={{ color: 'var(--osd-accent)' }}>15 頁簡報</span>＋技術文件
    </h1>
    <p
      style={{
        fontSize: 36,
        lineHeight: 1.5,
        color: MUTED,
        margin: '36px 0 0',
        maxWidth: 1380,
      }}
    >
      不用學複雜電腦操作，只用 Google 自家兩套網頁工具：
      <strong style={{ color: 'var(--osd-text)' }}> Gemini 畫布（Canvas）</strong>與
      <strong style={{ color: ROUTE_B }}> NotebookLM</strong> 一次打通。
    </p>
    <div
      style={{
        marginTop: 72,
        paddingTop: 28,
        borderTop: `2px solid ${RULE}`,
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: 26,
        color: MUTED,
      }}
    >
      <span>涵蓋：深度研究公開論文 → 畫布逐頁精修與雙軌匯出 → NotebookLM 一站式比較</span>
      <span style={{ fontWeight: 700, color: ROUTE_A }}>共 12 頁</span>
    </div>
  </div>
);

const ScenarioPage: Page = () => (
  <Shell eyebrow="01｜前瞻研發主管的真實情境" title="面對大量前瞻論文，一口氣完成這三件事">
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 32, minHeight: 450 }}>
      <StepCard
        num="任務 01"
        title="研究公開論文"
        body="快速整理近期公開發表的半導體前瞻論文，抓出主流技術路線與關鍵數據。"
        tag="例：背面供電 BSPDN、先進封裝散熱"
        accent={ROUTE_A}
      />
      <StepCard
        num="任務 02"
        title="摘要成 15 頁簡報"
        body="提煉技術架構對比、PPA 指標與量產風險，做成約 15 頁高層或團隊報告。"
        tag="重點精簡、好進 PowerPoint 微調"
        accent={ROUTE_A}
      />
      <StepCard
        num="任務 03"
        title="細節另外出文件"
        body="簡報塞不下的實驗條件、製程參數表與論文出處，另行輸出成完整技術附錄。"
        tag="產出 Word 檔案，與簡報數據一致"
        accent={ROUTE_B}
      />
    </div>
    <div style={{ marginTop: 40 }}>
      <CalloutBar
        label="核心問題"
        text="平常只用過微軟 Office 與基本 AI 聊天，怎麼把這三步串起來、又不怕 AI 亂編數據？"
        color={ROUTE_A}
        soft={ROUTE_A_SOFT}
      />
    </div>
  </Shell>
);

const OverviewPage: Page = () => (
  <Shell eyebrow="02｜先看結論" title="Google 自家兩套解法，差別在「簡報能不能進 PPT 細修」">
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, minHeight: 460 }}>
      <RouteCard
        badge="路線 A｜高彈性、正式報告首選"
        title="Gemini 深度研究 ＋ 畫布（Canvas）"
        subtitle="在同一個 Gemini 網頁內完成查資料、做簡報與出文件"
        point1="先請深度研究上網查公開論文寫出附連結報告，再切進畫布製作。"
        point2="簡報與附錄可分別存成微軟 PPT 與 Word，文字表格都能自由改。"
        verdict="適合：上呈高層、套用公司公版、會反覆改稿的 15 頁簡報"
        color={ROUTE_A}
        soft={ROUTE_A_SOFT}
      />
      <RouteCard
        badge="路線 B｜一站全自動、最省時間"
        title="NotebookLM（Gemini 筆記本）"
        subtitle="Google 另一個免費專屬網頁，專門讀你上傳的論文檔案"
        point1="把下載好的論文 PDF 上傳，同畫面按兩下出簡報與詳細文字報告。"
        point2="每句回答都附原文段落出處，最不容易亂編；但簡報難逐字修改。"
        verdict="適合：快速消化十幾篇論文 PDF、部門內部快速對齊方向"
        color={ROUTE_B}
        soft={ROUTE_B_SOFT}
      />
    </div>
    <div style={{ marginTop: 36 }}>
      <CalloutBar
        label="先給定心丸"
        text="今天介紹的兩套免費網頁工具一律只處理「外部已公開論文」，公司內部未公開機密絕不丟上去。"
        color={DANGER}
        soft={DANGER_SOFT}
      />
    </div>
  </Shell>
);

const DeepResearchPage: Page = () => (
  <Shell eyebrow="03｜路線 A：步驟 1（研究公開資料）" title="別直接叫 AI 做簡報，先開「深度研究」建立底稿">
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.05fr', gap: 36, minHeight: 450 }}>
      <div
        style={{
          background: SURFACE,
          border: `2px solid ${RULE}`,
          borderRadius: 'var(--osd-radius)',
          padding: '32px 36px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ fontSize: 25, fontWeight: 800, color: ROUTE_A }}>操作步驟</div>
          <div style={{ fontSize: 32, fontWeight: 800, marginTop: 12, lineHeight: 1.35 }}>
            打開 Gemini 網頁 → 點輸入框旁「工具」→ 打開「深度研究（Deep Research）」
          </div>
        </div>
        <div
          style={{
            borderTop: `2px solid ${RULE}`,
            paddingTop: 22,
            fontSize: 28,
            lineHeight: 1.55,
            color: MUTED,
          }}
        >
          它會先列研究計畫給你點頭，再自動查閱數十篇
          <strong style={{ color: 'var(--osd-text)' }}>網路公開資料</strong>
          （預印本、白皮書與論文摘要），寫出附原始連結的完整報告。
        </div>
      </div>
      <div
        style={{
          background: ROUTE_A_SOFT,
          border: `2px solid ${ROUTE_A}`,
          borderRadius: 'var(--osd-radius)',
          padding: '32px 36px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ fontSize: 24, fontWeight: 800, color: ROUTE_A }}>
            可直接照抄的提問範本
          </div>
          <p
            style={{
              fontSize: 30,
              lineHeight: 1.6,
              fontWeight: 600,
              margin: '20px 0 0',
              color: 'var(--osd-text)',
            }}
          >
            「請研究近兩年公開發表的『背面供電（BSPDN）與先進封裝散熱』前瞻論文，整理 3 種主流架構的原理、PPA 優劣比較、關鍵實驗數據與論文年份出處。」
          </p>
        </div>
        <div style={{ fontSize: 25, color: ROUTE_A, fontWeight: 700 }}>
          跑完的這份完整報告，同時就是步驟 3「詳細文件」的底稿！
        </div>
      </div>
    </div>
    <div style={{ marginTop: 34 }}>
      <CalloutBar
        label="付費論文牆提醒"
        text="深度研究只看網路公開資料；若要精讀透過公司權限下載的 IEDM／VLSI 正式全文 PDF，建議改上傳至路線 B 的 NotebookLM。"
        color={WARN}
        soft={WARN_SOFT}
      />
    </div>
  </Shell>
);

const CanvasWorkspacePage: Page = () => (
  <Shell eyebrow="04｜路線 A：步驟 2（進入畫布製作）" title="認識畫布（Canvas）：左邊對話下指令，右邊白板出成品">
    <CalloutBar
      label="怎麼打開"
      text="等深度研究跑完報告後，留在同一個對話裡，點輸入框旁的「工具」→ 改切換成「畫布（Canvas）」即可（不會重跑研究）。"
      color={ROUTE_A}
      soft={ROUTE_A_SOFT}
    />
    <div
      style={{
        marginTop: 32,
        display: 'grid',
        gridTemplateColumns: '640px 1fr',
        gap: 28,
        minHeight: 470,
      }}
    >
      <div
        style={{
          background: SURFACE,
          border: `2px solid ${RULE}`,
          borderRadius: 'var(--osd-radius)',
          padding: '28px 32px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ fontSize: 24, fontWeight: 800, color: MUTED }}>左邊｜對話指揮區</div>
          <div style={{ fontSize: 32, fontWeight: 800, marginTop: 10 }}>像傳 LINE 一樣下指示</div>
          <div
            style={{
              marginTop: 22,
              background: PANEL,
              borderRadius: 12,
              padding: '18px 22px',
              fontSize: 26,
              lineHeight: 1.45,
            }}
          >
            「根據剛剛的報告，做成 15 頁簡報」
          </div>
          <div
            style={{
              marginTop: 16,
              background: ROUTE_A_SOFT,
              borderRadius: 12,
              padding: '18px 22px',
              fontSize: 26,
              lineHeight: 1.45,
              color: ROUTE_A,
              fontWeight: 600,
            }}
          >
            「第 7 頁幫我補上三種方案的熱阻比較表」
          </div>
        </div>
        <div style={{ fontSize: 24, color: MUTED }}>同一份研究資料留在對話裡，不用重複貼</div>
      </div>

      <div
        style={{
          background: SURFACE,
          border: `3px solid ${ROUTE_A}`,
          borderRadius: 'var(--osd-radius)',
          padding: '28px 36px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ fontSize: 24, fontWeight: 800, color: ROUTE_A }}>右邊｜畫布工作區（攤開的白板）</div>
          <div style={{ fontSize: 32, fontWeight: 800, marginTop: 10 }}>依你的指令呈現兩種成品</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 16 }}>
          <div style={{ background: ROUTE_A_SOFT, borderRadius: 12, padding: '24px 26px' }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: ROUTE_A }}>簡報畫面</div>
            <p style={{ fontSize: 25, lineHeight: 1.5, margin: '12px 0 0', color: 'var(--osd-text)' }}>
              自動排好版面、表格與視覺結構，直接一頁一頁預覽並指名微調。
            </p>
          </div>
          <div style={{ background: ROUTE_B_SOFT, borderRadius: 12, padding: '24px 26px' }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: ROUTE_B }}>文件畫面</div>
            <p style={{ fontSize: 25, lineHeight: 1.5, margin: '12px 0 0', color: 'var(--osd-text)' }}>
              像 Word 一樣呈現技術附錄與參數表，還能直接用滑鼠點進去改字。
            </p>
          </div>
        </div>
        <div style={{ fontSize: 25, fontWeight: 700, color: ROUTE_A }}>
          簡報與文件共用同一套研究底稿，兩邊數據不會打架！
        </div>
      </div>
    </div>
  </Shell>
);

const CanvasDetailOutlinePage: Page = () => (
  <Shell eyebrow="05｜路線 A：畫布實戰細節 ①" title="要做 15 頁長簡報，務必「先審目錄、再出圖」">
    <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 36, minHeight: 540 }}>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
        <TipRow
          num="1"
          title="先劃好簡報與文件的界線"
          desc="明確交代：簡報只留結論、架構對比與風險；完整參數表和實驗細節先留著等一下放文件。"
        />
        <TipRow
          num="2"
          title="先對齊 15 頁目錄，再打開畫布"
          desc="像主管先審過架構再做投影片：先列第 1～15 頁標題，邏輯順了再生成，避免虎頭蛇尾。"
        />
        <TipRow
          num="3"
          title="指令一次給齊三個條件"
          desc="明確寫出頁數（15 頁）、聽眾層級（技術高層／研發團隊）、每頁精簡度（3～4 點）。"
        />
      </div>
      <div
        style={{
          background: ROUTE_A_SOFT,
          border: `2px solid ${ROUTE_A}`,
          borderRadius: 'var(--osd-radius)',
          padding: '34px 36px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ fontSize: 24, fontWeight: 800, color: ROUTE_A }}>可直接照抄的目錄指令</div>
          <p
            style={{
              fontSize: 30,
              lineHeight: 1.62,
              fontWeight: 600,
              margin: '24px 0 0',
              color: 'var(--osd-text)',
            }}
          >
            「根據剛才的研究報告，先列出 15 頁簡報目錄，對象是技術高層。簡報只講路線比較、PPA 差異與量產挑戰；完整實驗參數先保留，稍後另出技術文件。」
          </p>
        </div>
        <div
          style={{
            borderTop: `2px solid ${RULE}`,
            paddingTop: 20,
            fontSize: 26,
            fontWeight: 700,
            color: ROUTE_A,
          }}
        >
          目錄看滿意了，再說一句：「好，請用畫布做成這 15 頁簡報。」
        </div>
      </div>
    </div>
  </Shell>
);

const CanvasDetailEditPage: Page = () => (
  <Shell eyebrow="06｜路線 A：畫布實戰細節 ②" title="像審部屬簡報一樣，直接指名頁碼逐頁精修">
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
      <EditQuoteCard
        tag="縮減冗字"
        quote="「第 4 頁文字太多，濃縮成 3 點結論，每點不超過 15 字。」"
        accent={ROUTE_A}
      />
      <EditQuoteCard
        tag="補上技術比較表"
        quote="「第 7 頁改成表格，對比三種方案的熱阻、良率風險與導入時程。」"
        accent={ROUTE_A}
      />
      <EditQuoteCard
        tag="統一高層報告風格"
        quote="「整份配色改成沉穩的深藍配白底，減少裝飾圖案。」"
        accent={ROUTE_B}
      />
      <EditQuoteCard
        tag="抽換或插入缺頁"
        quote="「在第 13 頁前新增一頁，獨立說明目前製程整合的瓶頸。」"
        accent={ROUTE_B}
      />
    </div>
    <div style={{ marginTop: 38 }}>
      <CalloutBar
        label="與一般 AI 聊天最大差別"
        text="一般聊天常改一段就整篇重寫；在畫布裡指名頁碼，只會更新指定那頁，已審定的其他頁完全不會亂掉。"
        color={ROUTE_A}
        soft={ROUTE_A_SOFT}
      />
    </div>
  </Shell>
);

const CanvasDetailExportPage: Page = () => (
  <Shell eyebrow="07｜路線 A：步驟 3（雙軌匯出）" title="同一份研究，分別存成微軟 PPT 與 Word 技術附錄">
    <div
      style={{
        background: SURFACE,
        border: `2px solid ${RULE}`,
        borderLeft: `10px solid ${ROUTE_A}`,
        borderRadius: 'var(--osd-radius)',
        padding: '24px 32px',
      }}
    >
      <div style={{ fontSize: 28, fontWeight: 800, color: ROUTE_A }}>
        軌道 1｜15 頁簡報 → 可自由編輯的微軟 PowerPoint（.pptx）
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 18 }}>
        <FlowBox title="畫布右上角「分享與匯出」" sub="點「匯出至 Google 簡報」" />
        <FlowArrow />
        <FlowBox title="Google 簡報網頁開啟" sub="僅暫存個人帳號、不公開" />
        <FlowArrow />
        <FlowBox title="檔案 → 下載 → .pptx" sub="存回電腦用 PowerPoint 編輯" highlight />
      </div>
      <div style={{ fontSize: 25, color: MUTED, marginTop: 16 }}>
        <strong style={{ color: 'var(--osd-text)' }}>原圖處理建議：</strong>
        AI 先排好架構結論與比較表；論文裡關鍵的
        <strong style={{ color: ROUTE_A }}>元件結構圖、SEM 照片或量測曲線</strong>
        ，匯出成 PPT 後自己貼進去最準確。
      </div>
    </div>

    <div
      style={{
        marginTop: 28,
        background: SURFACE,
        border: `2px solid ${RULE}`,
        borderLeft: `10px solid ${ROUTE_B}`,
        borderRadius: 'var(--osd-radius)',
        padding: '24px 32px',
      }}
    >
      <div style={{ fontSize: 28, fontWeight: 800, color: ROUTE_B }}>
        軌道 2｜塞不進簡報的細節 → 微軟 Word 技術附錄（.docx）
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 18 }}>
        <FlowBox title="同對話請畫布補出附錄" sub="收錄實驗數據、參數表與出處" />
        <FlowArrow />
        <FlowBox title="匯出至 Google 文件" sub="一樣僅暫存個人帳號、免費開" />
        <FlowArrow />
        <FlowBox title="檔案 → 下載 → .docx" sub="存成 Word 檔與簡報一併交付" highlight />
      </div>
    </div>
  </Shell>
);

const NotebookLMPage: Page = () => (
  <Shell
    eyebrow="08｜路線 B：一站式捷徑"
    eyebrowColor={ROUTE_B}
    title="NotebookLM：只讀你上傳論文的專屬研究筆記本"
  >
    <CalloutBar
      label="怎麼打開"
      text="用 Google 搜尋「NotebookLM」即可免費進入官方網頁（不用安裝軟體），用 Google 帳號登入即可。"
      color={ROUTE_B}
      soft={ROUTE_B_SOFT}
    />
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.15fr', gap: 26, marginTop: 30, minHeight: 470 }}>
      <div
        style={{
          background: SURFACE,
          border: `2px solid ${RULE}`,
          borderTop: `8px solid ${MUTED}`,
          borderRadius: 'var(--osd-radius)',
          padding: '28px 28px',
        }}
      >
        <div style={{ fontSize: 23, fontWeight: 800, color: MUTED }}>左欄｜論文來源區</div>
        <div style={{ fontSize: 32, fontWeight: 800, marginTop: 10 }}>放進你要讀的論文</div>
        <p style={{ fontSize: 27, lineHeight: 1.55, color: MUTED, margin: '18px 0 0' }}>
          把已下載的公開論文 PDF 直接<strong style={{ color: 'var(--osd-text)' }}>上傳</strong>進去，也可點「探索來源」補充網路公開資料。
        </p>
      </div>

      <div
        style={{
          background: SURFACE,
          border: `2px solid ${RULE}`,
          borderTop: `8px solid ${ROUTE_A}`,
          borderRadius: 'var(--osd-radius)',
          padding: '28px 28px',
        }}
      >
        <div style={{ fontSize: 23, fontWeight: 800, color: ROUTE_A }}>中欄｜技術問答區</div>
        <div style={{ fontSize: 32, fontWeight: 800, marginTop: 10 }}>每句回答附出處</div>
        <p style={{ fontSize: 27, lineHeight: 1.55, color: MUTED, margin: '18px 0 0' }}>
          只根據你上傳的論文回答，每句附上<strong style={{ color: 'var(--osd-text)' }}>數字編號指向原文段落</strong>，最不容易亂編。
        </p>
      </div>

      <div
        style={{
          background: ROUTE_B_SOFT,
          border: `2px solid ${ROUTE_B}`,
          borderTop: `8px solid ${ROUTE_B}`,
          borderRadius: 'var(--osd-radius)',
          padding: '28px 28px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ fontSize: 23, fontWeight: 800, color: ROUTE_B }}>右欄｜產出區（按兩下收工）</div>
          <div
            style={{
              marginTop: 20,
              background: SURFACE,
              borderRadius: 12,
              padding: '18px 20px',
              border: `2px solid ${ROUTE_B}`,
            }}
          >
            <div style={{ fontSize: 27, fontWeight: 800, color: ROUTE_B }}>
              ① 投影片簡報（英文：Slide Deck）
            </div>
            <div style={{ fontSize: 24, color: MUTED, marginTop: 6 }}>
              一鍵生出約 15 頁視覺摘要簡報
            </div>
          </div>
          <div
            style={{
              marginTop: 16,
              background: SURFACE,
              borderRadius: 12,
              padding: '18px 20px',
              border: `2px solid ${ROUTE_B}`,
            }}
          >
            <div style={{ fontSize: 27, fontWeight: 800, color: ROUTE_B }}>
              ② 文字報告（英文：Briefing Doc）
            </div>
            <div style={{ fontSize: 24, color: MUTED, marginTop: 6 }}>
              一鍵生出詳細書面報告，可匯出 Word
            </div>
          </div>
        </div>
      </div>
    </div>
  </Shell>
);

const NotebookLMLimitsPage: Page = () => (
  <Shell
    eyebrow="09｜路線 B：誠實分析限制"
    eyebrowColor={WARN}
    title="NotebookLM 一站搞定雖快，但簡報交付後「幾乎改不動」"
  >
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 32, minHeight: 410 }}>
      <LimitCard
        num="限制 01"
        title="匯出像「整頁圖片」"
        desc="存成 PPT 或 PDF 後，文字和圖常合在一起變成平面圖，無法在 PowerPoint 裡直接點文字框改錯字或換數據。"
      />
      <LimitCard
        num="限制 02"
        title="無法套用公司公版"
        desc="沒辦法輕鬆換成公司的固定簡報範本、標準配色、頁首頁尾或機密浮水印。"
      />
      <LimitCard
        num="限制 03"
        title="單頁微調成本高"
        desc="會議前想把第 9 頁某個實驗數據更新，往往只能重下指令整份重產，無法像 PowerPoint 隨手拖拉。"
      />
    </div>
    <div style={{ marginTop: 40 }}>
      <CalloutBar
        label="一句話定位"
        text="NotebookLM 簡報適合「快速看懂與內部對齊」；只要事後要進 PowerPoint 反覆修稿，請選 Gemini 畫布。"
        color={WARN}
        soft={WARN_SOFT}
      />
    </div>
  </Shell>
);

const DecisionMatrixPage: Page = () => (
  <Shell eyebrow="10｜主管 30 秒決策表" title="看「資料來源」與「交付後要不要改稿」，立刻決定">
    <div
      style={{
        border: `2px solid ${RULE}`,
        borderRadius: 'var(--osd-radius)',
        background: SURFACE,
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '320px 1fr 1fr',
          background: '#1e293b',
          color: SURFACE,
          borderTopLeftRadius: 14,
          borderTopRightRadius: 14,
        }}
      >
        <div style={{ padding: '22px 28px', fontSize: 26, fontWeight: 800 }}>評估面向</div>
        <div style={{ padding: '22px 28px', fontSize: 26, fontWeight: 800, borderLeft: '2px solid #334155' }}>
          路線 A｜Gemini 深度研究 ＋ 畫布
        </div>
        <div style={{ padding: '22px 28px', fontSize: 26, fontWeight: 800, borderLeft: '2px solid #334155' }}>
          路線 B｜NotebookLM（專屬筆記本）
        </div>
      </div>
      <CompareRow
        dimension="最適合的論文"
        routeA="網路公開預印本、白皮書、技術趨勢全貌"
        routeB="手邊已下載的正式公開論文 PDF 精讀"
      />
      <CompareRow
        dimension="簡報修改彈性"
        routeA="★★★★★ 匯出 PPT 後字表皆可改、可貼原圖與套公版"
        routeB="★★☆☆☆ 匯出偏圖片化，難在 PPT 直接改字換數據"
        alt
      />
      <CompareRow
        dimension="文件嚴謹度"
        routeA="★★★★☆ 畫布可手改並匯出 Word，附網路來源連結"
        routeB="★★★★★ 只根據上傳的論文寫報告，每段附原文出處"
      />
      <CompareRow
        dimension="最佳使用場合"
        routeA="正式技術提案、高層簡報、需反覆精修的 15 頁報告"
        routeB="快速消化大量論文 PDF、團隊早會內部快讀"
        alt
      />
    </div>
  </Shell>
);

const HybridAndRedLinesPage: Page = () => (
  <Shell eyebrow="11｜進階混搭與資安紅線" title="想兼顧「精準出處」與「好改 PPT」？兩套串起來用！">
    <div
      style={{
        background: SURFACE,
        border: `2px solid ${ROUTE_A}`,
        borderRadius: 'var(--osd-radius)',
        padding: '26px 34px',
      }}
    >
      <div style={{ fontSize: 26, fontWeight: 800, color: ROUTE_A }}>
        業界最穩的 1+1 兩步驟混搭做法
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 18 }}>
        <div
          style={{
            flex: 1,
            background: ROUTE_B_SOFT,
            borderRadius: 12,
            padding: '20px 24px',
            borderLeft: `6px solid ${ROUTE_B}`,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 800, color: ROUTE_B }}>
            Step 1｜NotebookLM 當「研究資料室」
          </div>
          <div style={{ fontSize: 25, color: 'var(--osd-text)', marginTop: 8, lineHeight: 1.45 }}>
            上傳指定公開論文 PDF，產出每段皆有原文出處的「文字報告」，確保數據精準不亂編。
          </div>
        </div>
        <FlowArrow />
        <div
          style={{
            flex: 1,
            background: ROUTE_A_SOFT,
            borderRadius: 12,
            padding: '20px 24px',
            borderLeft: `6px solid ${ROUTE_A}`,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 800, color: ROUTE_A }}>
            Step 2｜Gemini 畫布當「簡報設計室」
          </div>
          <div style={{ fontSize: 25, color: 'var(--osd-text)', marginTop: 8, lineHeight: 1.45 }}>
            把這份文字報告全選複製、貼進 Gemini 對話框，打開畫布生成可進 PPT 改字貼原圖的 15 頁簡報！
          </div>
        </div>
      </div>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 26, marginTop: 30 }}>
      <RedLineCard
        title="紅線 1｜守住公司機密"
        desc="免費個人版只放外部公開論文，絕不放入公司未公開製程參數、良率或內部路線圖。"
        color={DANGER}
        soft={DANGER_SOFT}
      />
      <RedLineCard
        title="紅線 2｜抽核關鍵數據"
        desc="上台前務必親自核對 PPA 指標數字、單位與論文發表年份，不完全盲信 AI。"
        color={WARN}
        soft={WARN_SOFT}
      />
      <RedLineCard
        title="紅線 3｜雙稿前後對齊"
        desc="確認 15 頁 PowerPoint 簡報的結論，與 Word 技術附錄的詳細數據完全一致。"
        color={ROUTE_A}
        soft={ROUTE_A_SOFT}
      />
    </div>
  </Shell>
);

export const notes: (string | undefined)[] = [
  `各位主管好。今天不講寫程式、也不講複雜的外掛設定，只用 Google 自家兩個打開網頁就能用的工具——Google 的 AI 聊天網頁 Gemini（裡面的畫布功能），以及 NotebookLM——直接解決大家最常遇到的技術調研任務：怎麼快速整理網路上的前瞻半導體論文，先產出一份約 15 頁的高層簡報，再把塞不進簡報的技術細節另外輸出成完整文件。`,

  `主管們看前瞻論文最花時間的，通常不是看不懂技術本身，而是論文動輒十幾篇、時間有限，既要快速產出 15 頁給團隊或高層看的簡報，又不能為了精簡而漏掉關鍵實驗條件與論文出處。接下來看 Google 自家給的兩條解法。`,

  `先跟大家給個定心丸：今天介紹的兩套免費網頁工具，一律只處理外部已公開發表的論文，公司內部機密絕不丟上去，詳細紅線最後一頁會總結。在這個前提下，選法很簡單：如果這份 15 頁簡報之後要上呈高層、套公司公版，或你習慣進 PowerPoint 改字調數據，走路線 A；如果只是快速消化手邊十幾篇論文、部門內部對齊方向，路線 B 可以一站搞定。`,

  `很多主管試過直接叫 AI「幫我做 15 頁前瞻半導體簡報」，結果寫得很淺，還會自己編數字。關鍵差別就在這一步：先開「深度研究」，讓它先上網整理出附連結的調研報告當底稿。不過也要誠實提醒：深度研究查的是網路公開資料（像預印本、技術白皮書與論文摘要），適合快速掌握全貌；如果你手邊已經用公司權限下載好付費的 IEDM 或 VLSI 正式全文 PDF（前提同樣須符合公司 IT 與圖書館授權規範），等一下講的路線 B 會更適合拿來精讀全文。`,

  `等深度研究跑完報告後，留在同一個對話把工具改切換成「畫布」，不用怕它重跑一次研究。Gemini 畫布最好用的地方，就是你完全不用在好幾個軟體間複製貼上：研究報告留在左邊對話裡，右邊要變 15 頁簡報就變簡報、要變技術附錄就變文件，兩邊用的全都是同一套研究數據。`,

  `如果一次叫 AI 直接畫完 15 頁，常常前面 5 頁寫太細、後面 5 頁草草收尾。先花 30 秒看它列出的 15 頁目錄，就像主管先審過報告架構再讓同仁做投影片一樣，確認沒偏題再叫它打開畫布生成，品質會穩非常多。`,

  `大家平常在一般 AI 聊天室一定遇過一個困擾：只想改其中一段文字，它卻整篇重寫，把原本滿意的地方也改壞了。在 Gemini 畫布裡，你可以右邊一頁頁翻、左邊直接指名改第幾頁，改到八九成滿意再匯出，非常省心。`,

  `這一步一次解決「簡報要精簡」與「技術細節不能丟」的矛盾。簡報匯出成 PowerPoint 後，文字框和表格都是分開的，你可以直接套公司公版、補貼最關鍵的元件結構圖、SEM 照片或量測曲線。接著在同一對話請畫布把省略的實驗數據整理成附錄，匯出存成 Word 檔，簡報跟附錄就全部交齊了。`,

  `如果主管聽過「Gemini 筆記本（Notebook）」，指的就是 Google 官方的 NotebookLM。它跟 Gemini 是不同網頁，但同樣免費登入。如果你已經把十幾篇公開論文 PDF 下載到電腦裡，上傳進左欄後，右欄按一下出投影片、再按一下出完整文字報告，而且只根據你上傳的論文回答，準確度特別高。`,

  `這正是為什麼很多實測者會說 NotebookLM 彈性比較低。它產出的簡報第一眼很像專業海報，但如果上台前五分鐘你要把第 9 頁某個實驗數據或名詞微調一下，打開 PPT 會發現根本點不到文字框！所以正式報告還是建議交給路線 A 的 Gemini 畫布。`,

  `主管們只要看兩件事就能決定：第一，你是「要上網掃公開趨勢」還是「手邊已經有論文 PDF 要精讀」；第二，簡報做好後「還要不要進 PowerPoint 細修或貼原圖」。要改字、貼圖、套公司公版，選左邊；只是趕時間消化大量論文快看，選右邊最快。`,

  `最後送給各位主管一個業界最穩的組合拳：把 NotebookLM 當成「嚴謹的論文資料室」，上傳公開論文產出精準文字報告；接著全選複製貼進 Gemini 畫布這個「高彈性的簡報設計室」，產出可以進 PowerPoint 改字貼原圖的 15 頁簡報。守住機密紅線、只用公開論文，就能安全又高效地把 AI 變成前瞻研究的得力助手。`,
];

export const meta: SlideMeta = {
  title: '給前瞻半導體主管的 Gemini 畫布與 NotebookLM 實戰',
  createdAt: '2026-12-27T12:06:01.972Z',
};

export default [
  Cover,
  ScenarioPage,
  OverviewPage,
  DeepResearchPage,
  CanvasWorkspacePage,
  CanvasDetailOutlinePage,
  CanvasDetailEditPage,
  CanvasDetailExportPage,
  NotebookLMPage,
  NotebookLMLimitsPage,
  DecisionMatrixPage,
  HybridAndRedLinesPage,
] satisfies Page[];
