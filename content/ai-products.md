# 2026 年底，主流 AI 產品怎麼分工

> 資料整理日期：2026-12-25。AI 產品改名、改價很頻繁，引用前請再確認。
> 本文件是簡報的唯一內容來源。要改內容先改這裡，再同步到簡報。

## 0. 一句話結論

別再問「哪個 AI 最強」，先問「我要它做哪一種工作」。
同一家公司通常有三種產品：陪你聊的、主動幫你跑腿的、幫工程師寫程式的。

## 1. 先分清楚：模型和產品

- **模型**像引擎，例如 GPT-6.3 Astra、Claude Opus 5.6。
- **產品**像車子，例如 ChatGPT、Claude。同一顆引擎可以裝在不同的車上。
- 選產品時，看的是用途，不是引擎編號。

## 2. 三種產品，三種角色

| 類型 | 像辦公室裡的誰 | 誰先開口 | 例子 |
|---|---|---|---|
| 聊天與交辦 | 坐你旁邊的萬能同事 | 你先問 | 把這份 Excel 做成 10 頁簡報 |
| 個人助理 | 會自己盯進度的秘書 | 它會主動找你 | 每天早上整理信箱，告訴你哪三封要先回 |
| 寫程式 | 外包工程師 | 你開需求 | 做一個部門請假登記網頁 |

**今年最大的變化：聊天和長任務合併了。**
以前要自己切換「聊天」或「做事」模式，現在直接講需求，AI 自己判斷。

- Claude：9 月 16 日把 Cowork（原本專門處理長工作的模式）併入 Claude。
- ChatGPT：12 月 14 日把 Chat（聊天）和 Work（做事）合併。
- Gemini：保留「聊天／任務」切換鈕。

## 3. 產品地圖

| 公司 | 聊天與交辦 | 個人助理 | 寫程式 |
|---|---|---|---|
| OpenAI | ChatGPT | dots | Codex |
| Anthropic | Claude | Claude Duet | Claude Code |
| Google | Gemini | Gemini 任務 | Antigravity |
| SpaceXSI | Grok | Grok Bot | Grok Build |
| Meta | Meta AI | Muse | Muse Code |
| Microsoft | Microsoft 365 Copilot | — | GitHub Copilot |

### 3.1 各家目前的旗艦模型（知道就好，不用背）

| 公司 | 旗艦模型 |
|---|---|
| OpenAI | GPT-6.3 Astra |
| Anthropic | Claude Fable 5.2、Claude Opus 5.6 |
| Google | Gemini 4 Carbon |
| SpaceXSI | Grok 4.7 |
| Meta | Muse Wonder（免費版用 Muse Spark） |
| Microsoft | 可以自己選：OpenAI、Claude、Grok |

## 4. 各家重點

### 4.1 OpenAI：什麼都能做的通才

- **ChatGPT**：定位是全能入口。適合查資料、寫信、做簡報、改檔案。
  - 例子：貼上會議逐字稿，請它整理成決議事項和負責人。
- **dots**：住在 ChatGPT 裡、會主動做事的助理。你關機了它也會繼續做，也能在 Teams 或 Slack（公司用的聊天軟體，類似 Teams）找它。
  - 例子：盯一台電視的價格，降價就查店家的補差價規定，經你同意後去申請退差額。
- **Codex**：給工程師，把程式工作整包交出去。
  - 例子：把客戶回報的問題修好，附上測試結果。

### 4.2 Anthropic：偏向認真工作

- **Claude**：定位是工作搭檔，原本的 Cowork 已經併進來。擅長長文件、報告，以及處理一整個資料夾的檔案。
  - 例子：把一個資料夾的訪談筆記整理成一份報告。
- **Claude Duet**：以工作為主的主動助理。每天早上給你一份當日重點摘要，上班時間每隔幾小時檢查一次。
  - 例子：發現客戶的信兩天沒回，先擬好回信等你按同意。
  - 限制：不能打電話，也讀不到個人 LINE 聊天。
- **Claude Code**：給工程師，適合又大又複雜的程式修改。
  - 例子：公司老系統要改版，同時動到幾十個檔案。

### 4.3 Google：已經在用 Gmail 的人最順手

- **Gemini**：定位是 Google 帳號裡的 AI。適合查資料、處理信件和文件。
  - 例子：問它「上個月跟印刷廠談的報價是多少」，它去 Gmail 裡找。
- **Gemini 任務**：就是 5 月發表的 Gemini Spark，11 月起改名。在背景處理多步驟的事。
  - 例子：每週一整理未讀信件、盯機票降價。
- **Antigravity**：給工程師，可以同時指揮多個 AI 一起寫程式。工程師口中的「agy」就是它。
  - 例子：一個 AI 寫網頁，另一個 AI 同時測試。

### 4.4 SpaceXSI：一次請一整隊 AI 同事

馬斯克的 AI 公司，以前叫 xAI，後來叫 SpaceXAI，10 月起改叫 SpaceXSI。

- **Grok**：定位是聊天助理，和社群平台 X 綁在一起。
  - 例子：想知道網友現在怎麼討論某個新產品。
- **Grok Bot**：不是一個助理，是一隊。每個 Bot 有名字、有職務，能進 Slack、Teams 和線上會議。
  - 例子：一個 Bot 整理廣告成效，另一個 Bot 核對報帳。
- **Grok Build**：給工程師。前身是很紅的程式編輯器 Cursor，11 月 30 日改名，仍可選用其他公司的模型。
  - 例子：工程師邊寫，AI 邊補、邊改。

### 4.5 Meta：給完全不懂電腦的人

- **Muse**：定位是人人可用的生活助理，有免費版。12 月 10 日在台灣上線。
  - 例子：比較 momo、PChome、蝦皮的價格，安排週末行程。
  - 限制：台灣版還不能代為付款、打電話。國外媒體 PYMNTS 實測三筆交易都沒有完成。
- **Meta AI**：Facebook、Instagram、WhatsApp 裡的聊天助理。
  - 例子：在 Instagram 裡直接問「這道菜怎麼做」。
  - 和 Muse 的差別：Meta AI 回答你，Muse 替你去做。
- **Muse Code**：給工程師的寫程式工具。
  - 例子：請它做一個活動報名網頁。

### 4.6 Microsoft：AI 直接長在 Office 裡

- **Microsoft 365 Copilot**：定位是 Word、Excel、PowerPoint 裡的助手，不用換軟體。
  - 例子：在 Excel 裡用中文說「幫我找出超支的部門」。
- **Copilot Cowork**：處理要分好幾步的長工作。這是微軟自己的產品，和 Claude 的 Cowork 只是同名。
  - 例子：讀完信件和 Excel，做出月會簡報。
- **GitHub Copilot**：給工程師，直接裝在 GitHub 上。GitHub 是工程師存放和共用程式的網站，像他們的共用資料夾。
  - 例子：同事交出程式後，AI 先檢查一遍。

### 4.7 中國產品：便宜，有些還能裝在公司自己的主機裡

裝在自己的主機裡，好處是資料不用送出公司。

- **豆包**（字節跳動，TikTok 的母公司）：中國最多人用，2026 年 6 月有 3.82 億人在用。
  - 例子：和 ChatGPT 一樣，請它潤飾一封公告信。
- **千問 Qwen**（阿里巴巴）：可以裝在公司主機裡，改成公司專用的 AI。
  - 例子：做一個只回答公司請假規定的內部小幫手。
- **DeepSeek**：以低價聞名，也能裝在公司主機裡。
  - 例子：大量翻譯產品說明書，費用比較低。
- **Kimi**（月之暗面）：擅長要跑很久的長工作。
  - 例子：讀完一整疊合約，列出每份的到期日。
- 提醒：直接用網頁版或 App 時，公司資料放進去之前，先確認資料會存在哪裡。

## 5. 同一件事，交給三種產品

情境：每週一要交部門週報。

| 類型 | 你要做的 | 它會做的 |
|---|---|---|
| 聊天與交辦 | 週一上傳 Excel，說「做成週報」 | 給你一份 Word 或簡報 |
| 個人助理 | 交代一次「每週一早上準備好週報」 | 自己去抓資料、先寫好，等你確認 |
| 寫程式 | 說明週報規則，請工程師操作 | 做出一個會自動產生週報的小系統 |

## 6. 開發圈怎麼看

最多工程師用過的是 Claude Code，但每一款都有優缺點。

### 6.1 誰最多人用過

工程師論壇 Stack Overflow 2026 年調查，約 1.2 萬人回答，過去一年用過哪些（可複選）：

| 工具 | 用過的比例 |
|---|---|
| Claude Code | 65.5% |
| GitHub Copilot | 58.7% |
| Codex | 29.5% |
| Cursor（現在的 Grok Build） | 25.5% |
| Antigravity | 16.0% |

「用過的人多」不等於「比較好」。

### 6.2 工程師怎麼評價

先懂一個詞：**用量**。像手機上網的流量，月費包含一定的額度，用完要等下次重置，或加錢。

| 工具 | 常見好評 | 常見抱怨 |
|---|---|---|
| Claude Code | 大型修改穩，會解釋自己做了什麼 | 用量太快用完 |
| Codex | 同樣的月費能用比較久 | 大型工作比較慢 |
| Antigravity | 月費划算 | 看不出用量是怎麼扣的 |
| Grok Build | 好上手，可以自己選模型 | 換了老闆，有人擔心資料去向 |
| GitHub Copilot | 和 GitHub 整合最好 | 花費較難事先估算 |

## 7. 台灣現在能不能用、要多少錢

### 7.1 聊天與交辦

| 產品 | 免費版 | 付費起點（每月） |
|---|---|---|
| ChatGPT | 有 | Plus 20 美元 |
| Claude | 有 | Pro 20 美元 |
| Gemini | 有 | AI Pro 約台幣 650 元 |
| Grok | 有 | Plus 8 美元 |
| Microsoft 365 Copilot | 公司採購 | 每人 30 美元 |

### 7.2 個人助理

| 個人助理 | 台灣 | 最低門檻 |
|---|---|---|
| Gemini 任務 | 可用 | 免費 |
| Muse | 可用，付款和打電話未開放 | 免費 |
| dots | 可用，分批開放，限 18 歲以上 | ChatGPT Plus，每月 20 美元 |
| Claude Duet | 可用 | Claude Pro，每月 20 美元 |
| Grok Bot | 可用 | X 的 Premium 方案，每月 30 美元 |

20 美元約等於台幣 650 元。

## 8. 怎麼選

- 平常都用 Word、Excel、PowerPoint → Microsoft 365 Copilot
- 平常都用 Gmail → Gemini
- 只想要一個什麼都能問的 → ChatGPT
- 常寫報告、看長文件 → Claude
- 想免費試試看生活助理 → Muse 或 Gemini 任務
- 部門想要好幾個 AI 分工 → Grok Bot
- 要做系統或網站 → 請工程師從 Claude Code、Codex 開始試

## 9. 交給 AI 之前的三個習慣

1. 寄信、付款、刪除，一律設定成「先問我」。這三件事做錯了很難收回。
2. 公司機密先問過資訊部門再上傳。先弄清楚資料會存在哪裡。
3. 數字和日期自己核對一次。AI 有時會把沒做完的事說成做完了。

## 資料來源

- OpenAI：[Introducing dots](https://openai.com/index/introducing-dots/)、[ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)、[GPT 模型時間軸](https://hidekazu-konishi.com/entry/openai_gpt_model_release_timeline.html)
- Anthropic：[Cowork 併入 Claude](https://christopheralarcon.com/blog/claude-cowork-is-now-claude)、[Duet 與 Cowork 比較](https://roo.beehiiv.com/p/claude-duet-vs-claude-cowork)、[經理人：Claude Duet 台灣實測](https://www.managertoday.com.tw/articles/view/73576)、[目前模型陣容](https://www.buzzlab.in/post/next-claude-model-release-date)
- Google：[Spark 改名 Tasks](https://www.thurrott.com/a-i/google-gemini-a-i/344038/google-rebrands-spark-to-tasks-makes-it-free-in-6-countries)、[Gemini 4 模型比較](https://swapbiswas.com/blog/gemini-4/)、[Antigravity CLI](https://aq.dev/agents/antigravity/)
- SpaceXSI：[Cursor 改名 Grok Build](https://www.zeniteq.com/news/cursor-becomes-grok-build-what-changes-for-developers-24ddyi)、[Grok Bot 評測](https://rerun.build/blog/grok-bot-review)、[Grok 模型現況](https://felloai.com/what-is-grok-ai/)
- Meta：[Introducing Muse](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)、[Muse 評測](https://top5apps.ai/best-ai-apps/best-personal-ai-agents/muse/)、[Muse 在台灣](https://www.athene.com.tw/muse-chatgpt-dots-grok-bot-comparison/)
- Microsoft：[12 月功能整理](https://www.windowsmode.com/new-microsoft-copilot-features/)、[可選模型](https://www.aguidetocloud.com/blog/microsoft-365-copilot-december-2026-updates/)
- 中國產品：[使用人數](https://baoziinchina.com/chinese-ai-models-2026/)、[模型比較](https://geotoolbox.ai/blog/chinese-ai-models-compared)
- 台灣可用性：[風傳媒](https://www.storm.mg/lifestyle/11189879)、[四款比較](https://grenade.tw/blog/muse-vs-grok-bot-vs-dots-vs-claude-duet)
- 開發圈：[Stack Overflow 調查數字](https://ocdevel.com/mlg/mla-22)、[寫程式工具比較](https://digitalbydefault.ai/blog/ai-coding-agents-compared-2026)、[開發者抱怨整理](https://seifertcapital.com/insights/claude-code-vs-codex-developers-stopped-asking-which-one-wins/)
