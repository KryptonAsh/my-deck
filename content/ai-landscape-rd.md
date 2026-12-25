# 2026 年底，AI 能替研發部門做到哪裡

> 讀者：前瞻半導體研發主管。用過 Gemini 審文件、整理文獻，不寫程式。
> 目的：了解現況與能力邊界，不是採購建議。
> 資料整理日期：2026-12-25。本文件是主管版簡報的唯一內容來源。

## 1. 三個重點

1. **讀文字已經很強，讀數值還不行。** 最好的模型讀科學圖表的數值，正確率約三分之二。
2. **能獨立做的工作越來越長，但成功率要一起看。** 「40 小時」指的是做對一半。
3. **同業已經動手，多半是把 AI 接上既有工具。** 物理由 TCAD 和 EDA 負責，AI 負責跑流程，人負責核准。

## 2. 能力地圖

| 工作 | 現況 | 依據 |
|---|---|---|
| 摘要、改寫你提供的文件 | 可以交付，抽查即可 | 沉積與蝕刻論文圖競賽中，摘要與分類是表現較好的兩項 |
| 找文獻、寫綜述 | 可用，每筆引用要驗證 | 引用網址有 3%–13% 是捏造的 |
| 操作模擬軟體、跑參數 | 有成功案例，人要逐步核准 | TCAD 校準研究 |
| 從論文圖讀出數值 | 不可直接採用 | 正確率最高 67.6% |
| 判斷研究方向好不好 | 仍不如專家 | METR：沒有明確對錯的工作，判斷力較差 |

規律：**答案越容易檢查，AI 越可靠。**

## 3. 能獨立做多長的工作

研究機構 METR 的量法：找一批工作，記錄專家要花多久，再看 AI 能做對多長的工作。

| 時間 | 當時領先的模型 | 做對一半的工作長度 | 95% 信賴區間 |
|---|---|---|---|
| 2025 年 3 月 | Claude 3.7 Sonnet | 約 1 小時 | — |
| 2026 年 6 月 | GPT-5.6 Sol | 約 11 小時 | 5–40 小時 |
| 2026 年 11 月 | GPT-6 Astra | 約 40 小時 | 13–2,645 小時 |

讀這組數字要注意：
- 時間是「專家要花的時間」，不是 AI 跑的時間。
- 要求做對八成，長度就大幅縮短。在可驗證的題組中，GPT-6 Astra 從 27 小時降到 5.4 小時。
- 題目以軟體和機器學習為主，沒有半導體製程。各次測試的題組也不完全相同。
- 信賴區間非常寬，看趨勢就好，不要引用單一數字。

## 4. 讀科學圖表：懂原理，讀不準

MeasureTwin（2026 年 12 月預印本）：1,245 題，涵蓋 24 類化學與材料圖表，考輪廓、間距、峰值、曲線四種讀值。

| 模型 | 真實論文圖的讀值正確率 |
|---|---|
| GPT-6 Astra | 67.6% |
| Claude Opus 5.5 | 65.0% |
| 其餘九個模型 | 46.3%–63.2% |

- 每個模型都通過了原理測驗，問題出在讀圖，不在知識。
- **會被圖說帶著走：** 圖不變，只把圖說的親疏水結論寫反，GPT-5.6 Sol 讀出的接觸角就偏了 30.6 度。
- 非標準的晶格間距，會被拉向教科書上的常數。

對研發的意義：越是反常的數據，AI 越可能讀錯，而那往往是最重要的數據。

## 5. ALD／ALE 論文圖的實測

ICDAR 2026 競賽：205 篇原子層沉積與蝕刻論文，1,951 張圖。以下是各項第一名的成績。

| 任務 | 成績 | 指標 |
|---|---|---|
| 回答是非題 | 0.92 | F1 |
| 分辨是哪一種圖 | 0.81 | F1 |
| 列出圖中所有項目 | 0.09 | F1 |
| 回答一個具體數值或名稱 | 0.09 | 完全相符 |

- 滿分都是 1。
- 參賽系統以開源模型為主，不是各家最新旗艦，旗艦模型的成績可能更高。
- 結論和上一節一致：看得懂是什麼圖，讀不出精確的值。

## 6. 找文獻：引用會捏造

2026 年 4 月預印本，檢查 AI 附上的引用網址。捏造指網址從未存在過。

| 工具 | 捏造的引用網址 |
|---|---|
| Gemini 2.5 Pro 深度研究 | 13.3% |
| OpenAI 深度研究 | 3.5% |
| Gemini 2.5 Pro 加搜尋 | 4.8% |
| Claude 3.7 Sonnet 加搜尋 | 3.2% |

- 報告越長、引用越多，不代表越可靠。
- 測的是前幾代模型，現在的版本沒有同一套測試的數字。
- **有解法：** 讓 AI 用工具逐一檢查網址再修正，Gemini 2.5 Pro 的失效網址從 6.1% 降到 0.1%。
- 網址存在，不代表論文真的支持那句話。這一步還是要人看。

## 7. 你用過的 Gemini，其實有四種用法

| 用法 | 資料從哪來 | 適合 | 主要風險 |
|---|---|---|---|
| Gemini 對話 | 模型的記憶，加上網路搜尋 | 審文件、改寫、問概念 | 沒附出處時難以查證 |
| 深度研究 | 自己上網找幾十到上百個來源 | 陌生題目的初步綜述 | 引用可能捏造 |
| Gemini Notebook | 只看你上傳的資料 | 讀透一批指定的論文 | 沒上傳的它不知道 |
| Gemini 任務 | 你的信箱、文件和網路 | 每週固定追蹤某個題目 | 會自動執行，要設定核准 |

選擇方式：**已經有論文，用 Notebook；還不知道有哪些論文，用深度研究。**

## 8. Gemini Notebook

就是以前的 NotebookLM，2026 年 7 月 16 日改名。

- **運作方式：** 上傳論文，它根據這批論文回答，每句附上出處，點了就跳到原文。
- **容量：** 免費版每本 50 份資料，Pro 版 300 份。每份上限 50 萬字或 200 MB。
- **12 月 9 日起**可以完全關掉網路搜尋，確保答案只來自你的資料。
- **適合的問法：**
  - 這 30 篇裡，哪幾篇用了同一種前驅物？製程溫度各是多少？
  - 哪些論文的結論互相矛盾？
  - 把每篇的元件結構、關鍵指標、量測條件整理成表。
- **還是要自己看：** 圖裡的數值。表格先由它整理，數字回原圖核對。

## 9. 產品地圖

| 公司 | 旗艦模型 | 對話與長任務 | 主動助理 | 寫程式 |
|---|---|---|---|---|
| Google | Gemini 4 Carbon | Gemini | Gemini 任務 | Antigravity |
| OpenAI | GPT-6.3 Astra | ChatGPT | dots | Codex |
| Anthropic | Claude Fable 5.2、Opus 5.6 | Claude | Claude Duet | Claude Code |
| SpaceXSI（原 xAI） | Grok 4.7 | Grok | Grok Bot | Grok Build |
| Microsoft | 可選多家模型 | Microsoft 365 Copilot | — | GitHub Copilot |

- **對話與長任務：** 你給題目，它交成果。
- **主動助理：** 它自己盯進度，有事才找你。
- **寫程式：** 名稱容易誤會。它的本質是「能操作電腦、執行工具的 AI」，所以也能拿來跑模擬。

## 10. 半導體業正在做什麼

| 公司 | 做什麼 | 狀態 |
|---|---|---|
| 台積電 | AI Design Kit：把製程規則整理成 AI 能用的格式，搭配 EDA 工具 | 已公開展示，未公布上市時間與效益數字 |
| 三星 | 與 Mistral 合作，在自家機房跑客製模型，資料不出公司 | 2026 年 9 月宣布 |
| 三星 | 用 AI 篩選材料，開發時間從五年縮到兩年、實驗減少八成 | 是目標，不是成果 |
| Intel | 與 Google Cloud 擴大合作，導入 Gemini 企業版 | 2026 年 7 月宣布 |
| OpenAI | GPT-Ada：從規格產生 RISC-V 核心設計，吞吐量為參考設計的 5 倍 | 模擬結果，沒有晶片量測數據 |

共同點：先把內部知識整理成 AI 能讀的格式，再接上既有工具。

## 11. 案例：AI 做 TCAD 校準

2026 年 9 月預印本，三星贊助。元件是下閘極 IWO 氧化物電晶體。

**分工**
- **AI（GPT-5.5，透過 Codex 執行）：** 比對量測與模擬曲線、查手冊挑物理模型、改參數、重跑。
- **Sentaurus：** 計算元件物理。
- **人：** 訂規則、逐次核准每個更新、判斷物理上合不合理。

**結果**
- 綜合誤差從 2.589 降到 0.181，經過五次核准的更新。
- 沒參與校準的汲極偏壓條件：Vth 最大誤差 36.1 mV。
- 沒參與校準的通道長度（2 µm）：Vth 最大誤差 46.2 mV。

**論文沒有證明的事**
- 沒有和專家比較花費時間。
- 只有一種元件結構、一批製程。
- 校準出來的參數是等效值，不是真正的缺陷密度。

## 12. 機密資料放哪裡

| 方式 | 資料會怎樣 | 適合放 |
|---|---|---|
| 個人版 Gemini | 部分對話會由人工審閱，也可能用來改進模型。Google 提醒不要輸入機密 | 已公開的論文 |
| Gemini Notebook | 上傳內容不會人工審閱，也不會用來訓練。但從 Gemini 使用時，適用 Gemini 的條款 | 已公開的論文 |
| 企業版 Google Workspace | 未經許可，不會人工審閱，也不會用來訓練公司以外的模型 | 依公司資安規定 |
| 裝在自家機房 | 資料留在公司內 | 製程與元件資料的主要選項 |

自家機房的選擇：
- Google 的 Gemini 從 2025 年 8 月起可以離線部署。
- Claude 和 OpenAI 的模型從 2026 年 12 月起，可以透過 AWS 裝在客戶機房。
- 開放權重模型（例如 Qwen、DeepSeek）可以自己架設，維運也要自己來。

## 13. 帶走的三件事

1. **讓它讀文字，數值自己讀。** 尤其是和預期不符的數據。
2. **已有論文就用 Notebook。** 每個結論點回原文確認。
3. **看到 AI 的漂亮數字，先問三件事：** 成功率多少、是量測還是模擬、人做了哪一段。

## 資料來源

- 讀圖：[MeasureTwin（arXiv 2612.32751）](https://arxiv.org/html/2612.32751)、[ICDAR 2026 ALD/E 競賽（arXiv 2607.26848）](https://arxiv.org/html/2607.26848v1)
- 引用：[Reference Hallucinations（arXiv 2604.03173）](https://arxiv.org/html/2604.03173v1)
- 工作長度：[METR 11 月更新整理](https://thediaryofai.com/research/metr-ai-time-horizons-doubling-update/)、[80% 成功率數字](https://o-mega.ai/articles/metr-time-horizons-2026-how-long-ai-agents-can-work-alone)、[GPT-5.6 Sol 數字](https://ai2027-tracker.com/)
- TCAD：[Agentic TCAD Calibration（arXiv 2609.12184）](https://arxiv.org/pdf/2609.12184)
- 半導體業：[台積電 ADK](https://www.tomshardware.com/tech-industry/semiconductors/tsmc-gives-a-sneap-peak-at-ai-design-kit-agentic-ai-with-foundry-expertise)、[GPT-Ada 與三星 Mistral](https://techwireasia.com/2026/12/openai-gpt-ada-ai-assisted-chip-design/)、[三星材料目標](https://aibriefing.dev/story/44cf0e170423/)、[Intel 與 Google Cloud](https://amiko.consulting/en/july-13-18-2026-summary-of-major-global-ai-news-implications-for-the-manufacturing-industry/)
- Gemini Notebook：[改名與功能](https://madrobot.blog/2026/12/21/what-is-gemini-notebook-notebooklm/)、[容量](https://hyperresearch.ai/guides/notebooklm-limits)
- 資料條款：[Gemini 個人版](https://support.google.com/gemini/answer/13594961?authuser=5)、[Gemini Notebook](https://support.google.com/gemininotebook/answer/17004255)、[Google Workspace](https://knowledge.workspace.google.com/admin/gemini/generative-ai-in-google-workspace-privacy-hub)
- 自家機房：[比較](https://iotdigitaltwinplm.com/aws-ai-factories-explained-claude-and-openai-models-on-premises-sovereign-ai-2026/)、[Claude 與 OpenAI](https://vdf.ai/blog/aws-ai-factories-claude-openai-on-premises/)
- 產品與模型：沿用 `content/ai-products.md` 的來源
