import { type DesignSystem, type Page, type SlideMeta, useSlidePageNumber } from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';

// 內容來源：content/ai-products.md。改內容請先改該文件，再同步到這裡。
// 每一頁上方的註解標明對應的章節。

export const design: DesignSystem = {
  palette: { bg: '#f5f7f8', text: '#1c2a33', accent: '#0f6b73' },
  fonts: {
    display:
      '"Microsoft JhengHei UI", "Microsoft JhengHei", "PingFang TC", "Noto Sans TC", "Noto Sans CJK TC", sans-serif',
    body: '"Microsoft JhengHei UI", "Microsoft JhengHei", "PingFang TC", "Noto Sans TC", "Noto Sans CJK TC", sans-serif',
  },
  typeScale: { hero: 144, body: 32 },
  radius: 12,
};

const muted = '#566670';
const rule = '#d3dce0';

// 三種產品類型在整份簡報固定用同一個顏色
const role = {
  chat: { label: '聊天與交辦', ink: '#0f6b73', tint: '#e0eef0' },
  helper: { label: '個人助理', ink: '#a34e1f', tint: '#f7e9e0' },
  code: { label: '寫程式', ink: '#4b4f96', tint: '#e8e9f4' },
} as const;
type Role = keyof typeof role;

const PAD = 120;

const Footer = () => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        bottom: 48,
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: 22,
        color: muted,
      }}
    >
      <span>資料整理：2026-12-25</span>
      <span>
        {current} / {total}
      </span>
    </div>
  );
};

const Frame = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => (
  <div
    style={{
      position: 'relative',
      boxSizing: 'border-box',
      width: '100%',
      height: '100%',
      padding: `104px ${PAD}px 110px`,
      background: 'var(--osd-bg)',
      color: 'var(--osd-text)',
      fontFamily: 'var(--osd-font-body)',
      fontSize: 'var(--osd-size-body)',
      lineHeight: 1.5,
      display: 'flex',
      flexDirection: 'column',
      ...style,
    }}
  >
    {children}
    <Footer />
  </div>
);

const Title = ({ children, sub }: { children: ReactNode; sub?: ReactNode }) => (
  <header>
    <h2
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 64,
        fontWeight: 700,
        lineHeight: 1.25,
        margin: 0,
      }}
    >
      {children}
    </h2>
    {sub ? <p style={{ fontSize: 32, color: muted, margin: '16px 0 0' }}>{sub}</p> : null}
  </header>
);

const Tag = ({ kind }: { kind: Role }) => (
  <span
    style={{
      display: 'inline-block',
      padding: '4px 18px',
      borderRadius: 8,
      background: role[kind].tint,
      color: role[kind].ink,
      fontSize: 26,
      fontWeight: 700,
      whiteSpace: 'nowrap',
    }}
  >
    {role[kind].label}
  </span>
);

/* ---------- 各家介紹頁 ---------- */

const Company = ({
  name,
  line,
  note,
  children,
}: {
  name: string;
  line: ReactNode;
  note?: ReactNode;
  children: ReactNode;
}) => (
  <Frame style={{ flexDirection: 'row', gap: 88 }}>
    <div style={{ width: 460, flexShrink: 0 }}>
      <h2
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 76,
          fontWeight: 700,
          lineHeight: 1.2,
          margin: 0,
        }}
      >
        {name}
      </h2>
      <p style={{ fontSize: 40, lineHeight: 1.45, margin: '28px 0 0' }}>{line}</p>
      {note ? (
        <p style={{ fontSize: 28, lineHeight: 1.6, color: muted, margin: '40px 0 0' }}>{note}</p>
      ) : null}
    </div>
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 24 }}>{children}</div>
  </Frame>
);

const Product = ({
  kind,
  name,
  what,
  example,
  limit,
}: {
  kind: Role;
  name: string;
  what: ReactNode;
  example: ReactNode;
  limit?: ReactNode;
}) => (
  <section
    style={{
      height: 256,
      boxSizing: 'border-box',
      background: '#ffffff',
      borderRadius: 'var(--osd-radius)',
      padding: '34px 40px 0',
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <h3 style={{ fontSize: 42, fontWeight: 700, lineHeight: 1.3, margin: 0 }}>{name}</h3>
      <Tag kind={kind} />
    </div>
    <p style={{ fontSize: 30, margin: '10px 0 0' }}>{what}</p>
    <p style={{ fontSize: 28, margin: '8px 0 0', color: role[kind].ink }}>例：{example}</p>
    {limit ? <p style={{ fontSize: 26, margin: '6px 0 0', color: muted }}>注意：{limit}</p> : null}
  </section>
);

/* ---------- 表格 ---------- */

const Row = ({
  cols,
  children,
  head,
  h = 92,
}: {
  cols: string;
  children: ReactNode;
  head?: boolean;
  h?: number;
}) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: cols,
      columnGap: 32,
      alignItems: 'center',
      minHeight: head ? 64 : h,
      borderBottom: `${head ? 2 : 1}px solid ${head ? '#8fa0a8' : rule}`,
      fontSize: head ? 28 : 34,
      color: head ? muted : 'inherit',
      fontWeight: head ? 700 : 400,
    }}
  >
    {children}
  </div>
);

const B = ({ children }: { children: ReactNode }) => (
  <span style={{ fontWeight: 700 }}>{children}</span>
);

/* ========== 頁面 ========== */

// 封面
const Cover: Page = () => (
  <Frame style={{ justifyContent: 'center' }}>
    <h1
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 'var(--osd-size-hero)',
        fontWeight: 700,
        lineHeight: 1.2,
        margin: 0,
      }}
    >
      主流 AI 產品
      <br />
      怎麼分工
    </h1>
    <p style={{ fontSize: 44, color: muted, margin: '40px 0 0' }}>
      同一家公司有好幾個 AI，各做各的事
    </p>
    <div style={{ display: 'flex', gap: 20, marginTop: 72 }}>
      <Tag kind="chat" />
      <Tag kind="helper" />
      <Tag kind="code" />
    </div>
  </Frame>
);

// §0、§1
const Engine: Page = () => (
  <Frame>
    <Title>別問哪個最強，先問要做哪種工作</Title>
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 120 }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.2 }}>模型是引擎</div>
        <p style={{ fontSize: 36, color: muted, margin: '24px 0 0' }}>
          例如 GPT-6.3 Astra、
          <br />
          Claude Opus 5.6
        </p>
      </div>
      <div style={{ width: 2, height: 300, background: rule }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.2 }}>
          產品是車子
        </div>
        <p style={{ fontSize: 36, color: muted, margin: '24px 0 0' }}>
          例如 ChatGPT、Claude。
          <br />
          同一顆引擎可以裝在不同的車上
        </p>
      </div>
    </div>
  </Frame>
);

const RoleCol = ({
  kind,
  who,
  first,
  example,
}: {
  kind: Role;
  who: ReactNode;
  first: string;
  example: ReactNode;
}) => (
  <section
    style={{
      flex: 1,
      background: role[kind].tint,
      borderRadius: 'var(--osd-radius)',
      padding: '48px 44px',
    }}
  >
    <div style={{ fontSize: 34, fontWeight: 700, color: role[kind].ink }}>{role[kind].label}</div>
    <div style={{ fontSize: 52, fontWeight: 700, lineHeight: 1.35, margin: '24px 0 0' }}>{who}</div>
    <p style={{ fontSize: 34, margin: '36px 0 0' }}>{first}</p>
    <p style={{ fontSize: 32, lineHeight: 1.6, margin: '20px 0 0', color: role[kind].ink }}>
      例：{example}
    </p>
  </section>
);

// §2
const Roles: Page = () => (
  <Frame>
    <Title>三種產品，像辦公室裡的三種人</Title>
    <div style={{ display: 'flex', gap: 32, marginTop: 72, height: 580 }}>
      <RoleCol
        kind="chat"
        who={
          <>
            坐你旁邊的
            <br />
            萬能同事
          </>
        }
        first="你先開口問"
        example={
          <>
            把這份 Excel
            <br />
            做成 10 頁簡報
          </>
        }
      />
      <RoleCol
        kind="helper"
        who={
          <>
            會自己盯進度的
            <br />
            秘書
          </>
        }
        first="它會主動找你"
        example="每天早上整理信箱，告訴你哪三封要先回"
      />
      <RoleCol
        kind="code"
        who={
          <>
            外包的
            <br />
            工程師
          </>
        }
        first="你開需求"
        example="做一個部門請假登記網頁"
      />
    </div>
  </Frame>
);

// §2 後半
const Merge: Page = () => (
  <Frame>
    <Title sub="以前要自己切換「聊天」或「做事」，現在直接講需求就好">
      今年最大的變化：聊天和做事合併了
    </Title>
    <div style={{ marginTop: 72, borderTop: `1px solid ${rule}` }}>
      <Row cols="360px 300px 1fr" h={150}>
        <B>Claude</B>
        <span style={{ color: role.chat.ink }}>9 月 16 日</span>
        <span>專門處理長工作的 Cowork，併入 Claude</span>
      </Row>
      <Row cols="360px 300px 1fr" h={150}>
        <B>ChatGPT</B>
        <span style={{ color: role.chat.ink }}>12 月 14 日</span>
        <span>Chat（聊天）和 Work（做事）合併</span>
      </Row>
      <Row cols="360px 300px 1fr" h={150}>
        <B>Gemini</B>
        <span style={{ color: muted }}>尚未合併</span>
        <span>保留「聊天／任務」切換鈕</span>
      </Row>
    </div>
  </Frame>
);

const mapCols = '340px 1fr 1fr 1fr';
// §3
const ProductMap: Page = () => (
  <Frame>
    <Title>六家公司，三種產品，一張表看完</Title>
    <div style={{ marginTop: 48 }}>
      <Row cols={mapCols} head>
        <span>公司</span>
        <span style={{ color: role.chat.ink }}>聊天與交辦</span>
        <span style={{ color: role.helper.ink }}>個人助理</span>
        <span style={{ color: role.code.ink }}>寫程式</span>
      </Row>
      <Row cols={mapCols} h={100}>
        <B>OpenAI</B>
        <span>ChatGPT</span>
        <span>dots</span>
        <span>Codex</span>
      </Row>
      <Row cols={mapCols} h={100}>
        <B>Anthropic</B>
        <span>Claude</span>
        <span>Claude Duet</span>
        <span>Claude Code</span>
      </Row>
      <Row cols={mapCols} h={100}>
        <B>Google</B>
        <span>Gemini</span>
        <span>Gemini 任務</span>
        <span>Antigravity</span>
      </Row>
      <Row cols={mapCols} h={100}>
        <B>SpaceXSI</B>
        <span>Grok</span>
        <span>Grok Bot</span>
        <span>Grok Build</span>
      </Row>
      <Row cols={mapCols} h={100}>
        <B>Meta</B>
        <span>Meta AI</span>
        <span>Muse</span>
        <span>Muse Code</span>
      </Row>
      <Row cols={mapCols} h={100}>
        <B>Microsoft</B>
        <span>Microsoft 365 Copilot</span>
        <span style={{ color: muted }}>—</span>
        <span>GitHub Copilot</span>
      </Row>
    </div>
  </Frame>
);

// §3.1
const Models: Page = () => (
  <Frame>
    <Title sub="知道就好，不用背">各家目前的旗艦模型</Title>
    <div style={{ marginTop: 40, borderTop: `1px solid ${rule}` }}>
      <Row cols="460px 1fr" h={98}>
        <B>OpenAI</B>
        <span>GPT-6.3 Astra</span>
      </Row>
      <Row cols="460px 1fr" h={98}>
        <B>Anthropic</B>
        <span>Claude Fable 5.2、Claude Opus 5.6</span>
      </Row>
      <Row cols="460px 1fr" h={98}>
        <B>Google</B>
        <span>Gemini 4 Carbon</span>
      </Row>
      <Row cols="460px 1fr" h={98}>
        <B>SpaceXSI</B>
        <span>Grok 4.7</span>
      </Row>
      <Row cols="460px 1fr" h={98}>
        <B>Meta</B>
        <span>Muse Wonder（免費版用 Muse Spark）</span>
      </Row>
      <Row cols="460px 1fr" h={98}>
        <B>Microsoft</B>
        <span>可以自己選：OpenAI、Claude、Grok</span>
      </Row>
    </div>
  </Frame>
);

// §4.1
const OpenAI: Page = () => (
  <Company name="OpenAI" line="什麼都能做的通才">
    <Product
      kind="chat"
      name="ChatGPT"
      what="全能入口：查資料、寫信、做簡報、改檔案"
      example="把會議逐字稿整理成決議事項和負責人"
    />
    <Product
      kind="helper"
      name="dots"
      what="住在 ChatGPT 裡，你關機了它也會繼續做"
      example="盯電視降價，經你同意後去申請退差額"
    />
    <Product
      kind="code"
      name="Codex"
      what="把程式工作整包交出去"
      example="修好客戶回報的問題，附上測試結果"
    />
  </Company>
);

// §4.2
const Anthropic: Page = () => (
  <Company name="Anthropic" line="偏向認真工作">
    <Product
      kind="chat"
      name="Claude"
      what="擅長長文件、報告，和一整個資料夾的檔案"
      example="把一個資料夾的訪談筆記整理成一份報告"
    />
    <Product
      kind="helper"
      name="Claude Duet"
      what="每天早上給重點摘要，上班時間定期檢查"
      example="客戶的信兩天沒回，先擬好回信等你同意"
      limit="不能打電話，讀不到個人 LINE 聊天"
    />
    <Product
      kind="code"
      name="Claude Code"
      what="適合又大又複雜的程式修改"
      example="公司老系統改版，同時動到幾十個檔案"
    />
  </Company>
);

// §4.3
const Google: Page = () => (
  <Company
    name="Google"
    line={
      <>
        已經在用 Gmail
        <br />
        的人最順手
      </>
    }
    note={
      <>
        Gemini 任務就是 5 月發表的
        <br />
        Gemini Spark，11 月起改名。
        <span style={{ display: 'block', height: 22 }} />
        工程師口中的「agy」
        <br />
        就是 Antigravity。
      </>
    }
  >
    <Product
      kind="chat"
      name="Gemini"
      what="Google 帳號裡的 AI：查資料、處理信件和文件"
      example="「上個月跟印刷廠談的報價是多少？」"
    />
    <Product
      kind="helper"
      name="Gemini 任務"
      what="在背景處理多步驟的事"
      example="每週一整理未讀信件、盯機票降價"
    />
    <Product
      kind="code"
      name="Antigravity"
      what="同時指揮多個 AI 一起寫程式"
      example="一個 AI 寫網頁，另一個 AI 同時測試"
    />
  </Company>
);

// §4.4
const SpaceXSI: Page = () => (
  <Company
    name="SpaceXSI"
    line="一次請一整隊 AI 同事"
    note={
      <>
        馬斯克的 AI 公司，以前叫
        <br />
        xAI、SpaceXAI，10 月起改名。
        <span style={{ display: 'block', height: 22 }} />
        Grok Build 前身是很紅的
        <br />
        程式編輯器 Cursor。
      </>
    }
  >
    <Product
      kind="chat"
      name="Grok"
      what="和社群平台 X 綁在一起的聊天助理"
      example="網友現在怎麼討論某個新產品"
    />
    <Product
      kind="helper"
      name="Grok Bot"
      what="一隊 Bot，各有名字和職務，能進 Teams 和會議"
      example="一個整理廣告成效，另一個核對報帳"
    />
    <Product
      kind="code"
      name="Grok Build"
      what="可以自己選用其他公司的模型"
      example="工程師邊寫，AI 邊補、邊改"
    />
  </Company>
);

// §4.5
const Meta: Page = () => (
  <Company
    name="Meta"
    line="給完全不懂電腦的人"
    note={
      <>
        兩者的差別：
        <br />
        Meta AI 回答你，
        <br />
        Muse 替你去做。
      </>
    }
  >
    <Product
      kind="chat"
      name="Meta AI"
      what="Facebook、Instagram、WhatsApp 裡的聊天助理"
      example="在 Instagram 裡直接問「這道菜怎麼做」"
    />
    <Product
      kind="helper"
      name="Muse"
      what="人人可用的生活助理，有免費版，12 月 10 日來台"
      example="比較 momo、PChome、蝦皮的價格"
      limit="台灣還不能代付款、打電話；國外媒體實測，三筆交易都沒完成"
    />
    <Product
      kind="code"
      name="Muse Code"
      what="給工程師的寫程式工具"
      example="做一個活動報名網頁"
    />
  </Company>
);

// §4.6
const Microsoft: Page = () => (
  <Company
    name="Microsoft"
    line="AI 直接長在 Office 裡"
    note="這裡的 Cowork 是微軟自己的產品，和 Claude 的 Cowork 只是同名。"
  >
    <Product
      kind="chat"
      name="Microsoft 365 Copilot"
      what="Word、Excel、PowerPoint 裡的助手，不用換軟體"
      example="在 Excel 裡說「幫我找出超支的部門」"
    />
    <Product
      kind="chat"
      name="Copilot Cowork"
      what="處理要分好幾步的長工作"
      example="讀完信件和 Excel，做出月會簡報"
    />
    <Product
      kind="code"
      name="GitHub Copilot"
      what="裝在 GitHub 上，那是工程師的共用資料夾"
      example="同事交出程式後，AI 先檢查一遍"
    />
  </Company>
);

const CnItem = ({
  name,
  by,
  what,
  example,
}: {
  name: string;
  by?: string;
  what: ReactNode;
  example: ReactNode;
}) => (
  <section
    style={{ background: '#ffffff', borderRadius: 'var(--osd-radius)', padding: '32px 40px' }}
  >
    <h3 style={{ fontSize: 42, fontWeight: 700, lineHeight: 1.3, margin: 0 }}>
      {name}
      {by ? (
        <span style={{ fontSize: 26, fontWeight: 400, color: muted, marginLeft: 20 }}>{by}</span>
      ) : null}
    </h3>
    <p style={{ fontSize: 30, margin: '14px 0 0' }}>{what}</p>
    <p style={{ fontSize: 28, margin: '10px 0 0', color: 'var(--osd-accent)' }}>例：{example}</p>
  </section>
);

// §4.7
const China: Page = () => (
  <Frame>
    <Title sub="裝在自己的主機裡，好處是資料不用送出公司">
      中國產品：便宜，有些能裝在公司主機裡
    </Title>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginTop: 52 }}>
      <CnItem
        name="豆包"
        by="字節跳動"
        what="中國最多人用，每月 3.82 億人（2026 年 6 月）"
        example="請它潤飾一封公告信"
      />
      <CnItem
        name="千問 Qwen"
        by="阿里巴巴"
        what="能裝在公司主機裡，改成公司專用的 AI"
        example="只回答請假規定的內部小幫手"
      />
      <CnItem
        name="DeepSeek"
        what="以低價聞名，也能裝在公司主機裡"
        example="大量翻譯產品說明書"
      />
      <CnItem
        name="Kimi"
        by="月之暗面"
        what="擅長要跑很久的長工作"
        example="讀完一整疊合約，列出每份的到期日"
      />
    </div>
    <p style={{ fontSize: 30, margin: '40px 0 0' }}>
      直接用網頁版或 App 時，先確認公司資料會存在哪裡。
    </p>
  </Frame>
);

const TaskRow = ({ kind, you, it }: { kind: Role; you: ReactNode; it: ReactNode }) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: '260px 1fr 1fr',
      columnGap: 48,
      alignItems: 'center',
      minHeight: 172,
      borderBottom: `1px solid ${rule}`,
      fontSize: 34,
    }}
  >
    <div>
      <Tag kind={kind} />
    </div>
    <span>{you}</span>
    <span>{it}</span>
  </div>
);

// §5
const SameTask: Page = () => (
  <Frame>
    <Title sub="情境：每週一要交部門週報">同一件事，交給三種產品</Title>
    <div style={{ marginTop: 44 }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '260px 1fr 1fr',
          columnGap: 48,
          fontSize: 28,
          fontWeight: 700,
          color: muted,
          paddingBottom: 14,
          borderBottom: '2px solid #8fa0a8',
        }}
      >
        <span />
        <span>你要做的</span>
        <span>它會做的</span>
      </div>
      <TaskRow
        kind="chat"
        you="週一上傳 Excel，說「做成週報」"
        it="給你一份 Word 或簡報"
      />
      <TaskRow
        kind="helper"
        you="交代一次「每週一早上準備好週報」"
        it="自己抓資料、先寫好，等你確認"
      />
      <TaskRow
        kind="code"
        you="說明週報規則，請工程師操作"
        it="做出一個會自動產生週報的小系統"
      />
    </div>
  </Frame>
);

const Bar = ({ name, note, value }: { name: string; note?: string; value: number }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '360px 1fr', alignItems: 'center', height: 104 }}>
    <div style={{ lineHeight: 1.25 }}>
      <div style={{ fontSize: 34, fontWeight: 700 }}>{name}</div>
      {note ? <div style={{ fontSize: 24, color: muted }}>{note}</div> : null}
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <div
        style={{
          width: value * 16,
          height: 44,
          background: role.code.ink,
          borderRadius: '0 4px 4px 0',
        }}
      />
      <span style={{ fontSize: 34, fontWeight: 700 }}>{value.toFixed(1)}%</span>
    </div>
  </div>
);

// §6.1
const Usage: Page = () => (
  <Frame>
    <Title sub="過去一年用過的 AI 寫程式工具，可複選">最多工程師用過的是 Claude Code</Title>
    <div style={{ marginTop: 48 }}>
      <Bar name="Claude Code" value={65.5} />
      <Bar name="GitHub Copilot" value={58.7} />
      <Bar name="Codex" value={29.5} />
      <Bar name="Cursor" note="現在的 Grok Build" value={25.5} />
      <Bar name="Antigravity" value={16.0} />
    </div>
    <p style={{ fontSize: 26, color: muted, margin: '28px 0 0' }}>
      「用過的人多」不等於「比較好」。來源：Stack Overflow 2026 年調查，約 1.2 萬人回答。
    </p>
  </Frame>
);

const revCols = '340px 1fr 1fr';
// §6.2
const Reviews: Page = () => (
  <Frame>
    <Title sub="用量像手機上網的流量：月費包含一定額度，用完要等重置或加錢">
      工程師的評價：每一款都有優缺點
    </Title>
    <div style={{ marginTop: 40 }}>
      <Row cols={revCols} head>
        <span>工具</span>
        <span>常見好評</span>
        <span>常見抱怨</span>
      </Row>
      <Row cols={revCols} h={108}>
        <B>Claude Code</B>
        <span>大型修改穩，會解釋做了什麼</span>
        <span>用量太快用完</span>
      </Row>
      <Row cols={revCols} h={108}>
        <B>Codex</B>
        <span>同樣的月費能用比較久</span>
        <span>大型工作比較慢</span>
      </Row>
      <Row cols={revCols} h={108}>
        <B>Antigravity</B>
        <span>月費划算</span>
        <span>看不出用量是怎麼扣的</span>
      </Row>
      <Row cols={revCols} h={108}>
        <B>Grok Build</B>
        <span>好上手，可以自己選模型</span>
        <span>換了老闆，擔心資料去向</span>
      </Row>
      <Row cols={revCols} h={108}>
        <B>GitHub Copilot</B>
        <span>和 GitHub 整合最好</span>
        <span>花費較難事先估算</span>
      </Row>
    </div>
  </Frame>
);

const priceCols = '560px 360px 1fr';
// §7.1
const PriceChat: Page = () => (
  <Frame>
    <Title sub="20 美元約等於台幣 650 元">聊天類產品，多半能先免費試</Title>
    <div style={{ marginTop: 44 }}>
      <Row cols={priceCols} head>
        <span>產品</span>
        <span>免費版</span>
        <span>付費起點（每月）</span>
      </Row>
      <Row cols={priceCols} h={108}>
        <B>ChatGPT</B>
        <span>有</span>
        <span>Plus 20 美元</span>
      </Row>
      <Row cols={priceCols} h={108}>
        <B>Claude</B>
        <span>有</span>
        <span>Pro 20 美元</span>
      </Row>
      <Row cols={priceCols} h={108}>
        <B>Gemini</B>
        <span>有</span>
        <span>AI Pro 約台幣 650 元</span>
      </Row>
      <Row cols={priceCols} h={108}>
        <B>Grok</B>
        <span>有</span>
        <span>Plus 8 美元</span>
      </Row>
      <Row cols={priceCols} h={108}>
        <B>Microsoft 365 Copilot</B>
        <span>公司採購</span>
        <span>每人 30 美元</span>
      </Row>
    </div>
  </Frame>
);

const helpCols = '360px 640px 1fr';
// §7.2
const PriceHelper: Page = () => (
  <Frame>
    <Title sub="20 美元約等於台幣 650 元">個人助理，五款台灣都能用</Title>
    <div style={{ marginTop: 44 }}>
      <Row cols={helpCols} head>
        <span>產品</span>
        <span>台灣現況</span>
        <span>最低門檻（每月）</span>
      </Row>
      <Row cols={helpCols} h={108}>
        <B>Gemini 任務</B>
        <span>可用</span>
        <span>免費</span>
      </Row>
      <Row cols={helpCols} h={108}>
        <B>Muse</B>
        <span>可用，付款和打電話未開放</span>
        <span>免費</span>
      </Row>
      <Row cols={helpCols} h={108}>
        <B>dots</B>
        <span>分批開放，限 18 歲以上</span>
        <span>ChatGPT Plus，20 美元</span>
      </Row>
      <Row cols={helpCols} h={108}>
        <B>Claude Duet</B>
        <span>可用</span>
        <span>Claude Pro，20 美元</span>
      </Row>
      <Row cols={helpCols} h={108}>
        <B>Grok Bot</B>
        <span>可用</span>
        <span>X 的 Premium，30 美元</span>
      </Row>
    </div>
  </Frame>
);

const Pick = ({ kind, need, pick }: { kind: Role; need: string; pick: string }) => (
  <Row cols="840px 1fr" h={100}>
    <span>{need}</span>
    <span style={{ fontWeight: 700, color: role[kind].ink }}>{pick}</span>
  </Row>
);

// §8
const Choose: Page = () => (
  <Frame>
    <Title>怎麼選：從你每天在用的軟體開始</Title>
    <div style={{ marginTop: 52, borderTop: `1px solid ${rule}` }}>
      <Pick kind="chat" need="平常都用 Word、Excel、PowerPoint" pick="Microsoft 365 Copilot" />
      <Pick kind="chat" need="平常都用 Gmail" pick="Gemini" />
      <Pick kind="chat" need="只想要一個什麼都能問的" pick="ChatGPT" />
      <Pick kind="chat" need="常寫報告、看長文件" pick="Claude" />
      <Pick kind="helper" need="想免費試試看生活助理" pick="Muse 或 Gemini 任務" />
      <Pick kind="helper" need="部門想要好幾個 AI 分工" pick="Grok Bot" />
      <Pick kind="code" need="要做系統或網站（請工程師試）" pick="Claude Code、Codex" />
    </div>
  </Frame>
);

const Habit = ({ n, head, body }: { n: string; head: string; body: string }) => (
  <div style={{ display: 'flex', gap: 48, alignItems: 'baseline' }}>
    <span style={{ fontSize: 72, fontWeight: 700, color: muted, width: 60 }}>{n}</span>
    <div>
      <div style={{ fontSize: 48, fontWeight: 700, lineHeight: 1.35 }}>{head}</div>
      <p style={{ fontSize: 32, color: muted, margin: '10px 0 0' }}>{body}</p>
    </div>
  </div>
);

// §9
const Habits: Page = () => (
  <Frame>
    <Title>交給 AI 之前的三個習慣</Title>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 64, marginTop: 88 }}>
      <Habit n="1" head="寄信、付款、刪除，設定成「先問我」" body="這三件事做錯了很難收回" />
      <Habit n="2" head="公司機密，先問過資訊部門再上傳" body="先弄清楚資料會存在哪裡" />
      <Habit n="3" head="數字和日期，自己核對一次" body="AI 有時會把沒做完的事說成做完了" />
    </div>
  </Frame>
);

export const meta: SlideMeta = {
  title: '主流 AI 產品怎麼分工',
  createdAt: '2026-12-25T14:42:56.196Z',
};

export default [
  Cover,
  Engine,
  Roles,
  Merge,
  ProductMap,
  Models,
  OpenAI,
  Anthropic,
  Google,
  SpaceXSI,
  Meta,
  Microsoft,
  China,
  SameTask,
  Usage,
  Reviews,
  PriceChat,
  PriceHelper,
  Choose,
  Habits,
] satisfies Page[];
