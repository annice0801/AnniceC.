// 作品集的專案資料：首頁卡片、案例頁、/api/projects 都從這裡讀取
// 內容依三個角度整理：專案管理（時程、範疇、風險）、產品（問題、使用者、決策）、工程（架構、實作重點）
// period 為 v1.0 MVP 的開發期間；上線後的迭代列在 maintenance
// projects 依產品類型排序：B2B 與職場 SaaS 在前，生活類在後

// 篩選標籤以特定產業切分；id 沿用舊值，已分享出去的 ?d= 連結仍然有效
export type Domain = "panel" | "fintech" | "b2b" | "ai";
export const domains: { id: Domain; label: string }[] = [
  { id: "panel", label: "Panel PC 展示頁" },
  { id: "fintech", label: "金融／ETF 工具拆解" },
  { id: "b2b", label: "B2B 品牌／流程診斷" },
  { id: "ai", label: "應用小工具" },
];

export type Shot = {
  src: string;
  title: string;
  caption: string;
  device?: "desktop" | "mobile";
};

// kind = "maintenance" 表示上線後的維護與功能擴充
export type Milestone = { date: string; phase: string; detail: string; kind?: "maintenance" };
export type Risk = { risk: string; response: string };
export type Decision = { title: string; why: string };
export type Layer = { name: string; detail: string };
export type Issue = {
  title: string;
  situation: string;
  cause: string;
  fix: string;
  result: string;
  phase?: "製作期" | "維護期";
};

// 架構圖：由左到右三欄（使用者端 → 伺服器 → 外部服務與資料）
export type ArchColumn = { title: string; nodes: { name: string; note?: string }[] };

export type Project = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  status: "上線中" | "開發中";
  url?: string;
  repo?: string;
  // 開始製作的日期（排序用）
  startedAt: string;
  // 製作期：從開始到第一版上線
  period: string;
  // 迭代里程碑，例如「v1.0 MVP 上線 → v1.1 優化」
  release: string;
  maintenance?: { period: string; summary: string };
  // 作品頁篩選用的領域標籤（可多選；空陣列只出現在「全部」）
  domains: Domain[];
  // 作品小卡：商業痛點 → 關鍵取捨（為什麼砍功能／改架構）→ 實作結果與防呆
  tradeoff: { pain: string; choice: string; result: string };
  role: string[];
  stack: string[];
  // 每個專案的代表色，用在案例頁的標籤與重點線條
  accent: string;
  cover: string;
  stats: { value: string; label: string }[];
  shots: Shot[];
  // 後台截圖（使用測試資料庫與假資料拍攝）
  adminShots: Shot[];
  // STAR：情境、任務、行動、結果
  star: { situation: string; task: string; action: string; result: string };
  // 技術積木：連線、展示、邏輯、記憶
  blocks: { api: string; ui: string; logic: string; memory: string };
  arch: ArchColumn[];
  // 首頁雙視角卡片：PM 視角與工程師視角（範疇與時程直接取自 pm 欄位）
  lens: {
    insight: string;
    roi: string[];
    api: string;
    tools: string;
    state: string;
    edges: string[];
  };
  security: Decision[];
  performance: Decision[];
  pm: {
    timeline: Milestone[];
    scopeIn: string[];
    scopeOut: string[];
    risks: Risk[];
  };
  product: {
    problem: string;
    users: string[];
    goals: string[];
    decisions: Decision[];
  };
  engineering: {
    architecture: Layer[];
    highlights: Decision[];
  };
  issues: Issue[];
  next: string[];
};

const allProjects: Project[] = [
  {
    slug: "offermate",
    name: "OfferMate",
    category: "AI 求職工具",
    tagline: "先搜尋真實面經再出題的 AI 模擬面試，結束後開立面試診斷書。",
    summary:
      "準備面試時，多數人會背題庫或找朋友對練。題庫跟目標公司對不上，朋友也很難給出具體分數。OfferMate 讓使用者輸入產業、公司與職缺描述，系統先上網搜尋這家公司的面試經驗，再安排一位對應產業的面試官逐題提問、追問。每題當下給分數、指出問題並示範改寫，最後一題是反問環節，結束後開立一份六大能力的診斷書，可以下載成 PDF 或圖片。",
    status: "上線中",
    url: "https://offermate-wine.vercel.app",
    repo: "https://github.com/annice0801/offermate",
    startedAt: "2026-09-23",
    period: "2026/09/23 – 2026/09/24",
    release: "v1.0 MVP 上線 → v1.1 Google 登入與營運後台",
    domains: ["ai"],
    tradeoff: {
      pain: "通用題庫對不上目標公司，練完也沒有人給出具體分數與改法。",
      choice: "砍掉帳密註冊與金流，只留 Google 登入；先記錄每場的 token 成本當作訂價依據。「需要登入才能面試」做成後台開關、預設關閉，先降低試用門檻。",
      result: "搜不到面經時改用同產業資料出題，流程不中斷。開始前先驗證金鑰，401／429 錯誤轉成看得懂的提示；後台分成擁有者、管理員、唯讀客服三種角色。",
    },
    maintenance: {
      period: "2026/10/23 – 2026/10/28",
      summary: "上線一個月後回頭擴充：改為 Google 登入、加上會員與權限管理後台、用量與成本追蹤，並正式部署到 Vercel。",
    },
    role: ["產品規劃", "UI 設計", "全端開發", "部署維運"],
    stack: [
      "Next.js 16 App Router",
      "TypeScript",
      "Tailwind CSS",
      "OpenAI Responses API",
      "web_search",
      "MongoDB Atlas",
      "Mongoose",
      "Google OAuth",
      "JWT（jose）",
      "Vercel",
    ],
    accent: "#0f8f86",
    cover: "/shots/offermate-home.png",
    stats: [
      { value: "3", label: "種後台角色" },
      { value: "8,900", label: "行 TypeScript" },
      { value: "3", label: "階段面試流程" },
      { value: "6", label: "項能力評分" },
    ],
    shots: [
      {
        src: "/shots/offermate-home.png",
        title: "首頁",
        caption: "首屏直接放一段面試對話與即時評分，讓第一次來的人在 5 秒內看懂產品在做什麼。",
      },
      {
        src: "/shots/offermate-interview.png",
        title: "面試設定",
        caption: "沒有現成 JD 的人可以點範本一鍵帶入；題數用時間標示（8 題約 15 分鐘），因為使用者在意的是要花多久。",
      },
      {
        src: "/shots/offermate-report.png",
        title: "面試戰力診斷書",
        caption: "六角雷達圖對應六項能力，下方有反問環節評語、改進建議與附日期的行動計畫，可存成 PDF 或 PNG。",
      },
      {
        src: "/shots/offermate-blog.png",
        title: "職涯專欄",
        caption: "5 篇面試準備文章，負責帶搜尋流量，也讓還沒準備好面試的人有東西可以看。",
      },
      {
        src: "/shots/offermate-mobile.png",
        title: "手機版",
        caption: "手機版頁首只留金鑰、登入與選單，「開始模擬面試」收進選單；首頁的大按鈕直接帶到面試設定。",
        device: "mobile",
      },
    ],
    adminShots: [
      { src: "/shots/offermate-admin-home.png", title: "後台總覽", caption: "活躍會員、模擬場數、估算成本、AI 錯誤率與上一期比較；使用深度用漏斗呈現從開始面試到下載診斷書的流失。" },
      { src: "/shots/offermate-admin-users.png", title: "會員管理", caption: "依等級、權限、狀態篩選，每位會員的練習次數、使用時間、token 與成本一目了然，可匯出 CSV。" },
      { src: "/shots/offermate-admin-audit.png", title: "操作紀錄", caption: "後台每一次修改都記錄操作者、對象與前後差異，方便追查。" },
      { src: "/shots/offermate-admin-settings.png", title: "系統設定", caption: "「需要登入才能面試」開關與各模型的價格表；改價格只影響之後的成本估算，不回溯舊紀錄。" },
    ],
    star: {
      situation: "求職者準備面試多半靠通用題庫，題目跟目標公司對不上，也沒有人能給具體分數與改法。",
      task: "用最短的時間做出可用的第一版：依公司出題、逐題評分、結束後給一份能帶走的診斷書，並控制 AI 成本不由平台負擔。",
      action: "出題前先用 web_search 搜尋公司面經，搜尋失敗就改用同產業資料；評分用結構化輸出拆成六項能力；採用使用者自備金鑰（BYOK），金鑰不經過資料庫。",
      result: "v1.0 MVP 上線，任何公司名稱都能開始面試。上線一個月後的 v1.1 補上 Google 登入、三種角色的後台與每位會員的 token 成本統計，作為之後訂價的依據。",
    },
    blocks: {
      api: "OpenAI Responses API（web_search 工具）、Google OAuth、自建 /api/interview 與 /api/admin",
      ui: "Tailwind CSS、Lucide 圖示、手寫 SVG 雷達圖與統計圖",
      logic: "Next.js 16 App Router、Route Handlers、jose 簽發 JWT",
      memory: "MongoDB Atlas（會員、用量事件、操作紀錄）、瀏覽器 localStorage（使用者金鑰）；面試對話只保存在頁面狀態，伺服器不存回答內容",
    },
    arch: [
      { title: "使用者端", nodes: [{ name: "React 介面", note: "設定 → 面試 → 診斷書" }, { name: "localStorage", note: "只存使用者的 OpenAI 金鑰" }] },
      { title: "Next.js on Vercel", nodes: [{ name: "/api/interview", note: "金鑰由標頭帶入，用完即丟" }, { name: "/api/admin/*", note: "401／403 權限檢查" }, { name: "/api/auth/google", note: "HTTP-only JWT" }] },
      { title: "外部服務與資料", nodes: [{ name: "OpenAI + web_search" }, { name: "MongoDB Atlas" }, { name: "Google OAuth" }] },
    ],
    security: [
      { title: "金鑰不落地", why: "使用者的 OpenAI 金鑰只存在自己瀏覽器的 localStorage，每次請求用 X-OpenAI-Key 標頭送出，伺服器呼叫完就丟掉，不寫入資料庫也不寫進日誌。" },
      { title: "API 驗證", why: "未登入一律回 401，角色不足回 403；support 角色只能看不能改，擁有者帳號不能被降級或停權。" },
      { title: "登入憑證", why: "JWT 放在 HTTP-only、SameSite=Lax 的 cookie，前端程式讀不到；JWT 內只放 userId，不放 Email 等個資。" },
      { title: "可追溯", why: "後台每一次修改都寫入操作紀錄（誰、改了誰、改了什麼）；正式與本機環境使用不同的簽章金鑰。" },
    ],
    performance: [
      { title: "統計在資料庫端計算", why: "後台的趨勢、漏斗與排行用 MongoDB aggregate 一次算完，不把原始事件全部拉回伺服器。" },
      { title: "圖表不載入套件", why: "雷達圖與統計圖手寫 SVG，頁面不多背一個圖表函式庫。" },
      { title: "等待時間的體感", why: "搜尋要 20 到 60 秒，載入畫面逐步顯示正在做的事，降低中途離開。" },
    ],
    lens: {
      insight: "求職者缺的不是題庫，而是「這家公司會怎麼問、我哪裡要改」。",
      roi: [
        "痛點：通用題庫對不上目標公司，也沒有人給出具體分數與改法",
        "驗證指標：「開始 → 完成 → 下載診斷書」漏斗與 AI 錯誤率，每場成本作為訂價依據",
        "實測調整：小公司搜不到面經時改用同產業資料出題、流程不中斷；等待畫面改為逐步顯示進度",
      ],
      api: "OpenAI Responses API，金鑰由 X-OpenAI-Key 標頭帶入、用完即丟；輸出用 json_schema strict 模式",
      tools: "OpenAI 內建 web_search 工具：模型自行決定搜尋關鍵字找面經（未使用 MCP）",
      state: "setup → interview → report 三階段；對話保存在前端，每次請求帶上完整紀錄，伺服器不記住面試狀態",
      edges: ["web_search 失敗：改用同產業資料出題，流程不中斷", "401／429 轉成看得懂的提示，開始前先驗證金鑰"],
    },
    pm: {
      timeline: [
        { date: "09/23", phase: "需求定義", detail: "訂出三階段流程（設定、面試、診斷書）與 MVP 範圍，決定先採用使用者自備金鑰（BYOK）。" },
        { date: "09/24", phase: "MVP 完成", detail: "面試模擬、診斷書下載、職涯專欄 5 篇、品牌 icon，調整首頁區塊順序與導覽。" },
        { kind: "maintenance", date: "10/23", phase: "範疇調整", detail: "登入方式改為只用 Google，拿掉帳號密碼註冊。" },
        { kind: "maintenance", date: "10/27", phase: "環境整理", detail: "專案搬離 iCloud 同步資料夾，解決開發環境卡死的問題。" },
        { kind: "maintenance", date: "10/28", phase: "後台上線", detail: "會員角色、方案、停權、用量追蹤，正式部署到 Vercel，推上 main 自動部署。" },
      ],
      scopeIn: [
        "面試三階段流程與逐題評分",
        "使用者自備 OpenAI 金鑰（BYOK）",
        "診斷書下載（PDF／PNG）",
        "管理後台：角色、方案、用量與成本統計",
      ],
      scopeOut: [
        "語音面試：先保留音訊波形的視覺，等文字流程穩定再做",
        "金流與付費方案：先記錄每位會員的 token 成本，當作訂價依據",
        "帳號密碼登入與忘記密碼流程",
      ],
      risks: [
        { risk: "搜尋不到目標公司的面經，面試開不起來", response: "搜尋失敗時改用模型知識綜合同產業資料出題，流程不中斷。" },
        { risk: "搜尋加出題要 20 到 60 秒，使用者以為當機", response: "載入畫面逐步顯示正在做的事，每 5 秒前進一步。" },
        { risk: "AI 費用無法預估", response: "MVP 採 BYOK，後台同步記錄 token、預估成本與錯誤次數。" },
      ],
    },
    product: {
      problem:
        "面試準備的資料很多，大部分是通用題庫。使用者真正想知道的是三件事：這家公司會怎麼問、我答得好不好、哪裡要改。現有工具缺的是針對公司出的題目，以及一份可以照著改的回饋。",
      users: [
        "投遞上市櫃公司或外商職缺的轉職者",
        "第一次面試主管職，需要練回答深度的人",
        "沒有人可以對練的應屆畢業生",
      ],
      goals: [
        "15 分鐘內完成一場 8 題模擬",
        "每題都有分數與示範改寫，不只給「回答得不錯」",
        "診斷書可以帶走，下次面試前拿出來複習",
      ],
      decisions: [
        { title: "最後一題固定是反問環節", why: "面試官常用反問判斷候選人做了多少功課，多數練習工具卻不練這一段。" },
        { title: "登入只留 Google", why: "帳密註冊要處理驗證信與忘記密碼，對 MVP 成本太高，目標使用者幾乎都有 Google 帳號。" },
        { title: "「需要登入才能面試」做成後台開關，預設關閉", why: "先讓人不用註冊就能試，等需要控管用量時再打開。" },
        { title: "評分拆成六項能力", why: "總分只能告訴使用者好不好，六項分數才知道要先改哪裡。" },
      ],
    },
    engineering: {
      architecture: [
        { name: "前端", detail: "面試流程在同一頁用三階段狀態切換（設定、進行中、報告），避免換頁時遺失作答內容。" },
        { name: "AI", detail: "OpenAI Responses API，出題時開啟 web_search 工具，讓模型自行決定搜尋關鍵字。" },
        { name: "資料", detail: "MongoDB Atlas，會員、用量事件、系統設定、管理日誌分開存放；面試內容不存進資料庫，練習紀錄的資料表已定義、留待歷史紀錄功能使用。" },
        { name: "驗證", detail: "Google OAuth，JWT 放在 HTTP-only cookie；後台分 user、support（唯讀）、admin 三種角色。" },
        { name: "部署", detail: "Vercel，正式環境與本機使用不同的 JWT_SECRET，擁有者帳號不能被降級或停權。" },
      ],
      highlights: [
        { title: "診斷書兩種匯出", why: "PDF 走瀏覽器列印，用 @media print 只印出診斷書區塊；PNG 用 html-to-image 以 2 倍解析度輸出，並排除收合按鈕等不該出現的元素。" },
        { title: "圖表自己用 SVG 畫", why: "雷達圖、甜甜圈圖、趨勢圖都不依賴圖表套件，列印與匯出圖片時不會跑版。" },
        { title: "用量事件追蹤", why: "每次面試記錄 token、預估成本、耗時、錯誤與下載次數，後台能看每位會員的使用深度。" },
      ],
    },
    issues: [
      {
        title: "冷門公司搜尋不到資料，面試開不起來",
        situation: "新創或規模較小的公司在網路上幾乎沒有面經，搜尋回傳空結果，有時工具本身直接報錯。",
        cause: "原本的流程把「搜尋成功」當成出題的前提。",
        fix: "搜尋改成加分項。失敗時退回用模型本身的知識，綜合同產業、同類型公司的資料出題，設定頁也寫清楚這個規則。",
        result: "任何公司名稱都能開始面試，不會卡在第一步。",
      },
      {
        title: "等待太久，使用者以為當機",
        situation: "搜尋加出題需要 20 到 60 秒，期間畫面沒有變化。",
        cause: "只有一個轉圈圖示，看不出系統在做什麼。",
        fix: "載入畫面列出五個實際步驟（搜尋面經、閱讀分享、整理題型、比對 JD、安排面試官），每 5 秒前進一步，停在最後一步不繞回開頭。",
        result: "等待時有進度感，也不會看起來像重新開始。",
      },
      {
        title: "加上後台後，正式環境建置失敗",
        situation: "本機正常，推上 Vercel 後 build 失敗。",
        cause: "這版 Next.js 已移除 export const dynamic；另外在 cookies() 外層用 try/catch 吞掉錯誤，會讓框架誤判頁面可以靜態產生。",
        fix: "後台頁面與 /api/auth/me 改用 await connection()，明確宣告每次請求都要重新渲染，並移除吞錯誤的寫法。",
        result: "建置通過，後台資料每次載入都是最新的。",
        phase: "維護期",
      },
      {
        title: "開發環境啟動卡住超過 5 分鐘",
        situation: "tsc 與 next dev 都沒有回應。",
        cause: "專案放在 iCloud 同步的桌面，約 30,000 個 node_modules 檔案被移到雲端，只剩佔位檔。",
        fix: "專案搬到不同步的 ~/Projects，重新安裝套件，桌面保留捷徑方便開啟。",
        result: "開發環境恢復正常，之後的新專案都直接建在 ~/Projects。",
        phase: "維護期",
      },
    ],
    next: [
      "依後台累積的 token 成本訂出付費方案",
      "語音面試",
      "診斷書歷史紀錄與分數變化曲線",
    ],
  },
  {
    slug: "taste-trace",
    name: "Taste-Trace",
    category: "生活風格 × AI 推薦",
    tagline: "依心情與天氣推薦料理，附在地替代食材、份量換算與合併採買清單。",
    summary:
      "「今晚吃什麼」是每天都要做的決定。食譜網站的資料很多，但得先知道自己想吃什麼才搜得到。Taste-Trace 反過來先問使用者現在的心情，或讀取當地天氣，推薦三道菜。每道菜附依人數換算好的份量、當地買得到的替代食材，多道菜的食材可以合併成一張採買清單。網站另外整理了當季蔬果，以及豬、牛、雞、鴨、鵝、羊的部位圖解，支援繁中、英文、日文。",
    status: "上線中",
    url: "https://taste-trace.vercel.app",
    repo: "https://github.com/annice0801/taste-trace",
    startedAt: "2026-10-08",
    period: "2026/10/08 – 2026/10/13",
    release: "v1.0 三語系 MVP 上線 → v1.1 內容授權、分權後台與 MCP",
    domains: ["ai"],
    tradeoff: {
      pain: "不知道今天想吃什麼，國外食譜的食材在台灣買不到，份量還要自己換算。",
      choice: "推薦固定三道，因為選項太多反而難決定。不做社群互動、外送電商與營養計算，資源集中在在地替代食材與份量換算。",
      result: "食材照片常配錯，改用同種食材的條目圖並附上授權；部位圖在手機上難點，重畫並放大點擊範圍；肉品部位並列超市與肉攤的台灣叫法。",
    },
    maintenance: {
      period: "2026/10/14 – 2026/10/20",
      summary: "上線後擴充內容與營運工具：食材照片自動補圖與授權標示、後台上傳照片、管理員分權限、肉品部位圖解，以及正式環境的設定容錯與穩定性修正。",
    },
    role: ["產品規劃", "內容架構", "UI 設計", "全端開發", "後台營運設計"],
    stack: [
      "Next.js 16 App Router",
      "TypeScript",
      "Tailwind CSS",
      "next-intl",
      "OpenAI Structured Outputs",
      "Zod",
      "MongoDB",
      "Better Auth",
      "Vercel Blob",
      "Vercel",
    ],
    accent: "#a0522d",
    cover: "/shots/taste-home.png",
    stats: [
      { value: "5", label: "個 MCP 唯讀工具" },
      { value: "15,500", label: "行 TypeScript" },
      { value: "3", label: "種語言" },
      { value: "8", label: "個後台模組" },
    ],
    shots: [
      {
        src: "/shots/taste-home.png",
        title: "首頁",
        caption: "右側卡片示範一次推薦結果（微雨 18°C，想被療癒的晚上），比文字說明更快讓人懂。",
      },
      {
        src: "/shots/taste-cuts.png",
        title: "肉品部位圖解",
        caption: "點部位就能看到台灣的叫法、賣場與肉商的標示名稱、油脂與軟嫩程度，以及每種煮法該切多厚、煮多久。",
      },
      {
        src: "/shots/taste-produce.png",
        title: "當季蔬果",
        caption: "依所在地區整理盛產月份、產地、挑選方法與吃法，出國旅行時換個地點也能用。",
      },
      {
        src: "/shots/taste-chefs.png",
        title: "功能說明",
        caption: "份量換算、合併採買清單、在地替代食材、收藏、作品集、自帶金鑰，六項功能各用一句話說完。",
      },
      {
        src: "/shots/taste-explore.png",
        title: "探索食譜",
        caption: "依國家、料理類型與名廚靈感分類瀏覽。",
      },
      {
        src: "/shots/taste-mobile.png",
        title: "手機版",
        caption: "手機版先放標題與「開始使用」按鈕，照片牆排在後面。",
        device: "mobile",
      },
    ],
    adminShots: [
      { src: "/shots/taste-admin-home.png", title: "後台總覽", caption: "使用者、食譜、收藏、24 小時推薦次數與未處理錯誤；右側列出最近的管理操作。" },
      { src: "/shots/taste-admin-metrics.png", title: "使用統計", caption: "每日推薦次數、熱門國家與料理類型的查詢與收藏比，作為首頁策展的依據。瀏覽事件採匿名統計。" },
      { src: "/shots/taste-admin-users.png", title: "使用者管理", caption: "可搜尋、停權；停權後立即登出所有裝置，也無法再登入。管理員帳號不能被停權。" },
      { src: "/shots/taste-admin-admins.png", title: "管理員與權限", caption: "依功能勾選權限，沒勾選的功能看不到，也無法直接用網址或 API 操作。" },
      { src: "/shots/taste-admin-logs.png", title: "錯誤日誌", caption: "伺服器錯誤依來源分類，金鑰與 token 自動遮蔽；處理完標記為已處理。" },
    ],
    star: {
      situation: "使用者卡在「不知道今天想吃什麼」，而且食譜的食材在台灣買不到、份量也要自己換算。",
      task: "做一個從心情或天氣出發的推薦工具，附在地替代食材、份量換算與合併採買清單，並支援三種語言；同時要控制 AI 成本與照片版權。",
      action: "推薦用 Structured Outputs 搭配 Zod 驗證；做法第一次產生後存進資料庫全站共用；照片只用有授權的來源並標示作者；後台提供 Prompt 版本、錯誤日誌、照片與權限管理。",
      result: "v1.0 三語系 MVP 上線。v1.1 補齊 127 種食材照片的授權標示、肉品部位圖解與管理員分權限，後台 8 個模組讓內容與營運不必改程式。",
    },
    blocks: {
      api: "OpenAI Structured Outputs、Open-Meteo 天氣、Wikimedia Commons、Unsplash、Google 登入（Better Auth）；對外提供 MCP 端點 /api/mcp",
      ui: "Tailwind CSS、next-intl 三語系、捲動視差與紙張質感",
      logic: "Next.js 16 App Router、proxy.ts 語系導向、Zod 驗證",
      memory: "MongoDB（食譜、收藏、Prompt 版本、日誌）、Vercel Blob（圖片）、資料庫快取 AI 產生的做法",
    },
    arch: [
      { title: "使用者端", nodes: [{ name: "三語系介面", note: "繁中／英文／日文" }, { name: "localStorage", note: "使用者自備的金鑰" }] },
      { title: "Next.js on Vercel", nodes: [{ name: "proxy.ts", note: "依語言導向" }, { name: "/api/recommend、/api/recipe-detail", note: "先查資料庫，沒有才呼叫 AI" }, { name: "/api/admin/*", note: "依功能檢查權限" }, { name: "/api/mcp", note: "MCP 伺服器，5 個唯讀工具" }] },
      { title: "外部服務與資料", nodes: [{ name: "OpenAI" }, { name: "MongoDB" }, { name: "Vercel Blob" }, { name: "Open-Meteo、Wikimedia" }] },
    ],
    security: [
      { title: "金鑰不落地", why: "使用者自備的 OpenAI 金鑰只存在瀏覽器，透過標頭送出，伺服器不保存。" },
      { title: "API 驗證", why: "收藏、作品等個人功能未登入回 401；後台操作沒有該項權限回 403，頁面與 API 用同一份權限表檢查。" },
      { title: "日誌不留機敏資料", why: "錯誤日誌寫入前自動遮蔽金鑰與 token，補充資料不含個資。" },
      { title: "帳號與上傳", why: "停權的帳號無法建立新的登入，現有登入也立即失效；上傳圖片檢查檔頭，擋下改了副檔名的檔案。" },
    ],
    performance: [
      { title: "AI 結果快取", why: "做法只在第一次點開時產生，存進資料庫後所有人共用，同一道菜不會重複付費。" },
      { title: "照片只找一次", why: "每種食材全站只搜尋一次照片並記錄檢查時間，之後直接讀資料庫。" },
      { title: "檔案與資料分離", why: "圖片放 Vercel Blob，資料庫只存網址與授權資訊，查詢保持輕量。" },
    ],
    lens: {
      insight: "使用者卡在「今天想吃什麼」，而且食材在台灣買不到、份量要自己換算。",
      roi: [
        "痛點：不知道今天想吃什麼，食材在台灣買不到、份量還要自己換算",
        "驗證指標：推薦點擊率、各標籤點擊率與新增收藏，作為首頁策展依據",
        "實測調整：食材照片常配錯，改用同種食材的條目圖並附授權；部位圖在手機上難點，重畫並放大點擊範圍",
      ],
      api: "OpenAI 搭配 Zod 結構化輸出；有使用者金鑰就用使用者的，沒有才用平台金鑰",
      tools: "提供 MCP 伺服器（/api/mcp）：搜尋食譜、份量換算、合併採買清單、蔬果挑選標準等 5 個唯讀工具，不呼叫 AI、不開放使用者資料；生成端用 Structured Outputs 約束格式",
      state: "做法與照片採「先查資料庫，沒有才產生」；照片記錄檢查時間，不重複搜尋",
      edges: ["Unsplash 回 429 時依 Retry-After 重試，最多 2 次", "讀取登入狀態失敗時後台仍可使用；上傳檢查檔頭，擋下偽裝副檔名"],
    },
    pm: {
      timeline: [
        { date: "10/08", phase: "專案建立", detail: "整理資料模型：食譜、收藏、作品、搜尋紀錄，以及後台需要的日誌與稽核。" },
        { date: "10/13", phase: "主體完成", detail: "心情與天氣推薦、名廚靈感類別、三語系、管理後台；同日加入飲品與調酒類別，以及首頁捲動動態。" },
        { kind: "maintenance", date: "10/14", phase: "內容與營運", detail: "食材照片自動補圖並標示授權、後台自行上傳照片、管理員依功能分權限、肉品部位圖解。" },
        { kind: "maintenance", date: "10/14", phase: "上線修正", detail: "Vercel 環境變數的格式容錯（登入網址、Blob token、管理員名單）。" },
        { kind: "maintenance", date: "10/20", phase: "穩定性", detail: "讀取登入狀態失敗時，後台頁面維持可用，不再整頁錯誤。" },
        { kind: "maintenance", date: "10/29", phase: "MCP 與挑選標準", detail: "新增唯讀 MCP 伺服器，讓 Claude 等 AI 助理查詢食譜；當季蔬果加上依感官與目的整理的挑選標準；修正份量換算時括號內重量不會跟著換算。" },
      ],
      scopeIn: [
        "心情與天氣推薦、名廚靈感料理",
        "份量換算、合併採買清單、在地替代食材",
        "當季蔬果、肉品部位圖解",
        "後台：照片、Prompt 版本、錯誤日誌、指標、維護模式、管理員權限",
      ],
      scopeOut: [
        "留言、按讚等社群互動",
        "外送或電商串接",
        "營養成分計算",
      ],
      risks: [
        { risk: "每次產生做法都要花 AI 費用，結果也不一致", response: "做法第一次產生後存進資料庫，之後所有人讀同一份。" },
        { risk: "照片版權", response: "只用 Wikimedia 有授權的照片並標示作者與授權，也開放後台上傳自有照片。" },
        { risk: "以名廚為靈感的內容可能有肖像與著作權疑慮", response: "頭像全部原創插畫，頁面明確聲明不是本人食譜、也未經授權。" },
      ],
    },
    product: {
      problem:
        "使用者卡住的地方是「不知道想吃什麼」，不是「不知道怎麼煮」。另外兩個常見的卡點：食譜上的食材在台灣超市買不到，以及份量是 4 人份、家裡只有 2 個人。",
      users: [
        "下班後要決定晚餐的上班族",
        "想練廚藝、想知道做法背後原理的人",
        "出國旅行時想逛懂當地市場的人",
      ],
      goals: [
        "打開網站到看到推薦不超過三步",
        "份量與採買清單不需要使用者自己算",
        "照片與內容來源清楚，可以查證",
      ],
      decisions: [
        { title: "推薦固定三道", why: "選項太多反而難決定，三道剛好可以比較。" },
        { title: "每個類別配一位主廚角色", why: "辦桌阿嬤、京都料理長、托斯卡尼奶奶用各自的口吻說明推薦理由，推薦有個性，類別也比較好記。" },
        { title: "名廚類別拆成「原理」與「家庭版」", why: "先講梅納反應、乳化這些為什麼，再換成家用器材與在地食材，學得到東西也做得出來。" },
        { title: "肉品部位用台灣的叫法", why: "同一個部位在超市、肉攤、食譜上名字不一樣，所以把梅花、板腱、松阪豬和賣場、肉商的標示名稱並列。" },
        { title: "OpenAI 金鑰只存在使用者的瀏覽器", why: "讓重度使用者可以自備金鑰，平台不保管任何人的金鑰。" },
      ],
    },
    engineering: {
      architecture: [
        { name: "路由", detail: "[locale] 動態區段處理三種語言，proxy.ts 依語言導向；後台 /admin 不分語系。" },
        { name: "AI", detail: "OpenAI Structured Outputs 搭配 Zod schema。Structured Outputs 不支援選填欄位，可能沒有值的欄位一律改成 nullable。" },
        { name: "資料", detail: "Mongoose 12 個模型，包含 Prompt 版本、錯誤日誌、分析事件與後台稽核紀錄。" },
        { name: "檔案", detail: "圖片存在 Vercel Blob，資料庫只存網址與授權資訊；上傳時檢查檔頭，確認真的是 JPEG、PNG 或 WebP。" },
        { name: "權限", detail: "擁有者由環境變數指定，其他管理員依功能勾選權限，前後端共用同一份權限表。" },
      ],
      highlights: [
        { title: "份量解析器", why: "看得懂「1又1/2 大匙」「2-3 瓣」「半顆」。10 以下以 1/4 為單位用分數顯示；合併採買清單時同單位相加，「適量」「少許」保留並列。" },
        { title: "做法延遲產生並快取", why: "推薦時只產生概要，使用者點開某道菜才請 AI 產生做法，存進資料庫後所有人共用，控制成本。" },
        { title: "Prompt 版本管理", why: "推薦與做法的 Prompt 存在資料庫並保留每個版本，後台直接調整，不必重新部署。" },
      ],
    },
    issues: [
      {
        title: "照片跟菜對不上",
        situation: "早期用關鍵字找圖，常出現擺盤不同、甚至不是同一道菜的照片；食材的照片也會出現整盤料理。",
        cause: "關鍵字搜尋只比對文字，無法判斷照片內容。",
        fix: "食材與當季蔬果只用「食材本身」的照片，改用 Wikipedia 條目的首圖並比對是否為同一種食材，附上作者與授權連結。後台加上一鍵補圖與手動上傳。",
        result: "每張照片都查得到來源，對不上的可以在後台直接替換。",
        phase: "維護期",
      },
      {
        title: "正式環境的 Google 登入跳回 localhost",
        situation: "部署到 Vercel 後，登入完成會導向本機網址。",
        cause: "BETTER_AUTH_URL 沿用了本機設定。",
        fix: "偵測到設定指向 localhost 或不是合法網址時，改用 Vercel 提供的網址；這個設定錯誤也不再讓建置失敗。",
        result: "同一份程式在本機與正式環境都能登入。",
        phase: "製作期",
      },
      {
        title: "環境變數帶了引號，上傳與管理員判斷失敗",
        situation: "圖片上傳失敗，部分管理員進不了後台。",
        cause: "在 Vercel 後台貼上 BLOB token 與 ADMIN_EMAILS 時多了引號和空白。",
        fix: "讀取環境變數時統一去除引號與空白。",
        result: "設定時的小失誤不會再造成功能失效。",
        phase: "維護期",
      },
      {
        title: "部位圖在手機上看不清楚",
        situation: "整張圖等比例縮小後，部位名稱擠在一起，很難點到。",
        cause: "原本只畫大分切，一個區塊放太多名稱。",
        fix: "豬、雞、羊的部位再細分，牛肉依台灣的分切方式重畫，肩胛拆成嫩肩、板腱、肩胛眼；調整手機版字級與點擊範圍。",
        result: "手機上可以直接點部位看說明。",
        phase: "維護期",
      },
      {
        title: "後台的確認詞太難輸入",
        situation: "刪除資料、開啟維護模式前要輸入確認詞，在手機上常打錯。",
        cause: "確認詞是一整句話。",
        fix: "改成簡短、容易輸入的確認詞，保留防呆但降低操作負擔。",
        result: "危險操作仍需確認，但不會因為打錯字卡住。",
        phase: "維護期",
      },
    ],
    next: [
      "依所在地區自動切換替代食材",
      "推薦結果參考使用者的收藏偏好",
      "作品集加入互動功能",
    ],
  },
  {
    slug: "collab-office",
    name: "CollabOffice",
    category: "多 Agent 協作系統",
    tagline: "一間由 AI 組成的公司：秘書、總經理、部門經理與員工分工處理交辦的事。",
    summary:
      "同時經營副業、投資與家庭事務時，事情會散落在很多地方。CollabOffice 把這些工作交給一個 AI 組織。使用者是老闆，底下有首席秘書與總經理兩位核心主管：總經理把目標拆成部門任務，部門經理分派給員工執行、審閱，再彙整成報告回給老闆。整個過程呈現在一層等角視角的辦公室裡，看得到每個人正在做什麼。",
    status: "開發中",
    startedAt: "2026-10-15",
    period: "2026/10/15 – 開發中",
    release: "v0.9 任務流程跑通 → v1.0 外部串接後開放試用",
    domains: ["ai", "b2b"],
    tradeoff: {
      pain: "AI 工具多半一問一答，使用者要自己拆解工作、追進度。",
      choice: "會議室只討論、不派工，派工權留在總經理。會議只帶最近 5 輪討論，列席主管同時發言；成果很長時只交接重點摘要，完整內容留在員工成果，壓低 token 用量與等待時間。",
      result: "審閱退回設有次數上限，最後一次會先提醒。測試資料曾自己觸發真實 AI 費用，因此補上任務鎖定，並把用量上限的錯誤寫清楚，才進入下一階段。",
    },
    role: ["產品構想", "組織與流程設計", "全端開發"],
    stack: [
      "Next.js 16 App Router",
      "TypeScript",
      "Tailwind CSS",
      "Claude API（Sonnet／Haiku）",
      "MongoDB",
      "Mongoose",
      "Better Auth",
      "Vercel Blob",
      "Zod",
    ],
    accent: "#3a5a8c",
    cover: "",
    stats: [
      { value: "5", label: "段任務狀態流程" },
      { value: "15,600", label: "行 TypeScript" },
      { value: "4", label: "種辦公室主題" },
    ],
    shots: [],
    adminShots: [],
    star: {
      situation: "AI 工具多半是一問一答，使用者要自己拆工作、追進度；同時處理副業、投資與家務時更容易漏掉。",
      task: "驗證「把組織結構套在 AI 上」是否可行：使用者只交代目標，由 AI 組織拆解、執行、審閱並回報。",
      action: "設計四層組織與任務狀態機，每一步存檔可接續；主管用 Sonnet、員工用 Haiku 分層控制成本；部門依會員問卷由 AI 產生。",
      result: "任務從交代到報告的完整流程已經跑通，會議室與會員問卷完成；開發中遇到的 API 費用問題補上了鎖定與清楚的錯誤提示。下一步串接 LINE 與 Google Calendar 後開放試用。",
    },
    blocks: {
      api: "Anthropic Claude API（Sonnet／Haiku）、Google 登入（Better Auth）",
      ui: "Tailwind CSS、等角視角辦公室、四種主題",
      logic: "Next.js 16 App Router、任務狀態機、Zod 驗證",
      memory: "MongoDB（任務、報告、會議、組織）、Vercel Blob（檔案）",
    },
    arch: [
      { title: "使用者端", nodes: [{ name: "辦公室畫面", note: "即時看到每個人的進度" }, { name: "會員問卷", note: "產生專屬部門" }] },
      { title: "Next.js 伺服器", nodes: [{ name: "任務引擎", note: "一次一步，存檔可接續" }, { name: "會議室", note: "主管平行發言" }, { name: "/api/*", note: "未登入回 401" }] },
      { title: "外部服務與資料", nodes: [{ name: "Claude Sonnet／Haiku" }, { name: "MongoDB" }, { name: "Vercel Blob" }] },
    ],
    security: [
      { title: "金鑰只在伺服器", why: "Claude API 金鑰放在伺服器環境變數，呼叫 AI 的模組標記為 server-only，不會被打包到前端。" },
      { title: "API 驗證", why: "所有 API 先確認登入，未登入回 401；部門、任務、檔案依會員分開存放。" },
      { title: "AI 不自行擴大範圍", why: "會議只討論不派工，修改目標與交辦工作都要老闆確認。" },
    ],
    performance: [
      { title: "模型分層", why: "需要判斷的主管用 Sonnet，執行工作的員工用較便宜的 Haiku，並記錄每次呼叫的 token。" },
      { title: "平行呼叫", why: "會議中多位主管同時發言，等待時間接近一次呼叫而不是累加。" },
      { title: "可接續的長流程", why: "每一步都存檔，中斷後從原處繼續，不必重跑前面已付費的步驟。" },
    ],
    lens: {
      insight: "AI 工具多半一問一答，使用者要自己拆工作、追進度。",
      roi: [
        "痛點：AI 工具多半一問一答，使用者要自己拆工作、追進度",
        "驗證指標：員工成果一次通過審閱的比例、每個總目標的 token 用量",
        "實測調整：測試資料觸發真實 AI 費用，補上任務鎖定與清楚的錯誤提示後才進入下一階段",
      ],
      api: "Claude Messages API；會議中多位主管平行呼叫，等待時間接近一次呼叫",
      tools: "Claude 伺服器端 web_search 工具，限制每次最多搜尋次數（未使用 MCP）",
      state: "任務 pending → planning → in_progress → reviewing → completed；工作 submitted 被退回時進入 revision 重做",
      edges: ["lockedUntil 鎖定，避免同一任務被重複執行", "審閱多次不合格時改由老闆決定：重做或結案；未完成問卷回 409"],
    },
    pm: {
      timeline: [
        { date: "10/15", phase: "架構定案", detail: "確定組織層級與模型分工：主管用 Sonnet、員工用 Haiku；通知先做 LINE、Email 備援；行事曆串 Google Calendar。" },
        { date: "10/15–10/18", phase: "任務引擎", detail: "總目標、總經理拆解、經理分派、員工執行、經理審閱、彙整報告，整條流程跑通。" },
        { date: "10/19", phase: "會員問卷", detail: "AI 依回答設計部門，辦公室主題用規則計分推薦，加上個人辦公桌頁面。" },
        { date: "10/19", phase: "成本控管", detail: "測試資料觸發真實 AI 呼叫、帳號達到用量上限，補上任務鎖定與清楚的錯誤訊息。" },
        { date: "下一階段", phase: "外部串接", detail: "LINE 通知、Google Calendar、定時任務，完成後部署開放試用。" },
      ],
      scopeIn: [
        "組織架構與任務引擎",
        "會議室：多位主管同時討論",
        "依會員需求產生的部門",
        "檔案存放與報告",
      ],
      scopeOut: [
        "圖像與語音生成，之後再評估",
        "高頻率排程：Vercel 免費方案的 Cron 次數有限，先確認額度再決定提醒頻率",
      ],
      risks: [
        { risk: "多個 Agent 串接，一個任務可能呼叫很多次 AI", response: "員工用較便宜的 Haiku，只有需要判斷的主管用 Sonnet；每次呼叫記錄 token 與搜尋次數。" },
        { risk: "長流程中途失敗，前面的成果白費", response: "引擎一次只推進一步並存檔，伺服器重啟後從中斷處接續。" },
        { risk: "AI 自行擴大任務範圍", response: "會議只討論不派工，修改目標與交辦都要老闆在畫面上確認。" },
      ],
    },
    product: {
      problem:
        "現在的 AI 工具大多是一問一答，使用者要自己拆解工作、記得追進度。真實的公司靠的是分工、審閱和回報。這個專案想驗證的是：把組織結構套在 AI 上，使用者能不能只交代目標，然後看報告。",
      users: [
        "同時處理副業、投資與家庭事務的個人",
        "想把重複性資料整理交出去的小團隊負責人",
      ],
      goals: [
        "使用者只交代目標，不需要自己拆步驟",
        "每一步看得到誰在做、做到哪裡",
        "每位會員的部門依自己的需求產生",
      ],
      decisions: [
        { title: "秘書與總經理同一職級", why: "生活、健康、行程找秘書，工作找總經理，兩位都能直接對話，避免所有事情擠在同一個入口。" },
        { title: "部門不寫死", why: "註冊後回答問卷，AI 依答案設計部門，使用者可以刪掉不需要的或重新產生。" },
        { title: "會議室只討論，不派工", why: "主管各自依背景發言、總經理做結論，要不要改目標由老闆決定。" },
        { title: "辦公室主題用規則計分", why: "在瀏覽器內即時算出結果，不花任何 AI 費用。" },
      ],
    },
    engineering: {
      architecture: [
        { name: "任務引擎", detail: "狀態機，每次推進一步（一次 AI 呼叫）並寫入資料庫，任務之間可以設定相依關係。" },
        { name: "Agent", detail: "總經理、部門經理、員工各有獨立的 Prompt 與人設：學經歷、專長、審查重點、說話風格。" },
        { name: "會議", detail: "列席主管平行呼叫，同一場會議保留前面的發言內容。" },
        { name: "資料", detail: "Mongoose 9 個模型：目標、任務、子任務結果、報告、會議、決策、活動紀錄、組織、辦公桌便條。" },
        { name: "檔案", detail: "Vercel Blob 存檔案，資料庫只存網址。" },
      ],
      highlights: [
        { title: "經理審閱與退回", why: "員工交出的結果由部門經理檢查，不合格就退回重做，最後才彙整成報告。" },
        { title: "任務相依", why: "用 dependsOn 標記前置任務，前一個部門完成後，下一個部門才開始。" },
        { title: "等角視角辦公室", why: "樓層有會議室、休息室、圖書室、遊戲室與花園；休息室裡有俄羅斯方塊和彈珠台小遊戲。" },
      ],
    },
    issues: [
      {
        title: "測試資料自己花掉 API 費用",
        situation: "建立測試資料後打開辦公室頁面，AI 開始執行任務並產生費用。",
        cause: "辦公室頁面會自動接續最新一筆未完成的任務，測試資料剛好符合條件。",
        fix: "測試資料的未完成任務一律設定鎖定時間；開發端的測試在花費 API 額度前先確認。",
        result: "之後的測試不再產生非預期費用。",
      },
      {
        title: "API 達到用量上限，畫面只顯示一般錯誤",
        situation: "聊天、任務、會議同時失敗，看不出原因。",
        cause: "用量上限的錯誤被當成一般錯誤處理。",
        fix: "辨識用量上限錯誤，畫面直接顯示「AI 用量已達上限」與恢復時間。",
        result: "使用者知道是額度問題，開發時也不會誤判成程式錯誤。",
      },
      {
        title: "開發套件的安全性警告",
        situation: "npm audit 回報 5 個 high 等級漏洞。",
        cause: "全部來自 ESLint 相關套件依賴的 braces，只在開發工具中使用，不會進正式環境。",
        fix: "評估後不使用 --force，因為會把 eslint-config-next 降回 14 版，風險比問題本身大；列入追蹤，等上游更新。",
        result: "保持開發工具版本一致，風險有紀錄可查。",
      },
    ],
    next: [
      "LINE Messaging API 通知，Email 備援",
      "Google Calendar 串接",
      "部署並開放試用",
    ],
  },
  {
    slug: "parenting-lab",
    name: "Parenting Lab",
    category: "品牌官網 × 互動教具",
    tagline: "給 3–6 歲孩子家長的資源網站，含 coding 小遊戲與 3D 蒙特梭利教具。",
    summary:
      "家長要在大量的育兒資訊、玩具與課程裡挑出適合孩子的，很花時間。Parenting Lab 是一個品牌官網：整理 3 到 6 歲的發展文章，並把兩個原本獨立的小作品整合進來，一個是讓孩子排方向方塊的「小狗回家」coding 遊戲，一個是可以旋轉、拖曳的 3D 二項式積木。",
    status: "上線中",
    url: "https://parenting-lab.vercel.app",
    repo: "https://github.com/annice0801/parenting_lab",
    startedAt: "2026-09-17",
    period: "2026/09/17 – 2026/09/24",
    release: "v1.0 品牌官網上線 → v1.1 家長幫手",
    domains: ["ai"],
    tradeoff: {
      pain: "育兒資訊與教具太多，家長缺的是有人幫忙篩選。",
      choice: "不做會員、金流與後端資料庫，暱稱只存在瀏覽器。coding 遊戲用方向方塊，因為 3–6 歲的孩子多半還不識字。",
      result: "手機上視差效果會掉格，改成手機與「減少動態效果」設定下維持靜止；無痕模式讀不到瀏覽器儲存時，網站仍可正常瀏覽。",
    },
    maintenance: {
      period: "2026/11/09 – 2026/11/09",
      summary: "上線後新增家長幫手區：依 3–4、4–5、5–6 歲推薦節奏慢、內容正向的卡通與電影並附推薦集數，加上睡前聊天題目與抽卡；專案移出 iCloud 同步資料夾。",
    },
    role: ["品牌與內容規劃", "UI 設計", "前端開發"],
    stack: ["Next.js 16 App Router", "TypeScript", "Tailwind CSS", "Three.js", "Vercel"],
    accent: "#b5764f",
    cover: "/shots/lab-home.png",
    stats: [
      { value: "3–6", label: "歲適用年齡" },
      { value: "2", label: "個互動作品" },
      { value: "7", label: "個遊戲關卡" },
      { value: "4", label: "篇發展文章" },
    ],
    shots: [
      {
        src: "/shots/lab-home.png",
        title: "首頁",
        caption: "首屏用真實的親子照片與一句定位說明品牌，頁首用訪客的暱稱打招呼。",
      },
      {
        src: "/shots/lab-philosophy.png",
        title: "品牌理念",
        caption: "六張卡片說明選品原則，每張一句話，讓家長快速判斷理念合不合。",
      },
      {
        src: "/shots/lab-game.png",
        title: "小狗回家大冒險",
        caption: "把方向方塊排好再按出發，學順序與路徑規劃；關卡從 4×4 到 10×10，也能用鍵盤即時操作。",
      },
      {
        src: "/shots/lab-cube.png",
        title: "二項式積木屋",
        caption: "把積木拖進立方體提示的位置，可以旋轉看角度。實體教具價格高，線上版讓家長先理解玩法。",
      },
      {
        src: "/shots/lab-blog.png",
        title: "幼兒發展文章",
        caption: "依年齡分成總覽與 3–4、4–5、5–6 歲，每篇附可以在家做的活動。",
      },
      {
        src: "/shots/lab-mobile.png",
        title: "手機版",
        caption: "手機版關閉視差，保留文字與按鈕的閱讀順序。",
        device: "mobile",
      },
    ],
    adminShots: [],
    star: {
      situation: "家長要在大量育兒資訊與教具中挑選，缺的是有人幫忙篩選；手上已有兩個獨立的小作品，但沒有一個能對外展示的品牌入口。",
      task: "做出品牌官網，整理發展文章，並把 coding 遊戲與 3D 教具整合進同一個網站。",
      action: "先用單檔 HTML 驗證兩個互動作品能玩，再搬進 Next.js；首頁拆成五個區塊元件；3D 教具用 iframe 隔離；視差在手機與減少動態設定下關閉。",
      result: "v1.0 部署上線，4 篇發展文章、2 個互動作品、7 個遊戲關卡，不需要下載就能在手機與電腦上使用。",
    },
    blocks: {
      api: "無後端 API，純前端網站",
      ui: "Tailwind CSS、自製視差與進場動畫",
      logic: "Next.js 16 App Router、Three.js（3D 教具）",
      memory: "瀏覽器 localStorage（暱稱、遊戲進度）",
    },
    arch: [
      { title: "使用者端", nodes: [{ name: "品牌官網與文章" }, { name: "coding 遊戲", note: "React state 驅動" }, { name: "3D 教具", note: "Three.js，iframe 隔離" }] },
      { title: "Vercel", nodes: [{ name: "靜態頁面託管" }] },
      { title: "瀏覽器儲存", nodes: [{ name: "localStorage", note: "暱稱、遊戲進度、訂閱名單" }] },
    ],
    security: [
      { title: "不收集個資", why: "沒有後端與資料庫，暱稱與遊戲進度只存在使用者自己的瀏覽器。" },
      { title: "容錯", why: "無痕模式或封鎖網站資料時，localStorage 讀寫失敗不影響瀏覽。" },
    ],
    performance: [
      { title: "動態效果分裝置", why: "視差只在桌機與平板開啟，手機與「減少動態效果」的使用者維持靜止。" },
      { title: "3D 獨立載入", why: "Three.js 只在教具頁的 iframe 內載入，不增加其他頁面的打包大小。" },
      { title: "動畫只播一次", why: "進場動畫用 Intersection Observer 觸發，播完就停止監聽。" },
    ],
    lens: {
      insight: "家長缺的是有人幫忙篩選育兒資訊與教具，而不是更多資訊。",
      roi: [
        "痛點：育兒資訊與教具太多，家長缺的是有人幫忙篩選",
        "驗證指標：coding 遊戲破關率（第 1 關到第 7 關）與訂閱數",
        "實測調整：手機上視差效果掉格，改為手機與減少動態設定下靜止；v1.1 加入依年齡篩選的影片與睡前話題",
      ],
      api: "沒有後端 API；靜態頁面部署在 Vercel",
      tools: "不使用 AI 工具呼叫；3D 教具用 Three.js，放在 iframe 內獨立載入",
      state: "coding 遊戲用 React state 管理關卡與指令佇列；進度存在 localStorage",
      edges: ["無痕模式讀寫 localStorage 失敗時仍可瀏覽", "手機與「減少動態效果」設定下關閉視差"],
    },
    pm: {
      timeline: [
        { date: "09/17", phase: "單檔試作", detail: "小狗回家遊戲與二項式積木先用單一 HTML 檔做出可玩版本。" },
        { date: "09/20", phase: "專案建立", detail: "建立 Next.js 專案，遊戲改寫成 React 頁面。" },
        { date: "09/21", phase: "品牌官網", detail: "首頁五個區塊、文章頁、3D 教具頁、訂閱表單。" },
        { date: "09/23", phase: "導覽", detail: "導覽列與手機選單，所有作品都能從首頁進入。" },
        { date: "09/24", phase: "上線", detail: "品牌 icon，部署到 Vercel。" },
        { kind: "maintenance", date: "11/09", phase: "家長幫手", detail: "依年齡推薦不影響發展的卡通與電影（附推薦集數與看完可以聊的問題），以及睡前聊天題目與抽卡。" },
      ],
      scopeIn: ["品牌官網與文章", "兩個互動作品", "訂閱名單（先存在瀏覽器）"],
      scopeOut: ["會員系統", "電商與金流", "後端資料庫"],
      risks: [
        { risk: "視差在手機上耗效能，也可能讓人暈眩", response: "手機與「減少動態效果」設定下停用視差。" },
        { risk: "3D 教具在部分裝置無法顯示", response: "WebGL 無法啟動時顯示替代訊息，不讓頁面空白。" },
        { risk: "瀏覽器封鎖儲存空間時功能出錯", response: "所有讀寫都有例外處理，讀不到就當作新訪客。" },
      ],
    },
    product: {
      problem:
        "家長缺的不是資訊，而是有人幫忙篩選。官網要先讓家長信任這個品牌，再把人帶到可以直接玩的互動內容。",
      users: ["3 到 6 歲孩子的家長", "幼教老師"],
      goals: ["首屏說清楚品牌在做什麼", "互動作品不需要下載就能玩", "手機上也好操作"],
      decisions: [
        { title: "進站先問暱稱", why: "之後頁首用暱稱打招呼，讓網站有被記住的感覺；只存在瀏覽器，不需要帳號。" },
        { title: "coding 遊戲用方向方塊", why: "3 到 6 歲的孩子多半還不識字，用箭頭與圖示學順序與路徑。" },
        { title: "積木做成可以旋轉的 3D", why: "家長在買實體教具之前，先在線上理解它的玩法與教學目的。" },
      ],
    },
    engineering: {
      architecture: [
        { name: "頁面", detail: "首頁拆成 Hero、About、Philosophy、MomentBanner、Subscribe 五個元件，共用 SiteProvider 管理暱稱。" },
        { name: "動態", detail: "視差與進場動畫自己寫，Intersection Observer 觸發，每個區塊只播放一次。" },
        { name: "3D", detail: "Three.js 寫在獨立頁面，用 iframe 嵌入，和主站的打包互不影響。" },
        { name: "儲存", detail: "暱稱、遊戲進度與訂閱名單存在 localStorage。" },
      ],
      highlights: [
        { title: "單檔 HTML 改寫成 React", why: "原本直接操作 DOM，搬進 React 後改成由 state 驅動畫面，關卡與棋盤大小變成資料。" },
        { title: "鍵盤與按鈕兩種操作", why: "電腦上用方向鍵，平板與手機用畫面按鈕。" },
      ],
    },
    issues: [
      {
        title: "視差效果在手機上的取捨",
        situation: "首頁有多張全幅照片，視差效果在手機上容易掉格，也可能讓對動態敏感的人不舒服。",
        cause: "手機的效能與螢幕尺寸跟桌機差很多，同一套效果不適合直接套用。",
        fix: "手機與開啟「減少動態效果」的使用者改為靜止；桌機與平板保留視差。",
        result: "手機捲動順暢，桌機保留景深效果。",
        phase: "製作期",
      },
      {
        title: "無痕模式下網站報錯",
        situation: "部分瀏覽器進站就出現錯誤。",
        cause: "封鎖網站資料時，讀寫 localStorage 會直接丟出例外。",
        fix: "所有讀寫包上例外處理，讀不到就當作新訪客。",
        result: "任何瀏覽設定下都能正常瀏覽。",
        phase: "製作期",
      },
    ],
    next: ["訂閱名單改存到後端", "更多蒙特梭利教具", "文章加上搜尋與分類"],
  },
  {
    slug: "blueprintflow",
    name: "Blueprintflow",
    category: "社區管理 × 3D 數位孿生",
    tagline: "把一棟大樓畫成 3D 線框模型，報修、會議、待辦、現場與公告都標在對應的樓層與位置上。",
    summary:
      "社區管理委員會與物業每天要處理報修、會議決議、廠商、預約與公告，資料散在紙本、LINE 群組與 Excel。Blueprintflow 以 3D 線框呈現 A／B 雙棟大樓，點進任一樓層就是依建案簡介描繪的平面圖，報修位置與會議提到的地點直接標在圖上。管理中心整合會議紀錄解析、待辦看板、時程甘特圖、年度法定檢測、組織架構與 SOP 流程圖；物業處理預約、訪客與班表；住戶在住戶專區報修與預約公設。作品集版本已移除建案名稱與地址，未核准的帳號登入後看到的是假名示範資料。",
    status: "上線中",
    url: "https://blueprintflow.vercel.app",
    repo: "https://github.com/annice0801/blueprintflow",
    startedAt: "2026-10-22",
    period: "2026/10/22 – 2026/10/30",
    release: "v1.0 社區管理平台上線 → v1.1 作品集化與資安強化",
    domains: ["b2b"],
    tradeoff: {
      pain: "報修地點、會議決議與負責人散在紙本、LINE 群組與 Excel，決議常到下次開會才發現沒人追。",
      choice: "砍掉門禁硬體串接與線上繳費，先只做紀錄；會議紀錄不用 AI 摘要，改用規則式解析：社區紀錄格式固定，結果可預期，也不產生 API 費用。",
      result: "以 3D 樓層當索引上線，權限做成「社區 × 身分 × 模組」表格，管理員可以自己調整。驗收時用未核准帳號實測，抓出可讀到真實資料的漏洞，改成由伺服器決定資料範圍的假名示範模式。",
    },
    maintenance: {
      period: "2026/11/10 – 2026/11/10",
      summary: "作品集化：移除建案名稱與地址並重寫 git 歷史、正式環境上線登入防護、未核准帳號改為假名示範模式、API 改用伺服器驗證的社區代號取資料，並修正手機版頁首、換上新的品牌圖示。",
    },
    role: ["需求訪談與流程設計", "資訊架構", "3D 與 UI 設計", "全端開發", "資安與部署"],
    stack: [
      "Next.js 16 App Router",
      "TypeScript",
      "Tailwind CSS",
      "React Three Fiber",
      "Three.js",
      "MongoDB",
      "Vercel Blob",
      "Google 登入（JWT）",
      "Tesseract.js OCR",
      "ExcelJS／docx",
    ],
    accent: "#1a8fb3",
    cover: "/shots/bf-3d.png",
    stats: [
      { value: "24", label: "支 API 套用資料範圍檢查" },
      { value: "22,500", label: "行 TypeScript" },
      { value: "18 × 5", label: "權限模組 × 身分" },
      { value: "11", label: "項年度檢測預設" },
    ],
    shots: [
      {
        src: "/shots/bf-overview.png",
        title: "管理中心總覽",
        caption: "未完成與逾期待辦、各單位與各角色的待辦狀態、每月完成數，一眼看出誰手上卡著什麼。畫面為假名示範資料。",
      },
      {
        src: "/shots/bf-todos.png",
        title: "待辦看板",
        caption: "會議紀錄解析出的待辦經確認後變成卡片，依未開始、進行中、待確認、已完成分欄，標示追蹤者與期限，逾期以紅框提示。",
      },
      {
        src: "/shots/bf-meetings.png",
        title: "會議紀錄",
        caption: "支援 .docx、.pdf（含掃描檔，以 OCR 辨識）與 .txt；解析民國日期、議題、決議與「請○○辦理」，找出提到的地點與待辦，也能依前次代辦產生下次議程。",
      },
      {
        src: "/shots/bf-sop.png",
        title: "SOP 流程圖",
        caption: "公共區域報修、漏水、電梯受困、颱風等事件的處理流程，節點標示負責角色與時限，點一下往下一步走。",
      },
      {
        src: "/shots/bf-org.png",
        title: "組織架構",
        caption: "從區分所有權人會議往下展開管委會、物業公司、建商與外包廠商，點單位看職責、出缺席與追蹤事項。",
      },
      {
        src: "/shots/bf-inspections.png",
        title: "年度檢測",
        caption: "依地方政府規定與建物規模預設 11 項法定檢查與建議保養，登記辦理日後自動推算下次期限，並排進時程與行事曆。",
      },
      {
        src: "/shots/bf-mobile.png",
        title: "手機版",
        caption: "手機只留品牌縮寫與頁面名稱，分頁列可以左右滑動，物業人員走動時也能查看待辦與總覽。",
        device: "mobile",
      },
    ],
    adminShots: [
      { src: "/shots/bf-admin-overview.png", title: "後台總覽", caption: "帳號、待核准申請、使用量與意見回報的摘要；後台依社區區分，跨社區比較只有系統擁有者看得到。" },
      { src: "/shots/bf-admin-usage.png", title: "使用統計", caption: "每次開啟頁面或切換分頁記一筆，統計各區域的使用次數與活躍帳號，評估哪些功能真的有人用。" },
      { src: "/shots/bf-admin-users.png", title: "帳號管理", caption: "核准加入申請、設定身分（社區管理員、物業、委員、廠商、住戶）與對應的組織職務或戶別。" },
      { src: "/shots/bf-admin-roles.png", title: "身分權限", caption: "每個身分對 18 個模組各有無、檢視、編輯三級，社區管理員可以自己調整，不必改程式。" },
      { src: "/shots/bf-admin-audit.png", title: "操作紀錄", caption: "所有寫入動作與查看住戶名冊都會記錄：誰、何時、做了什麼。" },
      { src: "/shots/bf-admin-feedback.png", title: "意見回報", caption: "使用者在任何頁面都能回報問題或建議，管理員回覆後回報者看得到處理狀態。" },
    ],
    star: {
      situation: "社區管委會與物業每天處理報修、會議決議、廠商與住戶預約，資料散在紙本、LINE 群組與 Excel；問題發生在哪一層、誰在追、何時要完成，往往要翻好幾個地方才知道。",
      task: "做一個以建築本身為索引的管理系統：每件事都對應到樓層與位置，會議決議能直接變成可追蹤的待辦，並依身分控制誰能看到住戶個資。",
      action: "用 React Three Fiber 畫出雙棟線框模型，樓層平面依建案簡介量測描繪；會議紀錄以規則解析（掃描檔先 OCR）抽出地點、待辦與追蹤者，確認後才存檔；情境範本讓「颱風」「第三方檢測」一次帶出各職責的待辦；權限依社區 × 身分 × 18 個模組設定，名冊與管理費只開放給授權身分。",
      result: "v1.0 上線並部署。v1.1 完成作品集化：移除建案名稱與地址、重寫公開 repo 的歷史、上線登入防護，並讓未核准的帳號只看到假名示範資料。",
    },
    blocks: {
      api: "Google Identity Services 登入、Vercel Blob（照片與原始檔）、政府行政機關辦公日曆（國定假日開放資料）、ICS 行事曆訂閱、自建 /api 約 30 組路由",
      ui: "React Three Fiber 線框模型與樓層炸裂圖、SVG 平面圖與流程圖、Tailwind CSS 藍圖風格",
      logic: "Next.js 16 App Router、proxy.ts 統一驗證權限與資料範圍、規則式會議解析、情境範本、預約扣點與管理費",
      memory: "MongoDB 25 個集合（待辦、會議、名冊、權限、使用與操作紀錄）、Vercel Blob（照片與會議原始檔）",
    },
    arch: [
      { title: "使用者端", nodes: [{ name: "3D 模型與平面圖", note: "React Three Fiber" }, { name: "管理中心", note: "會議、待辦、時程、SOP" }, { name: "住戶專區", note: "報修、預約、公告" }] },
      { title: "Next.js on Vercel", nodes: [{ name: "proxy.ts", note: "登入、權限、資料範圍" }, { name: "/api/*", note: "約 30 組路由" }, { name: "會議解析", note: "規則式 + OCR" }] },
      { title: "外部服務與資料", nodes: [{ name: "MongoDB" }, { name: "Vercel Blob" }, { name: "Google 登入" }, { name: "政府辦公日曆" }] },
    ],
    security: [
      { title: "社區 × 身分 × 模組的權限表", why: "權限依社區分開設定，每個身分對 18 個模組各有無、檢視、編輯三級；頁面與 API 都在 proxy 檢查，讀取需要檢視、寫入需要編輯。" },
      { title: "資料範圍不信任網址", why: "API 一律使用 proxy 驗證後寫入的社區代號，不直接採用網址參數；沒帶參數時退回預設社區，不會回傳所有社區的資料。" },
      { title: "個資分級與稽核", why: "住戶只看去除隱私的住戶專區；查看住戶名冊會寫入操作紀錄，所有寫入動作都記錄誰、何時、做了什麼。" },
      { title: "示範模式與去識別化", why: "未核准的帳號只讀假名示範範圍，名冊、管理費、報表、原始檔與後台全部不開放；作品集版本移除建案名稱與地址，並重寫公開 repo 的歷史。" },
    ],
    performance: [
      { title: "3D 不下載模型檔", why: "大樓以程式產生的線框幾何繪製，不需要下載大型 3D 模型；3D 元件以動態載入，先顯示載入提示。" },
      { title: "OCR 模型快取", why: "Tesseract 繁中模型約 20MB，第一次使用時下載並快取，之後直接讀取。" },
      { title: "國定假日只抓一次", why: "每年第一次查詢時下載政府辦公日曆並存進資料庫，之後直接讀取；連不上時使用內建資料。" },
      { title: "權限快取", why: "proxy 每個請求都要查帳號與權限，15 秒內沿用快取；後台修改權限時立即清除。" },
    ],
    lens: {
      insight: "讓物業與管委會更快掌握全局：問題在哪一層、誰在追、何時要完成，打開 3D 模型就看得到；第三方檢驗機構也能直接在平面圖上定位缺失、對照檢測項目，排查更快更有效。",
      roi: [
        "痛點：地點與責任散在紙本、LINE 群組與 Excel，決議常到下次開會才發現沒人追",
        "驗證指標：逾期待辦數、各區域使用次數與活躍帳號；下一步追蹤待辦準時完成率",
        "實測調整：以未核准帳號驗收時發現可讀到真實資料，改為假名示範模式並由伺服器決定資料範圍",
      ],
      api: "自建 REST 路由約 30 組；所有請求先經 proxy 驗證登入、身分權限與資料範圍",
      tools: "未使用 AI 與 MCP：會議解析採規則式（民國日期、議題、決議、「請○○」），掃描檔用 Tesseract OCR",
      state: "待辦：未開始 → 進行中 → 待確認 → 已完成（可暫緩）；情境事件以前置步驟串起多個待辦",
      edges: ["掃描型 PDF 先依頁面旋轉角度轉正再 OCR，並校正常見誤認", "未核准帳號改讀假名示範範圍，寫入一律拒絕"],
    },
    pm: {
      timeline: [
        { date: "10/22", phase: "專案建立", detail: "建立 Next.js 專案。" },
        { date: "10/28", phase: "3D 建築與公共區域", detail: "線框風格的雙棟大樓與地下室；植栽逐株注記（例如颱風倒伏與處理）、車道機車與汽車設備紀錄、1F 店鋪經營。" },
        { date: "10/29", phase: "管理中心", detail: "依建案簡介描繪各樓層平面；會議紀錄解析出地點與待辦、追蹤者、時程、組織架構、SOP 與廠商資訊；現場預約與規範同意、中英文公告模板、班表匯入、年度法定檢測。" },
        { date: "10/30", phase: "第一版上線", detail: "情境事件帶出各職責待辦、國定假日、MongoDB 與 Vercel Blob；Google 登入、依社區區分的後台、住戶專區、住戶名冊與管理費、3D 修繕光圈與樓層炸裂圖；部署到 Vercel。" },
        { kind: "maintenance", date: "11/10", phase: "作品集化與資安", detail: "移除建案名稱與地址並重寫 git 歷史；正式環境上線登入防護；未核准帳號改為假名示範模式；API 改用伺服器驗證的社區代號；手機版頁首與品牌圖示。" },
      ],
      scopeIn: ["3D 建築、樓層平面與報修注記", "會議紀錄解析、待辦與時程", "現場預約、訪客、班表與公告", "住戶專區、名冊與管理費", "多社區後台與權限"],
      scopeOut: ["門禁與車辨硬體串接：先記錄車道設備開關與維修", "線上繳費金流：先記錄帳單與繳費登記", "AI 摘要：會議紀錄格式固定，先用規則式解析，不產生 API 費用"],
      risks: [
        { risk: "會議紀錄多是掃描 PDF，抽不出文字", response: "加入 Tesseract 繁中 OCR，先依頁面旋轉角度轉正，再校正常見誤認。" },
        { risk: "住戶個資外洩", response: "名冊與管理費只開放給授權身分，查看名冊也記錄；住戶只看去除隱私的住戶專區。" },
        { risk: "作品集公開後暴露真實社區", response: "移除建案名稱與地址、重寫 git 歷史，訪客只看到假名示範資料。" },
      ],
    },
    product: {
      problem:
        "社區的大小事都跟「位置」有關：哪一層漏水、哪一株樹倒了、哪個車道感應器壞了。但現在的管理方式是紙本、LINE 群組與 Excel，地點和責任散在各處，會議決議也常到下一次開會才發現沒人追。",
      users: ["管理委員會（主委、委員）", "物業人員（總幹事、秘書、保全、清潔）", "第三方檢驗機構（點交、消防、建築安全檢查）", "住戶", "建商與外包廠商"],
      goals: ["任何問題都能在 3D 模型或平面圖上找到位置", "會議決議變成有追蹤者與期限的待辦", "依身分開放功能，個資只給需要的人"],
      decisions: [
        { title: "以建築當索引", why: "3D 模型與平面圖是入口，報修、會議提到的地點、植栽與車道設備都掛在位置上，而不是另一份清單。" },
        { title: "會議解析用規則式", why: "社區會議紀錄格式固定（民國日期、議題、決議、請○○辦理），規則式解析結果可預期、沒有 API 費用，並讓使用者確認後才存檔。" },
        { title: "權限做成社區 × 身分 × 模組", why: "管委會、物業、廠商、住戶要看的東西差很多；表格化的權限讓社區管理員自己調整，不用改程式。" },
        { title: "訪客看示範資料", why: "作品集需要讓人實際操作，但不能露出真實社區；未核准帳號讀假名示範範圍，畫面與正式版本一致。" },
      ],
    },
    engineering: {
      architecture: [
        { name: "3D", detail: "React Three Fiber 以程式產生雙棟線框、樓板與核心筒，支援樓層炸裂檢視與報修光圈。" },
        { name: "平面圖", detail: "依建案簡介量測的像素座標描繪牆、門窗、衛浴與電梯，換算成公尺座標；B 棟以 A 棟左右鏡像。" },
        { name: "驗證", detail: "Google Identity Services 取得 ID token，伺服器驗證後簽發 HTTP-only JWT；proxy 統一判定社區、身分權限與資料範圍。" },
        { name: "資料", detail: "MongoDB 25 個集合，同一集合依序寫入避免互相覆蓋；照片與原始檔存在 Vercel Blob。" },
        { name: "文件", detail: "會議紀錄支援 docx（mammoth）、pdf（unpdf + Tesseract OCR）；匯出 Excel 報表與 Word 議程。" },
      ],
      highlights: [
        { title: "會議紀錄解析", why: "辨識「代辦事項」前次追蹤、「待辦事項」本次新增、【議題】、決議與「請○○」，加上民國日期與內文提到的公設、樓層、戶別。" },
        { title: "情境範本", why: "新增颱風、第三方檢測、召開例會等事件，依基準日推算每一步日期，前一步完成後才開始下一步。" },
        { title: "中英文公告", why: "依模板與欄位同時產生中文與英文公告，常見地點詞彙自動轉英文，不需外部翻譯服務。" },
      ],
    },
    issues: [
      {
        title: "正式環境的資料不用登入就讀得到",
        situation: "作品集化時檢查正式網站，發現不登入也能打開，待辦、會議與廠商的 API 都會回傳資料。",
        cause: "第一版部署時還沒有登入機制；登入與權限是部署之後才在本機完成，一直沒有重新部署。",
        fix: "立即部署含登入與權限的版本，未登入一律回 401；確認舊版本的部署網址受 Vercel 驗證保護。",
        result: "外部請求全部被擋下，舊版本網址也無法直接存取。",
        phase: "維護期",
      },
      {
        title: "示範帳號讀到真實資料",
        situation: "做示範模式時用測試帳號實測，發現示範帳號仍讀到真實的待辦與會議。",
        cause: "列表 API 直接讀網址上的社區參數，沒帶時回傳全部；proxy 改寫網址參數也沒有傳到 API。",
        fix: "新增 dataScope()，24 支 API 改用 proxy 驗證後寫入的標頭決定資料範圍，單筆讀取也檢查範圍。",
        result: "示範帳號只讀得到假名資料，正式帳號不受影響；測試都在獨立的測試資料庫進行。",
        phase: "維護期",
      },
      {
        title: "公開 repo 帶有真實建案名稱與地址",
        situation: "準備放進作品集時，程式碼、路名、註解與 commit 訊息都有真實社區的資訊。",
        cause: "第一版以實際社區開發，名稱與地址寫在程式與註解中。",
        fix: "改名為藍圖社區、路名改成方位描述、資料庫代號先備份再遷移，最後把歷史合併成單一 commit 強制推送。",
        result: "公開的程式碼與歷史紀錄不再出現真實地點。",
        phase: "維護期",
      },
      {
        title: "掃描型會議紀錄讀不到文字",
        situation: "上傳的會議紀錄多是掃描 PDF，抽不出文字就無法解析。",
        cause: "掃描檔只有影像，部分頁面還是橫向。",
        fix: "取出每頁影像，依旋轉角度轉正後用 Tesseract 繁中模型辨識，並校正常見誤認，例如「第七欠」改回「第七次」。",
        result: "掃描檔也能解析出議題、決議與待辦。",
        phase: "製作期",
      },
    ],
    next: ["LINE 與 Email 通知", "線上繳費串接", "報修照片的分類與嚴重度建議"],
  },
  {
    slug: "jargonbridge",
    name: "JargonBridge",
    category: "AI 溝通與學習教練",
    tagline: "同一件事，兩種說法：把口語編譯成對方聽得進去的專業說法，再練到能用自己的話講出來。",
    summary:
      "工程、產品、業務與管理者常常在講同一件事，卻用不同的語言。JargonBridge 讓使用者放進自己的脈絡（專案文件、會議紀錄、履歷或筆記），用四個模組補上溝通落差：語意編譯器依對象（業務、主管、跨部門）把口語改寫成專業說法並評分；PRD 規格把混亂的客戶對話整理成 User Story 與驗收標準；Pocket 口袋卡依遺忘曲線每天複習五張；學習教練一次只問一題，同一個概念要用兩種方法都通過才往下走。首頁提供不需登入、不呼叫 AI 的體驗情境。",
    status: "上線中",
    url: "https://jargonbridge.vercel.app",
    repo: "https://github.com/annice0801/jargonbridge",
    startedAt: "2026-11-02",
    period: "2026/11/02 – 2026/11/10",
    release: "v0.x 學習教練 → v1.0 溝通對齊 Copilot 上線",
    domains: ["ai"],
    tradeoff: {
      pain: "同一件事要對工程、業務、主管各講一個版本，各說各話，反覆來回。",
      choice: "第一版只做面試準備，實測發現其他職務覺得跟自己無關，於是重新定位為溝通對齊工具。免登入體驗不呼叫 AI，行話偵測放在本機，不產生費用。",
      result: "「懂了沒」由伺服器判定，模型只負責出題與批改，避免被使用者說服而放水；金鑰由使用者自備（BYOK），伺服器用完即丟。",
    },
    role: ["產品定位", "學習流程設計", "UI／視覺設計", "全端開發", "AI 應用設計"],
    stack: [
      "Next.js 16 App Router",
      "TypeScript",
      "Tailwind CSS",
      "Claude API（Opus 5.5）",
      "Zod 結構化輸出",
      "MongoDB",
      "Google OAuth（PKCE）",
      "PDFKit",
      "node:test",
    ],
    accent: "#a8863f",
    cover: "/shots/jb-home.png",
    stats: [
      { value: "4", label: "個核心模組" },
      { value: "8,600", label: "行 TypeScript" },
      { value: "34", label: "個單元測試" },
      { value: "6", label: "種學習方法" },
    ],
    shots: [
      {
        src: "/shots/jb-try.png",
        title: "免登入體驗",
        caption: "四類職場難題（預算、技術衝突、AI 成本、MarTech），點選就看得到結果；內容預先寫好，不呼叫 AI、不傳送任何資料。",
      },
      {
        src: "/shots/jb-try-2.png",
        title: "專業轉譯與兩種回答",
        caption: "同一個處境並列 NG 回答與滿分回答，標出關鍵能力與大廠用語，下方是可以翻面的關鍵字卡。",
      },
      {
        src: "/shots/jb-home-3.png",
        title: "運作方式",
        caption: "三段路：放進自己的脈絡、編譯成對方的語言、內化成自己的說法。",
      },
      {
        src: "/shots/jb-home-4.png",
        title: "確定理解才往下",
        caption: "用金繼比喻學習：一句「我懂了」過不了關，每個概念要用兩種不同方法各通過一次，才往下一個概念走。",
      },
      {
        src: "/shots/jb-mobile.png",
        title: "手機版",
        caption: "直書標題與山景在手機上維持比例，主要按鈕留在第一個畫面。",
        device: "mobile",
      },
    ],
    adminShots: [],
    star: {
      situation: "跨領域的人常常把事情做完了，卻講不出對方在意的影響；聽到主管或工程師的行話也不一定真的懂。現有工具不是翻譯就是題庫，缺少從自己的資料出發、練到真的會說的過程。",
      task: "做一個從使用者自己的資料出發的溝通教練：先依對象編譯說法，再用問答確認真的理解，最後用間隔複習變成習慣；同時控制 AI 成本與資料隱私。",
      action: "用 Zod schema 約束 Claude 的結構化輸出；「是否理解」由伺服器依規則判斷（兩種方法各通過一次），不交給模型；行話油膩偵測在瀏覽器即時比對、不呼叫 AI；擁有者用站內金鑰，其他人自備金鑰；伺服器代抓網址時擋下內網與雲端 metadata 位址。",
      result: "v1.0 完成並部署，34 個單元測試涵蓋間隔複習、進度判定與網址防護等核心邏輯；免登入體驗讓訪客不必註冊、不花 AI 額度就能看到產品價值。",
    },
    blocks: {
      api: "Claude Messages API（結構化輸出、串流）、Google OAuth 2.0（Authorization Code + PKCE）、自建 /api（編譯、規格、口袋卡、學習路徑、知識卡）",
      ui: "Tailwind CSS、侘寂視覺（直書、山景、金繼）、Canvas 雪點與捲動視差、3D 翻牌口袋卡",
      logic: "Next.js 16 App Router、SRS 間隔複習、伺服器端的理解判定、行話油膩偵測",
      memory: "MongoDB（資料來源、學習路徑、知識卡、口袋卡、規格、筆記、伺服器端 session）、瀏覽器（使用者自備的金鑰）",
    },
    arch: [
      { title: "使用者端", nodes: [{ name: "語意編譯器" }, { name: "PRD 規格" }, { name: "Pocket 口袋卡", note: "SRS 排程" }, { name: "學習教練" }] },
      { title: "Next.js on Vercel", nodes: [{ name: "proxy.ts", note: "工作台需要登入" }, { name: "/api/*", note: "依帳號隔離資料" }, { name: "url-guard", note: "擋下內網位址" }] },
      { title: "外部服務與資料", nodes: [{ name: "Claude Opus 5.5" }, { name: "MongoDB" }, { name: "Google OAuth" }] },
    ],
    security: [
      { title: "金鑰分流", why: "擁有者用伺服器環境變數的金鑰；其他人自備金鑰，只放在自己的瀏覽器，每次請求帶上、伺服器不儲存，不會花到擁有者的額度。" },
      { title: "登入與 session", why: "Google OAuth 採 Authorization Code + PKCE，回呼網址依目前網域產生；session 存在伺服器端資料庫。" },
      { title: "帳號隔離", why: "資料來源、知識卡、口袋卡與規格都依帳號存放，只有本人讀得到，可以隨時刪除。" },
      { title: "SSRF 防護", why: "伺服器代抓網址前檢查目標，擋下內網與雲端 metadata 位址，轉址也一跳一跳檢查。" },
    ],
    performance: [
      { title: "長回應用串流接收", why: "專家解析這類長回應以串流接收，避免 HTTP 逾時；拿到的仍是驗證過的結構化結果。" },
      { title: "不需要 AI 的就不呼叫", why: "行話油膩指數在瀏覽器即時計算；免登入體驗的內容預先寫好，點選立即顯示。" },
      { title: "上限明確告知", why: "資料超過上下文上限時直接提示，不偷偷截斷內容。" },
    ],
    lens: {
      insight: "工程、產品、業務與管理者各有自己的語言；讓不同職責對齊同一套說法，溝通更快、決策更準，不再因為各說各話而反覆來回。",
      roi: [
        "痛點：同一件事對工程、業務、主管要講不同版本，各說各話反覆來回",
        "驗證指標：每日打卡數與概念掌握數；下一步追蹤免登入體驗到登入的轉換率",
        "實測調整：第一版只鎖定面試準備，其他職務看了覺得與自己無關；重新定位為溝通對齊工具，新增語意編譯器與 PRD 規格",
      ],
      api: "Claude Messages API 搭配 Zod 結構化輸出；長回應用串流接收；啟用伺服器端 fallbacks",
      tools: "未使用 Tool Use 或 MCP：抓取網址、解析檔案由伺服器處理後再交給模型",
      state: "學習路徑：概念逐一解鎖，每個概念需兩種方法各通過一次；口袋卡依 SRS 排程，遺忘時十分鐘後重來",
      edges: ["模型產生的概念樹可能有不存在的父節點或循環，顯示前先修正", "英數詞彙整字比對，避免 RAG 命中 FRAGMENT 這類誤判"],
    },
    pm: {
      timeline: [
        { date: "11/02", phase: "專案建立與學習教練", detail: "專業翻譯教練（白話程度與語氣、來回問答）、侘寂風格首頁與滾動視差、筆記與含對話的 PDF 下載、必知詞彙點擊說明與樹狀圖。" },
        { date: "11/03", phase: "知識卡", detail: "先學專有名詞的白話解釋與舉例，再進入問答。" },
        { date: "11/04", phase: "專家解析與口袋卡", detail: "依勾選的資料產生專家解析；Pocket 口袋卡 3D 翻牌、鍵盤與滑動操作、模擬提問盲抽。" },
        { date: "11/09", phase: "登入與帳號", detail: "首頁雪點流動效果；Google 登入並把既有資料綁定帳號；擁有者用站內金鑰，其他人自備金鑰。" },
        { date: "11/10", phase: "重新定位並上線", detail: "定位為 Communication & Alignment Copilot：語意編譯器、PRD 規格、SRS 間隔複習、免登入體驗；品牌圖示與跨裝置排版，部署到 Vercel。" },
      ],
      scopeIn: ["語意編譯器（依對象改寫與評分）", "PRD／Jira 規格整理", "Pocket 間隔複習", "學習教練與知識卡", "免登入體驗"],
      scopeOut: ["語音練習", "團隊共用的詞彙庫", "付費方案"],
      risks: [
        { risk: "AI 判斷「懂了」容易被背答案通過", response: "通過與否由伺服器依規則決定：同一個概念要兩種不同方法各通過一次。" },
        { risk: "開放給其他人使用會花到擁有者的 AI 額度", response: "只有擁有者用站內金鑰，其他人自備金鑰（BYOK）。" },
        { risk: "伺服器代抓使用者提供的網址", response: "擋下內網與 metadata 位址，轉址逐跳檢查（SSRF 防護）。" },
      ],
    },
    product: {
      problem: "做過的事比講出來的多。專案明明做完了，報告時只剩一句「就是把它弄快一點」；面對工程師、業務或主管，又各自需要不同的說法。",
      users: ["轉職或跨領域的工作者", "需要向主管、業務或客戶說明技術的工程師", "要把客戶需求整理成規格的 PM"],
      goals: ["同一件事能依對象講出不同版本", "每個概念用兩種方法確認真的懂", "把一次性的準備變成每天五張卡的習慣"],
      decisions: [
        { title: "理解判定放在伺服器", why: "模型只負責出題與批改，要不要往下走由程式判斷，避免模型被說服而放水。" },
        { title: "免登入體驗不呼叫 AI", why: "訪客先看到結果與價值，不需註冊，也不花費任何額度。" },
        { title: "行話偵測在本機", why: "打字當下就能亮黃燈，不必等 API，也不產生費用。" },
        { title: "從面試工具改為通用的溝通教練", why: "原本以面試準備為主，後來改成「讓工程、產品、業務與管理者講同一種語言」，適用對象更廣。" },
      ],
    },
    engineering: {
      architecture: [
        { name: "AI", detail: "Claude Opus 5.5（effort medium），Zod schema 透過 betaZodOutputFormat 約束輸出；長回應以串流接收，並啟用伺服器端 fallbacks。" },
        { name: "驗證", detail: "Google OAuth 2.0 Authorization Code + PKCE，回呼網址跟著網域走；session 存在 MongoDB。" },
        { name: "資料", detail: "MongoDB 依帳號存放資料來源、學習路徑、知識卡、口袋卡、規格、筆記與複習紀錄。" },
        { name: "擷取", detail: "網頁用 cheerio、docx 用 mammoth、pdf 用 unpdf；抓網址前經過 SSRF 檢查。" },
        { name: "測試", detail: "node:test 34 個測試：間隔複習、進度判定、詞彙比對、行話偵測、Markdown 與網址防護。" },
      ],
      highlights: [
        { title: "SRS 間隔複習", why: "依回答難易排程，遺忘時十分鐘後重來；今日膠囊挑最常卡住的 5 張，連續打卡天數不會一早就歸零。" },
        { title: "語意編譯器評分", why: "改寫後給出專業度、商業聚焦度與行話油膩・踩雷三項指數，並列出還需要補的事實。" },
        { title: "匯出", why: "規格匯出成 Markdown，可直接貼到 Jira、Confluence、Notion；學習紀錄可以下載 PDF。" },
      ],
    },
    issues: [
      {
        title: "Google 登入出現 redirect_uri_mismatch",
        situation: "本機設定好 Google 登入後，正式網址登入時被 Google 擋下。",
        cause: "送給 Google 的回呼網址和 Google Cloud 登記的不一致，本機與正式環境的網域不同。",
        fix: "回呼網址改成依目前網域產生，Google Cloud 同時登記本機與正式網址。",
        result: "同一份程式在本機與正式環境都能登入，不需要分開設定。",
        phase: "製作期",
      },
      {
        title: "產品定位太窄",
        situation: "第一版的文案寫著「為 AI 工程師與產品經理面試準備」，其他職務的人看了會覺得與自己無關。",
        cause: "最初是為自己的面試需求而做，功能也圍繞面試題目設計。",
        fix: "重新定位為 Communication & Alignment Copilot，新增語意編譯器與 PRD 規格，依溝通對象（業務、主管、跨部門）改寫。",
        result: "同一套流程適用於任何需要跨領域溝通的人，面試只是其中一種情境。",
        phase: "製作期",
      },
      {
        title: "知識卡和自己的專案對不起來",
        situation: "知識卡只解釋名詞本身，學完還是不知道怎麼套用到自己做過的事。",
        cause: "產生內容時沒有參考使用者的資料。",
        fix: "改成勾選要參考的資料（例如履歷或作品集網址），依內容產生專家解析與對應的知識卡。",
        result: "每張卡都附上「在你的資料裡」的段落，學到的詞直接連回自己的專案。",
        phase: "製作期",
      },
      {
        title: "首頁動態效果不符合風格",
        situation: "第一次做的墨點流場太細、太密，看起來像毛或微生物。",
        cause: "粒子太小、數量太多，失去侘寂的安靜感。",
        fix: "改成淡淡的雪點順著風飄動，保留三層山景與橋。",
        result: "動態效果襯托內容，而不是搶走注意力。",
        phase: "製作期",
      },
    ],
    next: ["語音練習：講出來再評分", "團隊共用的詞彙與說法庫", "依弱項自動排出學習路徑"],
  },
  {
    slug: "yieldtruth",
    name: "YieldTruth",
    category: "FinTech × ETF 配息揭露",
    tagline: "配息很香，本金還在嗎？用證交所真實資料，在下單前看清楚這筆配息是賺來的，還是自己的本金。",
    summary:
      "高股息與月配息 ETF 的新聞常寫「年化殖利率 15%」，但這個數字只算了配息、沒算股價。除息後股價沒漲回來，領到的配息其實是自己的本金；配息來源也可能是已實現資本利得或收益平準金，而不是股利。YieldTruth 用證交所的股價、除息與法人買賣超資料，提供四個功能：下單前體檢把折溢價、配息來源、填息紀錄與法人籌碼濃縮成一顆紅黃綠燈；含息報酬試算算出扣掉手續費、證交稅與二代健保後的實際年化報酬與本金侵蝕率；ETF 配息總表整理熱門 ETF 的殖利率與平均填息天數；命定 ETF 測驗用生活情境配對適合的 ETF 類型。全站定位為資訊揭露，不提供買賣建議。",
    status: "上線中",
    url: "https://yield-truth.vercel.app",
    repo: "https://github.com/annice0801/YieldTruth",
    startedAt: "2026-11-26",
    period: "2026/11/26 – 2026/11/27",
    release: "v1.0 四大功能上線 → v1.1 資料快照與每日排程",
    domains: ["fintech"],
    tradeoff: {
      pain: "存股族只看到「年化殖利率」，看不到股價下跌正在吃掉本金，也分不清股利、資本利得與收益平準金。",
      choice: "紅燈不放在付費牆後，風險揭露優先於轉換率。頁面只讀資料庫快照，不即時呼叫證交所：開頁不用等，也不會因為同時開頁的人多而被限流。",
      result: "以 00929 的真實資料驗算：標題殖利率 10.14%，實際含息報酬是 −19.17%。燈號取四項中最差的一項，紅燈門檻依實測由 60 調為 50；只配對 ETF 類型，不提供買賣建議。",
    },
    maintenance: {
      period: "2026/11/27 – 2026/11/27",
      summary: "上線後發現 ETF 頁在正式環境開啟很慢：改為預先計算的總表與每日排程同步，頁面只讀資料庫，另加「取得最新資料」按鈕並設定更新節流。",
    },
    role: ["產品規格與規則設計", "合規與資料範圍界定", "UI／角色設計", "全端開發", "部署維運"],
    stack: ["Next.js 16 App Router", "TypeScript", "Tailwind CSS", "MongoDB", "Recharts", "證交所開放資料", "Vercel Cron"],
    accent: "#2f8f6c",
    cover: "/shots/yt-check.png",
    stats: [
      { value: "4", label: "大功能：體檢・試算・總表・測驗" },
      { value: "6,500", label: "行 TypeScript" },
      { value: "11", label: "檔 ETF 基本資料" },
      { value: "432", label: "種測驗答案組合驗算分佈" },
    ],
    shots: [
      {
        src: "/shots/yt-home.png",
        title: "首頁",
        caption: "主標直接點出痛點：「配息很香，本金還在嗎？」右側用真實試算數字（本金侵蝕率 406%）當作證據，角色對話降低理財工具的距離感。",
      },
      {
        src: "/shots/yt-check.png",
        title: "下單前體檢",
        caption: "點一檔 ETF，手機畫面立刻顯示燈號與一句白話原因；下方可調整「過去買進的話」的期間與金額，看每季領到多少、本金變多少。",
      },
      {
        src: "/shots/yt-calc-result.png",
        title: "含息報酬試算",
        caption: "標題殖利率與實際年化含息報酬並排；本金侵蝕率用一句話說明領到的配息有多少是自己的錢，資產走勢圖區分市值與累計配息。",
      },
      {
        src: "/shots/yt-etf.png",
        title: "ETF 配息總表",
        caption: "配息頻率、現價與折溢價、殖利率、近 8 次平均填息天數、目前填息狀態與配息來源燈號；開頁只讀資料庫快照，需要時再按「取得最新資料」。",
      },
      {
        src: "/shots/yt-etf-detail.png",
        title: "ETF 個別頁",
        caption: "投資標的、經理費與保管費、各期間含息報酬與歷次填息紀錄；專有名詞以虛線底標示，點一下就有白話解釋。",
      },
      {
        src: "/shots/yt-home-2.png",
        title: "燈號說明",
        caption: "用過馬路比喻紅黃綠燈，各列出觸發條件；頁尾註明燈號取四項中最差的一項，是資訊揭露、不是買賣建議。",
      },
      {
        src: "/shots/yt-quiz.png",
        title: "命定 ETF 測驗",
        caption: "5 題生活情境（跌 15% 睡不睡得著、錢什麼時候要用），配對 ETF 類型而不是個別標的，並附專屬地雷卡。",
      },
      {
        src: "/shots/yt-mobile.png",
        title: "手機版",
        caption: "主標、說明與兩個主要按鈕留在第一個畫面，導覽收進漢堡選單。",
        device: "mobile",
      },
    ],
    adminShots: [],
    star: {
      situation: "高股息與月配息 ETF 熱潮下，新聞與廣告強調「年化殖利率 10%–18%」。散戶看到配息入帳很開心，卻不知道股價沒填息時，配息等於拿回自己的本金；配息來源也常是已實現資本利得或收益平準金，而不是穩定的股利。",
      task: "做一個下單前看清楚的資訊揭露工具：用證交所真實資料算出含息報酬與本金侵蝕率、配息來源健康度與填息狀態。同時守住三條線：不提供買賣建議、不捏造或補值、不高頻呼叫證交所。",
      action: "先寫產品規則規格（配息來源評分權重、填息定義、含息報酬公式、免費與付費切分、禁止事項），再實作。證交所資料同步進 MongoDB（首次查詢回補、過期才增量、請求間隔至少 1.5 秒、被限流就退避重試）；四項檢查濃縮成一顆燈號，結論只講最嚴重的兩項；Pro 只做示範切換，紅燈在任何版本都看得到。",
      result: "v1.0 四個功能上線。以真實資料試算：2026-07-01 買入 00929、持有到 11-26，買入時標題殖利率 10.14%，實際含息報酬 −19.17%、本金侵蝕率 406%。v1.1 改為預先計算的總表與每日排程，ETF 頁開啟不再等證交所。",
    },
    blocks: {
      api: "證交所 STOCK_DAY（日成交）、TWT49U（除權息）、T86（法人買賣超）、OpenAPI 與即時報價；自建 /api（體檢、試算、總表更新、排程同步、提醒）",
      ui: "Tailwind CSS、奶油黃與鼠尾草綠的手繪角色風格（原創 SVG 角色）、Recharts 圖表、捲動視差、行內名詞解釋",
      logic: "Next.js 16 App Router、配息來源健康度（SHS）、填息判定、XIRR 含息報酬、燈號規則與白話結論",
      memory: "MongoDB（股價、除息、法人買賣超、ETF 總表快照、更新紀錄、提醒條件）、Vercel Cron 每日同步",
    },
    arch: [
      { title: "使用者端", nodes: [{ name: "下單前體檢", note: "手機畫面互動" }, { name: "含息報酬試算" }, { name: "ETF 配息總表" }, { name: "命定 ETF 測驗", note: "純前端計算" }] },
      { title: "Next.js on Vercel（東京）", nodes: [{ name: "/api/check、/api/total-return" }, { name: "/api/etf/refresh", note: "按鈕更新＋節流" }, { name: "/api/cron/sync", note: "平日收盤後" }, { name: "sync.ts", note: "回補＋增量＋限流重試" }] },
      { title: "外部服務與資料", nodes: [{ name: "證交所開放資料" }, { name: "MongoDB Atlas（東京）" }] },
    ],
    security: [
      { title: "合規定位", why: "全站定位為資訊揭露：不推薦標的、不說可以買或該賣、不預測股價與下期配息；測驗只配對 ETF 類型，範例標明「非推薦」。" },
      { title: "資料使用範圍", why: "目前限個人使用，不對外轉發即時報價；商業化前要先向證交所申請資料授權，已寫進產品規則。" },
      { title: "排程端點驗證", why: "每日同步的排程端點只接受 CRON_SECRET 或 Vercel 排程的請求，避免被任意觸發去打證交所。" },
      { title: "不捏造數字", why: "查不到的配息組成顯示「未收錄」，不用推估值填空；人工整理的資料標示期別、性質、來源與整理日期。" },
    ],
    performance: [
      { title: "預先計算總表", why: "原本開一次 ETF 頁要逐檔同步約 11 檔、每次請求間隔 1.5 秒；改成收盤後算好存進資料庫，開頁只查一次。" },
      { title: "函式與資料庫同區", why: "MongoDB Atlas 在東京，Vercel 函式區域也設為東京，減少每次查詢的往返時間。" },
      { title: "即時價逾時退回", why: "即時淨值 3 秒內沒回應就改用最近收盤價，頁面不會卡住。" },
    ],
    lens: {
      insight: "存股族看到的是「年化殖利率 15%」，沒看到的是股價跌掉的本金；產品要回答的不是「配多少」，而是「這筆配息是不是賺來的、我實際賺了多少」。",
      roi: [
        "痛點：只看配息金額，不知道股價下跌正在吃掉本金；也分不清股利、資本利得與收益平準金",
        "驗證指標：以真實資料驗算公式（00929 標題殖利率 10.14% → 實際含息報酬 −19.17%）；下一步追蹤看到紅燈後點開原因的比例，作為付費版的轉換假設",
        "實測調整：資本利得占 62% 的例子被判紅燈不合直覺，紅燈門檻由 60 調為 50；ETF 頁開啟要等證交所，改為資料庫快照加每日排程",
      ],
      api: "自建 REST 路由（體檢、試算、總表更新、排程同步）；證交所請求全部排隊送出、間隔至少 1.5 秒，遇到 307／429 退避重試",
      tools: "未使用 AI、Tool Use 或 MCP：燈號、SHS、填息與 XIRR 都是可以驗算的規則與公式",
      state: "填息：已填息 → 填息中 → 填息落後 → 貼息；資料：首次查詢回補 → 過期才增量同步；總表每日排程重算，按鈕更新盤中 10 分鐘、收盤後每天一次",
      edges: ["即時淨值 3 秒逾時改用最近收盤價；同一檔同時只跑一個同步，避免重複回補", "上櫃債券 ETF 在體檢中明確標示暫不支援，不給出錯誤燈號"],
    },
    pm: {
      timeline: [
        { date: "11/26", phase: "規格定義", detail: "寫下三條產品規則（配息來源健康度、填息與貼息、含息總報酬）、免費與付費切分及禁止事項；決定先個人使用、不收費。" },
        { date: "11/26", phase: "資料層與試算", detail: "證交所資料同步進 MongoDB（回補、增量、限流重試）；含息報酬試算與資產走勢圖。" },
        { date: "11/27", phase: "體檢與測驗", detail: "四項燈號的下單前體檢、手機畫面互動與期間調整、命定 ETF 測驗；全站改為奶油黃與手繪角色風格。" },
        { date: "11/27", phase: "第一版上線", detail: "首頁、燈號說明、ETF 配息總表與個別頁；修正建置時連資料庫的問題，部署到 Vercel。" },
        { kind: "maintenance", date: "11/27", phase: "資料快照與排程", detail: "總表預先計算存進 MongoDB、平日收盤後排程同步、函式區域改為東京；頁面只讀資料庫，「取得最新資料」按鈕加上節流。" },
      ],
      scopeIn: ["下單前體檢（四項燈號）", "含息報酬試算（本金侵蝕率、XIRR）", "ETF 配息總表與個別頁", "命定 ETF 測驗", "免費／Pro 功能示範"],
      scopeOut: ["付費、金流與會員分級：免費／Pro 只在說明欄示範", "買賣建議與標的推薦", "LINE／Email 推播（進場提醒暫停，等待開通）"],
      risks: [
        { risk: "內容被當成投資建議", response: "全站定位為資訊揭露，不推薦標的；付費版若涉及個股推介可能需要投顧執照，上線收費前先做法律確認。" },
        { risk: "證交所限流或資料授權", response: "請求排隊、間隔至少 1.5 秒並退避重試；目前限個人使用，商業化前申請授權。" },
        { risk: "配息組成資料不完整", response: "目前來自人工整理的公開報導，逐筆標示期別與來源；查不到就顯示未收錄，不推估。" },
      ],
    },
    product: {
      problem: "散戶容易被「年化殖利率 10%–18%」吸引，卻沒注意兩件事：配息來源可能是收益平準金、資本利得甚至本金；股價沒有填息，等於拿回自己的本金。",
      users: ["月配存股族：30–55 歲上班族，想靠高股息 ETF 建立被動現金流", "退休與準退休族：靠配息支應生活費，最怕配息減少才發現來源不穩", "新手小資族：跟著受益人數排行或社群熱度買 ETF"],
      goals: ["3 秒內看懂一檔 ETF 的風險燈號與原因", "看到扣掉成本與稅費後的實際報酬，以及配息有幾成是自己的本金", "紅燈在任何版本都看得到"],
      decisions: [
        { title: "紅燈不放在付費牆後", why: "免費版一定看得到風險訊號，付費版提供量化細節與歷史；風險揭露比轉換率優先。" },
        { title: "燈號取最差的一項", why: "四項檢查只要有一項亮紅就是紅燈，結論只講最嚴重的兩項，避免使用者被好消息蓋過壞消息。" },
        { title: "頁面只讀資料庫", why: "開頁不等證交所，也不會因為很多人同時開頁而對證交所造成負擔；更新交給排程與有節流的按鈕。" },
        { title: "測驗配對類型而非標的", why: "配對市值型、高股息、短天期債券等類型，範例標明非推薦，守住不提供買賣建議的界線。" },
      ],
    },
    engineering: {
      architecture: [
        { name: "資料", detail: "證交所日成交、除權息、法人買賣超與即時報價同步進 MongoDB（prices、dividends、institutional、etfSummary、meta）；首次查詢回補、過期才增量。" },
        { name: "計算", detail: "SHS 依股利 1.0、資本利得 0.5、平準金 0.2、本金 0 加權；含息報酬扣手續費、證交稅與二代健保，年化用 XIRR（二分法）。" },
        { name: "介面", detail: "Recharts 資產走勢與除息標記；名詞以行內虛線標示並彈出解釋，彈出層一律掛到 body，避免被捲動動畫的 transform 影響。" },
        { name: "部署", detail: "Vercel 函式區域 hnd1（與 Atlas 同在東京）；Vercel Cron 平日收盤後同步；建置時不連資料庫。" },
      ],
      highlights: [
        { title: "回補與增量同步", why: "第一次查某檔時往回逐月抓到需要的日期；之後只重抓最後同步月份到本月；同一檔同時只跑一個同步。" },
        { title: "白話結論", why: "燈號旁的一句話取最嚴重的兩項，兩項都不是綠燈才用「且」串接，例如「黃燈：資本利得占比 92%；溢價 +0.07% 正常」。" },
        { title: "漸進式揭露", why: "第一層燈號與一句話，第二層四項原因，第三層配息來源圓餅圖與歷史填息（Pro 示範）。" },
      ],
    },
    issues: [
      {
        title: "證交所限流，回補資料抓不完整",
        situation: "一次回補多檔 ETF 的歷史股價時，證交所開始回 HTTP 307，資料缺月份。",
        cause: "短時間連續送出大量請求，觸發證交所的限流。",
        fix: "所有請求排隊送出、間隔至少 1.5 秒；遇到 307／429 依序等待後重試；同一檔同時只跑一個同步。",
        result: "回補可以一次跑完，資料存進 MongoDB 後，試算不必再等證交所。",
        phase: "製作期",
      },
      {
        title: "燈號門檻與直覺不符",
        situation: "一檔配息有 62% 來自已實現資本利得的 ETF，被判成紅燈。",
        cause: "紅燈門檻原本是 60 分，而配息全部來自資本利得時 SHS 是 50 分；資本利得是真實獲利，只是不穩定。",
        fix: "紅燈門檻改為 50，以資本利得為主的情況落在黃燈；規格文件同步記錄調整原因。",
        result: "紅燈留給大量依賴收益平準金或本金的情況，燈號更貼近風險程度。",
        phase: "製作期",
      },
      {
        title: "部署到 Vercel 時建置失敗",
        situation: "本機正常，推上 Vercel 後建置失敗。",
        cause: "建置時預先產生頁面，就去連資料庫、讀取今天的日期；建置環境沒有資料庫連線。",
        fix: "提醒相關的 API 改為每次請求才執行；依今天日期計算期間的體檢頁包進 Suspense；用空的資料庫設定跑一次建置確認。",
        result: "建置不再依賴資料庫，正式環境順利上線。",
        phase: "製作期",
      },
      {
        title: "ETF 頁在正式環境開啟很慢",
        situation: "上線後打開 ETF 配息總表要等很久。",
        cause: "每次開頁都對約 11 檔逐一同步，證交所請求間隔 1.5 秒；函式在美國、資料庫在東京。",
        fix: "總表預先計算存進 etfSummary，開頁只查一次；平日收盤後排程同步；函式區域改為東京；「取得最新資料」按鈕盤中 10 分鐘、收盤後每天只更新一次。",
        result: "開頁不再連證交所，只讀一次資料庫。",
        phase: "維護期",
      },
    ],
    next: ["配息組成改為自動抓取投信公告，並做近 12 個月加權（TTM）", "近 8 次填息統計與「慣性貼息」標記", "LINE／Email 推播進場提醒", "支援上櫃 ETF（債券型）", "商業化前向證交所申請資料授權"],
  },
  {
    slug: "island-coffee",
    name: "Island Roastery 島嶼焙所",
    category: "企業官網 × 電商範例",
    tagline: "協助企業主建立品牌官網的範例：一個自家烘豆品牌的官網，含選購結帳、會員購買紀錄與依類別分流的商業諮詢表單。",
    summary:
      "這是我協助企業主建立網站時使用的範例。設定是一間在台北迪化街的自家烘豆品牌「島嶼焙所」，樓下門市叫「島嶼咖啡」；品牌、地址、電話與匯款帳號都是示範資料。小型咖啡品牌常見的狀況是：介紹豆子、賣豆子、接企業採購與活動詢價都擠在 IG 私訊與 LINE，需求問不完整，要來回追問。這個官網把四件事分開處理：首頁用可點選的世界地圖介紹 8 個產區；選購頁 8 款豆子依烘焙度篩選，會員可以加入購物車並完成結帳，訂單綁在會員帳號；商業諮詢依「企業用豆、空間包場、客製禮盒」切換不同的題組，送出後自動分給對應小組；另有本店菜單與 5 篇咖啡誌文章。",
    status: "上線中",
    url: "https://island-coffee-livid.vercel.app",
    repo: "https://github.com/annice0801/island-coffee",
    startedAt: "2026-12-07",
    period: "2026/12/07 – 2026/12/07",
    release: "v1.0 官網・會員・結帳・諮詢上線 → 下一版：信用卡金流與 Email 驗證",
    domains: ["b2b"],
    tradeoff: {
      pain: "小型品牌的商品介紹、線上賣豆、企業採購與活動詢價都擠在 IG 私訊與 LINE，需求問不完整，要來回追問。",
      choice: "信用卡金流先不串（顯示「即將開放」），先用轉帳、貨到付款、門市付款跑通訂單。商業諮詢不做一張長表單，改成依服務類別切換題組並自動分流小組；題目集中在一份設定檔，前後端共用同一套驗證。",
      result: "金額一律由伺服器重新計算；付款方式與配送方式連動（貨到付款限宅配）；統編與手機條碼都有格式檢查。測試時發現表單被退回會清掉已勾選的標籤，已修正為保留所有已填內容。",
    },
    role: ["需求訪談與資訊架構", "諮詢表單題組設計", "UI 設計", "全端開發", "部署"],
    stack: ["Next.js 16 App Router", "TypeScript", "Tailwind CSS", "Better Auth", "Google OAuth", "MongoDB", "d3-geo", "Vercel"],
    accent: "#b5603c",
    cover: "/shots/ic-home.png",
    stats: [
      { value: "3", label: "種諮詢題組，自動分流小組" },
      { value: "8", label: "款咖啡豆，依烘焙度篩選" },
      { value: "5", label: "篇咖啡誌文章，內嵌商品卡" },
      { value: "5,100", label: "行 TypeScript" },
    ],
    shots: [
      { src: "/shots/ic-home.png", title: "首頁", caption: "白紙留白搭配手繪線稿與去背熟豆，主標「BEAN TO CUP」，第一個畫面就交代品牌在哪裡、多久烘一次豆。" },
      { src: "/shots/ic-map.png", title: "咖啡帶世界地圖", caption: "產品假設：產地是精品咖啡的信任來源，但整段產地文字很少人讀完；讓訪客自己點產區，更能留下印象、拉長停留。範疇取捨：只做 8 個產區點選、預設停在品牌家鄉台灣，不做縮放、搜尋與付費地圖服務，當天交付。驗證：追蹤互動率與點選後進入選購頁的比例。" },
      { src: "/shots/ic-shop-hero.png", title: "選購頁", caption: "說明烘焙與出貨節奏（週一烘焙、週二出貨）、滿 NT$1,000 免運，以及會員購買紀錄可查。" },
      { src: "/shots/ic-shop.png", title: "商品卡", caption: "依淺、中、深焙篩選；每張卡片標示產區、處理法、烘焙度、風味與價格，可直接加入購物車，未登入會先導到登入頁。" },
      { src: "/shots/ic-menu.png", title: "本店菜單", caption: "門市飲品分成義式、手沖、特調與甜點；主打飲品用去背照片疊上不規則色塊。" },
      { src: "/shots/ic-blog.png", title: "咖啡誌", caption: "5 篇文章寫成結構化資料，文中可以插入本店的豆款卡片，點了直接連到選購頁。" },
      { src: "/shots/ic-consult.png", title: "商業諮詢", caption: "先選服務類別：企業用豆、空間包場、客製禮盒；頁首說明送出後會指派對應的專責小組。" },
      { src: "/shots/ic-consult-form.png", title: "依類別切換的題組", caption: "選了「企業用豆」就問使用情境、每日杯數、月用量、設備與風味；並告訴客戶顧問收到後會提供什麼（樣品豆試飲與月配報價）。" },
      { src: "/shots/ic-mobile.png", title: "手機版", caption: "導覽收成玻璃膠囊與漢堡選單，主標與品牌資訊留在第一個畫面。", device: "mobile" },
    ],
    adminShots: [],
    star: {
      situation: "小型咖啡品牌通常靠 IG 與 LINE 接單：商品介紹、零售訂單、企業採購和活動包場的詢價混在同一個訊息框，資訊問不完整就得來回追問，訂單與付款也要人工對帳。",
      task: "做一個可以直接給企業主看的官網範例：品牌介紹、會員選購結帳、門市菜單、內容行銷，以及一個能把 B2B 詢價一次問清楚的諮詢表單。品牌、地址與聯絡資訊全部用示範資料。",
      action: "先排出資訊架構（首頁、菜單、選購、咖啡誌、商業諮詢、會員），再定結帳規則：配送與付款方式的連動、免運門檻、發票類型。諮詢表單把三種服務類別寫成一份設定檔，畫面與伺服器驗證都讀同一份，新增題目不用改程式。會員用 Better Auth，Email 註冊與 Google 登入同一個 Email 時合併為同一位會員。",
      result: "v1.0 一天內上線：6 個主要頁面、會員登入與重設密碼、購物車到下單完整流程、3 種諮詢題組。下單與諮詢流程都在測試資料庫實際跑過，測完刪除測試資料。",
    },
    blocks: {
      api: "Next.js Server Actions（加入購物車、結帳、諮詢送出）；Better Auth（Email／Google 登入、重設密碼）；Resend 寄信（設定金鑰才寄出）",
      ui: "Tailwind CSS、玻璃質感懸浮導覽、白紙留白與手繪線稿、去背照片疊不規則色塊、捲動視差、d3-geo 世界地圖",
      logic: "結帳規則（配送 × 付款連動、免運門檻、金額伺服器重算）、諮詢題組設定檔與條件顯示（showIf）、自動分流小組",
      memory: "MongoDB：會員與登入（Better Auth）、carts、orders、consultations",
    },
    arch: [
      { title: "使用者端", nodes: [{ name: "官網・菜單・咖啡誌", note: "靜態內容" }, { name: "選購與購物車" }, { name: "結帳表單", note: "即時試算金額" }, { name: "商業諮詢", note: "依類別切換題組" }] },
      { title: "Next.js on Vercel", nodes: [{ name: "Server Actions", note: "每次重新驗證登入" }, { name: "Better Auth", note: "Email／Google、帳號合併" }, { name: "calcTotals", note: "金額以伺服器為準" }, { name: "consult.ts 設定檔", note: "前後端共用驗證" }] },
      { title: "外部服務與資料", nodes: [{ name: "MongoDB Atlas" }, { name: "Google OAuth" }, { name: "Resend", note: "重設密碼信" }] },
    ],
    security: [
      { title: "不信任前端身分", why: "加入購物車、改數量、結帳的每個動作都在伺服器重新確認登入狀態，未登入一律導到登入頁。" },
      { title: "金額伺服器重算", why: "結帳頁的金額只是預覽；下單時依購物車與商品資料重新計算小計、運費與手續費，前端傳來的金額不採用。" },
      { title: "重設密碼", why: "重設連結 1 小時內有效；重設後其他裝置的登入全部失效。" },
      { title: "表單防濫用", why: "諮詢表單有隱藏的機器人陷阱欄位，選項值都比對設定檔，文字欄位限制長度。" },
    ],
    performance: [
      { title: "內容寫成資料檔", why: "商品、菜單、文章與產區都是程式內的資料，頁面不必查資料庫；資料庫只處理會員、購物車、訂單與諮詢。" },
      { title: "圖片預先處理", why: "照片轉成 webp，去背圖獨立存放；只用需要的尺寸載入。" },
    ],
    lens: {
      insight: "企業主要的不是一個漂亮的頁面，而是「客人來了之後，詢價與訂單能不能一次問清楚、不用人工來回追」。",
      roi: [
        "痛點：零售訂單、企業採購與活動詢價混在 IG／LINE，需求問不完整、要來回追問",
        "驗證指標：諮詢表單必填完成率與各類別送出數；下一步追蹤從選購到下單的轉換率",
        "實測調整：表單被退回時已勾選的標籤會消失，改為保留所有已填內容；「帶入購物車做採購試算」只留在企業用豆類別",
      ],
      api: "Next.js Server Actions；Better Auth 處理 Email／Google 登入與重設密碼；未設定寄信金鑰時，重設連結只印在伺服器記錄，不實際寄出",
      tools: "未使用 AI、Tool Use 或 MCP：結帳與諮詢都是可預期的規則",
      state: "訂單：已成立 → 待付款（銀行轉帳）／備貨中 → 已出貨 → 已完成；諮詢：送出 → 依類別分流小組（status: new）",
      edges: ["付款方式與配送方式連動：貨到付款限宅配、門市付款限自取，不合法組合在伺服器擋下", "購物車清空時不會建立空訂單；手機號碼、統編、手機條碼都有格式檢查"],
    },
    pm: {
      timeline: [
        { date: "12/07", phase: "會員與購物車", detail: "Email 註冊與 Google 登入、重設密碼、購物車與購買紀錄；同一個 Email 的兩種登入合併為同一位會員。" },
        { date: "12/07", phase: "官網四頁", detail: "首頁（產區世界地圖、烘焙與器材）、本店菜單、選購豆子、商業諮詢；桌機、平板、手機三種寬度檢查。" },
        { date: "12/07", phase: "諮詢題組與咖啡誌", detail: "依服務類別切換專屬題組並自動分流；咖啡誌 5 篇文章，文中嵌入商品卡。" },
        { date: "12/07", phase: "結帳流程上線", detail: "購物車 → 結帳資料 → 完成的步驟流程，配送、付款、研磨與發票選項；推上 GitHub 並部署。" },
      ],
      scopeIn: ["品牌首頁與產區地圖", "本店菜單", "選購、購物車與結帳", "會員登入與購買紀錄", "依類別分流的商業諮詢", "咖啡誌"],
      scopeOut: ["信用卡金流：先顯示「即將開放」，以轉帳、貨到付款、門市付款跑通訂單", "營運後台：訂單與諮詢先存進資料庫，後台介面下一版再做", "註冊 Email 驗證：上線正式店家前補上"],
      risks: [
        { risk: "註冊不驗證 Email，可能有人用別人的 Email 註冊", response: "列為正式上線前必做；同一個 Email 的 Google 登入會合併到同一位會員。" },
        { risk: "重設密碼信寄不出去", response: "寄信服務以環境變數開關；正式店家上線前要設定寄信網域。" },
        { risk: "互動地圖只被當成裝飾，沒有人點", response: "預設停在品牌家鄉台灣並標示「點選產區看風味」；上線後追蹤互動率，偏低就改回精簡的產區文字卡，把版面留給選購入口。" },
        { risk: "示範資料被誤認為真實店家", response: "地址門牌、電話、匯款帳號都用明顯的佔位資料（00 號、0000），作品集標明為範例。" },
      ],
    },
    product: {
      problem: "小型咖啡品牌的商品介紹、零售訂單、企業採購與活動包場詢價都擠在社群訊息裡，需求問不完整、訂單與付款要人工對帳。",
      users: ["零售客人：想了解豆子風味、在線上買豆並查得到購買紀錄", "企業採購：辦公室或餐飲業者，需要月配與批發報價", "活動與送禮客戶：包場、外派吧台、客製禮盒"],
      goals: ["客人不用私訊就能完成選購與下單", "B2B 詢價一次問清楚，送出後直接分給負責的小組", "企業主可以看著範例，說出自己要增減什麼"],
      decisions: [
        { title: "諮詢依類別切換題組", why: "企業用豆要問設備與月用量，包場要問人數與動線，禮盒要問數量與交期；一張通用表單問不出報價需要的資訊。" },
        { title: "題目集中在一份設定檔", why: "畫面與伺服器驗證讀同一份，新增或修改題目只改一個檔案，不會出現畫面與檢查不一致。" },
        { title: "信用卡先不開放", why: "金流串接要簽約與審核；先用轉帳、貨到付款與門市付款驗證下單流程。" },
        { title: "內容寫在程式內，不做 CMS", why: "範例階段的商品與文章數量少，寫成資料檔可以直接上線；店家確定要自己維護時再接 CMS。" },
        { title: "產地介紹做成互動地圖，範疇只做點選", why: "商業目標是讓客人相信「這家選豆有講究」，再走向選購。假設動手點選比讀文字更能留下印象；為了當天交付、也不讓店家多一筆地圖服務費用與金鑰要管，只做 8 個產區點選與說明卡，縮放、搜尋都不做。成功指標是地圖互動率與點過產區後進入選購頁的比例，達標再加「選購這支豆子」連結。" },
      ],
    },
    engineering: {
      architecture: [
        { name: "會員", detail: "Better Auth + MongoDB adapter；Email 密碼至少 8 碼、重設連結 1 小時有效；Google 憑證有設定才顯示按鈕。" },
        { name: "交易", detail: "carts 與 orders 兩個集合；下單時從購物車重算金額、建立訂單編號、清空購物車；訂單狀態依付款方式決定。" },
        { name: "諮詢", detail: "lib/consult.ts 定義類別、題組、欄位型別與 showIf 條件；Server Action 依同一份設定驗證，存進 consultations 並標上負責小組。" },
        { name: "介面", detail: "d3-geo + world-atlas 畫世界地圖與咖啡帶；捲動視差在「減少動態效果」設定下停用。" },
      ],
      highlights: [
        { title: "條件顯示欄位", why: "選三聯式發票才要填統編、選外派吧台才要填地點；被隱藏的欄位不驗證也不存。" },
        { title: "地圖在伺服器端算好", why: "d3-geo 與 110m 世界地形只在伺服器把陸地、經緯線、回歸線算成 SVG 路徑，瀏覽器只拿到路徑字串與 8 個標點座標；不需要地圖服務金鑰，也不載入圖磚。產區標點可用滑鼠、點擊或鍵盤 Enter 切換。" },
        { title: "購物車帶入採購試算", why: "企業用豆類別可以一鍵把會員購物車整理成採購試算文字，放進需求說明。" },
      ],
    },
    issues: [
      {
        title: "表單被退回時，已勾選的標籤全部消失",
        situation: "諮詢表單有欄位填錯被退回時，風味偏好等複選標籤都變回未勾選。",
        cause: "退回時只把單選與文字欄位的值帶回畫面，複選欄位沒有帶回。",
        fix: "伺服器退回時把所有欄位的值一起回傳，畫面依回傳值還原，不分欄位型別。",
        result: "填錯一個欄位只需要改那一格，其他內容都保留。",
        phase: "製作期",
      },
      {
        title: "白色咖啡機在白背景上去背失敗",
        situation: "從 Unsplash 下載的 22 張照片中，有一張白色咖啡機放在白背景上，去背後邊緣破碎。",
        cause: "主體與背景顏色太接近，自動去背分不出邊界。",
        fix: "這張不採用，改用其他器材照片；所有照片的攝影師署名集中在照片來源頁。",
        result: "全站去背圖邊緣乾淨，授權來源可查。",
        phase: "製作期",
      },
    ],
    next: ["產區卡片加上「選購這支豆子」連結，把探索直接接到購買", "追蹤地圖互動次數與點過產區後進入選購頁的比例，驗證是否真的提高黏著度", "信用卡金流串接", "註冊 Email 驗證", "訂單與諮詢的營運後台（狀態更新、指派負責人）", "依店家實際資料替換品牌、地址與匯款資訊"],
  },
  {
    slug: "panel-pc",
    name: "MedTouch-215 Panel PC",
    category: "IPC 硬體 × 產品企劃",
    tagline: "以 IPC Panel PC 產品專員的角度，為急診與 ICU 護理站規劃一台 21.5 吋無風扇醫療觸控電腦：MRD 損益、PRD 規格取捨、5 年長供貨，加上可點擊的 16:9 實機畫面。",
    summary:
      "這是求職用的模擬產品企劃，主角是硬體，不是醫院軟體。MedTouch-215 鎖定急診與 ICU 護理站，要同時說服兩種人：臨床端的護理師要「戴著手套點得到、擦螢幕不誤觸、夜間不刺眼」，Buyer 端的資訊室與採購要「當機能遠端重啟、五年同料號不必重新認證」。整個作品做成一台 16:9 的實機畫面，分成五個分頁：臨床護理站（4 房 8 床總覽、用藥紀錄、護理紀錄、換班交接）、MIS 設備監控（Out-of-Band 遠端重置）、採購與長供貨（Locked BOM 與報價試算）、PRD 規格書 8 節、MRD 市場需求 8 節。所有規格都綁在同一條毛利紅線上：對 Medical SI 通路價 $1,150、COGS 上限 $747.5、基礎款毛利 35%。病人資料全部是示範資料。",
    status: "上線中",
    url: "https://panelpc.vercel.app",
    repo: "https://github.com/annice0801/PanelPC",
    startedAt: "2026-11-30",
    period: "2026/11/30 – 2026/12/01",
    release: "v1.0 實機原型＋PRD／MRD 上線 → v1.1 安規補強、通路定價與第二供應來源",
    domains: ["panel"],
    tradeoff: {
      pain: "護理站多用商用一體機：戴手套點不到、酒精擦拭會誤觸給藥確認、當機要 MIS 半夜跑病房；商用機 12–18 個月改款，每次都要重做 HIS 相容與安規驗證。",
      choice: "先定毛利紅線（通路價 $1,150、COGS ≤ $747.5、GM 35%），再逐項砍規格：i7 改 i5-1335UE、vPro 改 EC 管理晶片 OOB（$14 滿足遠端硬重置）、NFC 與條碼槍改選配；醫院標案門檻的 4 kV 隔離與抗菌外殼則保留，代價是基礎款不開放折扣。",
      result: "BOM 落在 $747，離紅線只剩 $0.5，議價只能用選配（毛利 ≥ 48%）或服務讓利。手套、擦拭誤觸、斷電、USB 熱插拔都寫成可量測的 EVT／DVT／PVT 出關條件，例如 2 層乳膠手套＋0.5 ml 食鹽水連點 100 次 ≥ 99%、1,000 次隨機斷電 OS 損毀 0 次。",
    },
    maintenance: {
      period: "2026/12/01 – 2026/12/01",
      summary: "補上醫療安規規格與系統定位（不是生理監視器）、通路定價改為 Medical SI 通路價、NPI 關卡加入觸控 IC 第二供應來源與缺料應變、臨床免責聲明、OOB 重置前檢查是否有人正在床邊操作；首頁加上作品導覽橫幅。",
    },
    role: ["產品定義與市場研究（MRD）", "規格與毛利取捨（PRD）", "NPI 驗收標準", "臨床與 MIS 雙視角原型", "前端與資料庫串接", "部署"],
    stack: ["Next.js 16 App Router", "TypeScript", "Tailwind CSS", "MongoDB", "Google OAuth（PKCE）", "Vercel"],
    accent: "#0e7490",
    cover: "/shots/pp-home.png",
    stats: [
      { value: "35%", label: "基礎款毛利紅線（COGS $747）" },
      { value: "5", label: "個分頁：臨床・MIS・採購・PRD・MRD" },
      { value: "8＋8", label: "節 PRD 與 MRD" },
      { value: "6,500", label: "行 TypeScript" },
    ],
    shots: [
      { src: "/shots/pp-home.png", title: "臨床護理站", caption: "1920×1080 實機畫面：4 房 8 床依房號分組，床卡標示出生年月日與身份（未成年、DNR、同名同姓）；右側是病人用藥紀錄，給藥要長按確認。上方是作品導覽橫幅，先告訴審閱者這是 IPC 硬體的產品企劃。" },
      { src: "/shots/pp-fleet.png", title: "MIS 設備監控", caption: "EC 管理晶片獨立於作業系統，Windows 當機時仍能回報溫度與電壓並遠端硬重置；重置前會提示幾秒前仍有臨床觸控，避免護理師正在床邊使用時被重開機。" },
      { src: "/shots/pp-buy.png", title: "採購與長供貨", caption: "2027 Q2 量產到 2032 Q2 的同料號供貨時程、Locked BOM，以及 5 年內商用機與本機的重驗次數比較；右側報價試算可勾選選配，看 50 台的總價與 5 年總持有成本。" },
      { src: "/shots/pp-prd1.png", title: "PRD：不做什麼與毛利取捨", caption: "每一列是「業務／客戶許願 → 最終 PRD 決策 → BOM 差額」；右側勾選選配、拉業務折扣，即時看毛利是否跌破 35% 紅線。" },
      { src: "/shots/pp-prd3.png", title: "PRD：HMI 狀態機", caption: "正常監控、緊急警示、夜間護眼、清潔鎖定四個狀態的進入條件、觸控與聲音行為；熱區下限 48 px、關鍵操作 88 px 長按 1 秒。" },
      { src: "/shots/pp-prd5.png", title: "PRD：NPI 驗收標準", caption: "EVT 20 台、DVT 80 台、PVT 300 台的出關條件全部寫成可量測數字，點選可模擬出關審查；另有第二供應來源與觸控 IC 缺料演練。" },
      { src: "/shots/pp-mrd0.png", title: "MRD：市場機會摘要", caption: "TAM US$3.3 億（報告區間 2.98–3.56 億）、SAM US$3,700 萬、第 3 年 SOM US$300 萬；切入點是醫療 IPC 大廠與商用一體機之間的價格空檔，並列出需要高層決策的 3 件事。" },
      { src: "/shots/pp-mobile.png", title: "手機版", caption: "實機畫面依螢幕等比縮放；手機上作品導覽橫幅完整顯示 5 行，可關閉。", device: "mobile" },
    ],
    adminShots: [],
    star: {
      situation: "醫院護理站常用商用一體機：護理師戴雙層手套、手沾食鹽水時點不到螢幕；每天酒精擦拭十次以上容易誤觸；夜班當機要 MIS 到現場重開。資訊室與採購則被商用機 12–18 個月改款拖著跑，每次都要重做 HIS 相容、映像檔與安規文件。",
      task: "以 IPC Panel PC 產品專員的角色，規劃一台醫療觸控電腦的完整提案：市場與損益（MRD）、規格與毛利取捨（PRD）、5 年長供貨承諾，以及讓臨床端與 Buyer 端都能自己點點看的互動原型。",
      action: "先把定價與毛利紅線定下來，所有規格都要回到 BOM 算帳：處理器、遠端管理、週邊、面板、電源逐項比較「客戶想要」與「最終決策」的成本差。臨床痛點轉成硬體與 HMI 規格（手套模式、清潔鍵鎖定、環境光自動夜間模式、LED 燈條），再寫成 EVT／DVT／PVT 可量測的出關條件。原型做成 16:9 實機畫面，病床與護理紀錄存進 MongoDB，只有擁有者帳號可以寫入。",
      result: "v1.0 兩天內上線：5 個分頁、PRD 8 節、MRD 8 節。基礎款 COGS $747、毛利 35.0%；選配毛利 ≥ 48%。所有數字（市場規模、競品價格）都標明來源或標示為推估。",
    },
    blocks: {
      api: "自建 /api（病房資料讀取與重設、床位更新、護理紀錄、稽核紀錄）；Google OAuth（PKCE）登入",
      ui: "Tailwind CSS、1920×1080 實機畫面等比縮放、機框與 LED 燈條、長按確認與倒數環、夜間低藍光主題",
      logic: "清潔鎖定與擦拭偵測、環境光遲滯切換、警報接手與 2／4 分鐘自動升級、藥物—疾病禁忌攔截、毛利與報價試算",
      memory: "MongoDB（patients、nursing_notes 只新增不修改、audit_log、users／sessions）；警報、呼叫與換班狀態只在記憶體",
    },
    arch: [
      { title: "使用者端", nodes: [{ name: "臨床護理站", note: "床位、用藥、護理紀錄、換班" }, { name: "MIS 設備監控", note: "OOB 遠端重置" }, { name: "採購・PRD・MRD", note: "試算與規格文件" }] },
      { title: "Next.js on Vercel", nodes: [{ name: "/api/ward、/api/beds/[id]" }, { name: "/api/notes、/api/audit" }, { name: "denyUnlessWriter", note: "401／403 寫入檢查" }, { name: "/api/auth/*", note: "Google PKCE＋資料庫 session" }] },
      { title: "外部服務與資料", nodes: [{ name: "MongoDB Atlas" }, { name: "Google OAuth" }] },
    ],
    security: [
      { title: "寫入權限", why: "所有寫入資料庫的 API 共用同一個檢查：未登入回 401、不是擁有者帳號回 403；訪客可以操作畫面，但不會存檔。" },
      { title: "登入憑證", why: "Google 登入走 PKCE；session 存在資料庫，cookie 設為 HTTP-only、SameSite=Lax，前端程式讀不到。" },
      { title: "只用示範資料", why: "病人、照護者與護理師全部是虛構資料，電話以遮罩顯示；頁面標示為示意資料，不接真實 HIS。" },
      { title: "可追溯", why: "護理紀錄只新增不修改，重要操作另寫稽核紀錄；規格面上相機只解碼條碼，不錄影、不收音。" },
    ],
    performance: [
      { title: "一次排版、整體縮放", why: "畫面固定以 1920×1080 排版，再依視窗等比縮放，桌機與手機看到的是同一台機器，不必為每種寬度各做一套版面。" },
      { title: "深層連結", why: "網址 #fleet、#buy、#prd0–#prd7、#mrd0–#mrd7 直接開到指定分頁，面試時可以直接貼某一節給對方。" },
    ],
    lens: {
      insight: "醫院買的不是一台觸控電腦，而是「護理師戴手套也能用」加上「資訊室五年不用重新驗證」；產品要同時對護理部與資訊室說話，價格還要守在醫療大廠與商用機之間。",
      roi: [
        "痛點：手套點不到、擦拭誤觸給藥確認、當機要派人跑病房、商用機改款就要重驗",
        "驗證指標：每項痛點都對到 NPI 可量測的出關條件（手套連點 ≥ 99%、遠端重置 100 次成功率 100%、隨機斷電 1,000 次 OS 損毀 0 次）；MRD 以台灣醫院數由下而上交叉驗證市場規模",
        "實測調整：加入 LED 燈條、4 kV 隔離與抗菌外殼後 COGS 逼近紅線，基礎款改為不開放折扣；相機標配會破毛利，改為 $39 選配",
      ],
      api: "自建 REST 路由，寫入一律經過 401／403 檢查；生命徵象規格上由中央系統以 HL7 拋轉顯示，本機不接導線、不做診斷",
      tools: "未使用 AI、Tool Use 或 MCP：原型的警報升級、禁忌攔截與毛利試算都是可預期的規則",
      state: "畫面：正常監控 ⇄ 緊急警示 ⇄ 夜間護眼，清潔鎖定可從任一狀態進入並回到原狀態；警報：響起 → 長按接手 → 評估結案（誤報／觀察／通報醫師），2 分鐘推播組長、4 分鐘自動撥值班醫師",
      edges: ["通報醫師有 5 秒取消窗；20 秒未接轉二線；10 分鐘內同一床重複通報會被擋下", "OOB 硬重置要二次確認加護理長 PIN，並提示幾秒前仍有臨床觸控"],
    },
    pm: {
      timeline: [
        { date: "11/30", phase: "定位與形式", detail: "第一版做成投影片被否決，改為 16:9 實機畫面；定下兩種使用者（臨床與 Buyer）與價格、毛利紅線。" },
        { date: "11/30", phase: "臨床與 MIS 原型", detail: "床位總覽、用藥紀錄、警報接手與升級、護理紀錄、換班交接；MIS 設備監控與 OOB 遠端重置、採購與長供貨。" },
        { date: "11/30", phase: "PRD／MRD 與資料庫", detail: "PRD 規格取捨、HMI 狀態機、異常防呆、NPI 驗收；MRD 市場規模、痛點、競品與損益；床位與護理紀錄存進 MongoDB，加上 Google 登入與寫入權限。" },
        { date: "12/01", phase: "第一版上線", detail: "部署到 Vercel，推上 GitHub。" },
        { kind: "maintenance", date: "12/01", phase: "安規與通路補強", detail: "醫療安規規格與系統定位、Medical SI 通路定價、第二供應來源與缺料應變、臨床免責聲明、OOB 重置前檢查；加上作品導覽橫幅。" },
      ],
      scopeIn: ["臨床護理站互動原型", "MIS 設備監控與 OOB", "採購、長供貨與報價試算", "PRD 8 節", "MRD 8 節", "床位與護理紀錄存檔（擁有者帳號）"],
      scopeOut: ["實際硬體與韌體：本作品是企劃與原型", "串接真實 HIS／NIS：只用示範資料", "生理監視與診斷：本機定位為 HIS 終端，不是 Class II 監視器", "角色權限表：目前只有擁有者可寫入"],
      risks: [
        { risk: "審閱者誤以為是醫院軟體", response: "首頁加上作品導覽橫幅，3 秒內說明這是 IPC 硬體的產品企劃，並提供 MRD、PRD、OOB、臨床原型四個捷徑。" },
        { risk: "市場與競品數字沒有公開來源", response: "TAM 取多份報告的區間中位；競品多為詢價制，只有一家有公開價，其餘一律標示推估。" },
        { risk: "毛利緩衝太薄", response: "基礎款不開放折扣，議價只能用選配或服務；單價漲幅 > 5% 就重算 COGS，破紅線即啟動副料或調整規格。" },
        { risk: "原型被當成醫療器材", response: "畫面標示示意資料與臨床免責聲明；規格明寫不接導線、不是主要警報系統。" },
      ],
    },
    product: {
      problem: "護理站電腦夾在兩種選擇之間：商用一體機便宜但不合規、戴手套難用、常改款；醫療 IPC 大廠合規但終端價 $2,000–3,200。",
      users: ["急診／ICU 護理師：戴雙層手套、每天擦拭螢幕十次以上、夜間關燈查房", "醫院資訊室 MIS：負責全院終端維運，最怕半夜當機與改款重驗", "採購：要比較 5 年總持有成本，並滿足標案資格條件"],
      goals: ["戴手套與濕手都能準確操作，擦拭不會誤觸", "OS 當機時可遠端硬重置，40 秒內恢復", "5 年同料號，不因改款重新認證", "守住基礎款 35% 毛利"],
      decisions: [
        { title: "處理器選 i5-1335UE 而非 i7", why: "i7 要加大散熱、機構成本 +18%，還會跳到較高的作業系統授權級距；HIS 屬網頁與 2D 負載，i7 沒有實質體驗提升。" },
        { title: "遠端管理用 EC 晶片，不用完整 vPro", why: "vPro 要專用 CPU 料號與主板 +$60，多數醫院也沒有建 AMT 伺服器；EC 管理晶片 $14 就能滿足「當機可遠端重啟」的核心需求。" },
        { title: "週邊改成模組化選配", why: "各院卡機與條碼規格不同；NFC 與條碼槍改選配讓標準版 BOM 降 $45，選配本身毛利 ≥ 48%。" },
        { title: "4 kV 隔離與抗菌外殼照做", why: "醫院標案常把它們列為資格條件，缺了就進不了評選；代價是 COGS $741 → $747，基礎款因此不開放折扣。" },
        { title: "觸控 IC 與面板用不同的備援策略", why: "觸控 IC 在 EVT 就預留 pin-to-pin 相容，每台多約 $0.6，換來量產期可直接切換、免重新認證；面板換來源會牽動機構與光學，改用長供貨協議、最後訂購與 6 個月安全庫存。" },
      ],
    },
    engineering: {
      architecture: [
        { name: "畫面", detail: "Stage 以 1920×1080 加機框排版，依視窗等比縮放；DeviceProvider 管理照度、清潔鎖定、警報、換班等共用狀態。" },
        { name: "資料", detail: "MongoDB 的 patients 以床號為 _id；nursing_notes 只新增；audit_log 記錄操作；meta 記錄最後一次重設示範資料的時間。" },
        { name: "權限", detail: "Google OAuth PKCE 登入、資料庫 session；寫入 API 共用 denyUnlessWriter，只有 OWNER_EMAILS 可以存檔。" },
        { name: "文件", detail: "PRD 與 MRD 各自是元件章節，網址 hash 直接切換；選配毛利、報價與市場敏感度都在畫面上即時計算。" },
      ],
      highlights: [
        { title: "長按與倒數環", why: "清潔鍵長按 2 秒鎖定觸控 30 秒、給藥與警報確認長按 1 秒，同一個 useHold 處理按壓進度與取消。" },
        { title: "環境光遲滯", why: "低於 20 lux 持續 5 秒才切夜間、高於 50 lux 持續 5 秒才切回，避免光線在門檻附近時畫面閃爍。" },
        { title: "換班交接", why: "點選護理師後可用相機掃員工證（瀏覽器支援時用 BarcodeDetector）、RFID 或工號加 PIN，系統自動產生 8 床交班摘要，雙方長按確認。" },
      ],
    },
    issues: [
      {
        title: "第一版做成投影片，看不出是一台機器",
        situation: "最早把 PRD 與市場分析做成一頁頁投影片。",
        cause: "投影片只能「講」規格，看的人感受不到手套模式、清潔鎖定、夜間模式在現場是什麼樣子。",
        fix: "整個作品改成 16:9 的實機畫面，規格文件收進機器裡的 PRD／MRD 分頁，臨床與 MIS 功能都能直接點。",
        result: "同一個網址可以同時展示硬體特性、軟體互動與商業文件。",
        phase: "製作期",
      },
      {
        title: "標案資格條件把毛利吃光",
        situation: "加入 LED 燈條（+$6）、4 kV 隔離 I/O（+$4）與抗菌外殼（+$2）後，COGS 從 $735 升到 $747。",
        cause: "這三項都是現場或標案需要的，但基礎款毛利本來就只比 35% 紅線高一點。",
        fix: "三項保留，基礎款改為不開放折扣，議價只能用選配或服務讓利；相機標配會破紅線，改成 $39 選配。",
        result: "基礎款毛利 35.0%，業務可在報價試算裡看到哪些折扣會跌破紅線。",
        phase: "製作期",
      },
      {
        title: "經 SI 通路銷售，毛利被重複計算",
        situation: "醫院多半透過 Medical SI 採購，原本的定價把 SI 的加價也算進本案毛利。",
        cause: "沒有區分「對 SI 的通路價」與「醫院終端價」。",
        fix: "$1,150 重新定義為對 SI 的通路價，SI 加價 20–25% 另計（醫院終端約 $1,450）；本案毛利一律以通路價計算。",
        result: "MRD、PRD 與採購頁的價格口徑一致，終端價與競品比較也更清楚。",
        phase: "維護期",
      },
      {
        title: "審閱者以為這是醫院系統",
        situation: "一打開就是病床與用藥畫面，容易被當成護理資訊系統的作品。",
        cause: "首頁沒有說明這是硬體產品企劃，臨床畫面又是最先看到的。",
        fix: "加上可關閉的作品導覽橫幅，說明這是 IPC Panel PC 產品專員的模擬企劃，並提供 MRD、PRD、OOB、臨床原型四個捷徑。",
        result: "看的人第一眼就知道要從哪個角度看，也能直接跳到想看的章節。",
        phase: "維護期",
      },
    ],
    next: ["角色權限表：護理師、護理長、MIS 各自能寫入的範圍", "警報、呼叫與換班狀態改為存進資料庫", "延伸 15.6 吋與 24 吋，同一主板攤提開發費用", "以實際競品報價更新 MRD 推估值"],
  },
];

const order = ["panel-pc", "blueprintflow", "yieldtruth", "offermate", "jargonbridge", "collab-office", "island-coffee", "taste-trace", "parenting-lab"];
export const projects = [...allProjects].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
