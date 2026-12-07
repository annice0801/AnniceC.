import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { domains, projects } from "@/lib/projects";

const identities = ["產品經理／專案交付", "具前端原型開發能力", "FinTech × B2B／B2C SaaS", "經濟學・財務背景"];

// 核心職能：PM 的工作方法；技術標籤放在「工作方法」區塊最後，作為能和工程團隊對話的底氣
const competencies = ["PRD 撰寫", "User Story・驗收標準", "UAT 規劃與執行", "Agile／Scrum", "範疇與風險管理", "利害關係人溝通", "KPI 與數據指標", "成本與訂價模型", "權限與資安合規"];
const productTools = ["PRD", "Flowchart", "Wireframe", "State Machine", "UAT", "GA / Funnel Analysis"];
const techFluency = ["REST API", "JSON Schema", "RBAC 權限控管", "MongoDB", "OpenAI / Claude API", "Token 成本治理"];

// 交付實績：只放可以在本站查證的數字
const facts = [
  { value: String(projects.length), label: "個可驗證產品原型", note: "Interactive MVP／POC，皆附案例頁" },
  { value: String(projects.length), label: "份完整 PRD", note: "修訂表、流程、wireframe、指標" },
  { value: "v1.0 → v1.1", label: "上線後持續迭代", note: "依實測發現的問題排入下一版" },
  { value: "3 種", label: "後台角色分權", note: "擁有者・管理員・唯讀客服" },
];

// 關於我：四個工作環，各自對應一個企業常見的痛點
const modules = [
  {
    no: "01",
    title: "產品策略 × 商業價值",
    color: "#c2502e",
    pain: "功能越做越多，卻說不出對營收與成本的影響。",
    how: "以經濟學與財務背景看產品：先定義目標使用者與成功指標，再把單位成本、轉換漏斗與定價放進需求，讓每個功能都能回答「值不值得做」。",
    proof: "過往主導商業專案將預算偏差壓在 ±3% 內、數位投放提升互動率 35%；OfferMate 則以「開始 → 完成 → 下載診斷書」漏斗驗證價值，並記錄每場 AI 成本作為定價依據。",
  },
  {
    no: "02",
    title: "需求管理 × PRD",
    color: "#a8863f",
    pain: "需求靠口頭傳遞，業務、設計與工程各自解讀。",
    how: "將模糊業務需求拆解為完整 PRD：修訂追蹤、背景、功能清單、流程圖、wireframe 與非功能需求，並明確寫下「這一版不做什麼」；必要時直接製作可互動 POC 對齊共識。",
    proof: "本站每個專案皆附可線上閱讀、可列印的 PRD，從案例頁直接開啟；案例頁另附架構圖、上線時程與問題排除紀錄。",
  },
  {
    no: "03",
    title: "敏捷交付 × UAT 驗收",
    color: "#0f766e",
    pain: "需求一路膨脹，上線前才發現不符預期。",
    how: "先鎖定最小可行範圍（MVP）交付，上線後依實測數據與回饋排入 Roadmap 迭代；同時建立變更單機制與階段驗收標準（DoD），上線前在獨立測試資料庫依不同角色逐一跑過 UAT 情境。",
    proof: "曾以此機制統籌 10+ 合作團隊零追加紛爭；Blueprintflow 驗收時以未核准帳號實測，主動抓出可讀到真實社區資料的漏洞並修正為示範資料隔離。",
  },
  {
    no: "04",
    title: "營運治理 × 流程自動化",
    color: "#4a6a9b",
    pain: "產品上線後，營運、客服與權限管理全靠人工與工程師手動處理。",
    how: "在需求階段就同步規劃後台與服務流：角色分權、稽核紀錄、自動化分流與異常防呆，讓營運團隊不必改程式就能穩定運作。",
    proof: "曾建置 LINE 自動化服務流減少 60% 人工諮詢，並將上萬筆財務對帳由 3 天縮至 0.5 天（近六年零稽核缺失）；OfferMate 與 Taste-Trace 亦實作多層角色授權與用量追蹤後台。",
  },
];


export default function Home() {
  return (
    <>
      {/* ───────── 主畫面：一句話說清楚我是誰 ───────── */}
      <section className="paper-grain relative flex min-h-[calc(100svh-3.5rem)] items-center overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.25em] text-ink-soft">ANNICE · PRODUCT &amp; PROJECT MANAGER</p>
            <p className="mt-3 text-base font-semibold sm:text-lg">
              產品經理／專案交付
              <span className="whitespace-nowrap font-normal text-ink-soft">（具前端原型開發能力）</span>
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-6 max-w-4xl font-serif text-[2.1rem] leading-[1.3] font-bold tracking-tight sm:text-5xl lg:text-6xl">
              從商業目標
              <br className="sm:hidden" />
              <span className="whitespace-nowrap">到上線驗收，</span>
              <br />
              讓每一次交付
              <br className="sm:hidden" />
              <span className="whitespace-nowrap text-accent">都可被衡量</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 max-w-3xl font-mono text-sm leading-6 text-ink-soft sm:text-base">
              Product &amp; Project Manager | FinTech &amp; B2B/B2C SaaS | PRD, UAT &amp; Agile Delivery
            </p>
            <p className="mt-4 max-w-2xl leading-7 text-ink-soft">
              我把模糊的商業需求，整理成工程團隊能直接執行的 PRD 與驗收標準；先用可驗證產品原型（Interactive MVP／POC）驗證假設，再以敏捷迭代控管範疇與時程，上線前以 UAT 把關品質。
            </p>
          </Reveal>
          <Reveal delay={240}>
            <ul className="mt-8 flex flex-wrap gap-2">
              {identities.map((t) => (
                <li key={t} className="rounded-full border border-ink/20 bg-white/60 px-3.5 py-1.5 text-sm font-medium">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={300}>
            <ul className="mt-5 flex max-w-3xl flex-wrap gap-1.5" aria-label="核心職能">
              {competencies.map((t) => (
                <li key={t} className="rounded-md bg-ink/[0.06] px-2 py-1 text-xs text-ink">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/projects" className="rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-paper hover:bg-ink/85">
                查看產品案例 →
              </Link>
              <Link href="#about" className="rounded-full border border-ink/25 px-7 py-3.5 text-sm font-medium hover:border-ink">
                我的工作方法
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────── 交付實績 ───────── */}
      <section className="border-t border-line">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-8 px-4 py-12 sm:px-6 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 70}>
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <p className="font-serif text-3xl font-bold whitespace-nowrap text-accent sm:text-4xl">{f.value}</p>
                <p className="mt-2 text-sm font-semibold">{f.label}</p>
                <p className="mt-1 text-xs leading-5 text-ink-soft">{f.note}</p>
              </dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* ───────── 關於我：四個 PM 能力模組 ───────── */}
      <section id="about" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.25em] text-ink-soft">HOW I WORK</p>
            <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">
              <span className="whitespace-nowrap">從 0→1 交付</span>
              <span className="whitespace-nowrap">到 1→N 優化：</span>
              <br className="sm:hidden" />
              <span className="whitespace-nowrap">我的四個工作環</span>
            </h2>
            <p className="mt-5 max-w-3xl leading-8 text-ink-soft">
              具備經濟學背景與 8 年跨領域營運、專案控管實務，並能親手以 AI 工具做出可互動原型。無論面對企業內部流程改造或 0→1 數位產品上線，我專注把模糊期待變成算得出 ROI、驗收得過的實際成果。
            </p>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {modules.map((m, i) => (
              <Reveal key={m.no} delay={i * 90} className="flex flex-col rounded-2xl border border-line bg-white/55 p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs" style={{ color: m.color }}>{m.no}</span>
                  <span className="h-px flex-1" style={{ background: `${m.color}55` }} />
                </div>
                <h3 className="mt-4 font-serif text-xl font-bold sm:text-2xl" style={{ color: m.color }}>{m.title}</h3>
                <p className="mt-5 text-xs font-semibold tracking-wide text-ink-soft">企業痛點</p>
                <p className="mt-1 font-medium leading-7">{m.pain}</p>
                <p className="mt-4 text-xs font-semibold tracking-wide text-ink-soft">我的做法</p>
                <p className="mt-1 leading-7 text-ink-soft">{m.how}</p>
                <p className="mt-auto pt-5">
                  <span className="block rounded-lg px-3.5 py-3 text-sm leading-6" style={{ background: `${m.color}12` }}>
                    <span className="font-semibold" style={{ color: m.color }}>實證　</span>
                    {m.proof}
                  </span>
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <dl className="mt-10 space-y-2 font-mono text-xs leading-6 text-ink-soft">
              <div>
                <dt className="inline font-sans font-semibold text-ink">產品規劃與數據：</dt>
                <dd className="inline">{productTools.join(" · ")}</dd>
              </div>
              <div>
                <dt className="inline font-sans font-semibold text-ink">技術對接理解：</dt>
                <dd className="inline">
                  {techFluency.join(" · ")}
                  <span className="font-sans">（具 Next.js 原型實作能力）</span>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ───────── 作品入口：完整案例在 /projects ───────── */}
      <section id="work" className="border-t border-line bg-paper-2/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-[0.25em] text-ink-soft">SELECTED WORK</p>
              <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">{projects.length} 個產品案例</h2>
              <p className="mt-3 leading-7 text-ink-soft">每個案例精簡成三段：商業痛點 ➔ 我的關鍵取捨 ➔ 實作結果與防呆，並附完整 PRD。</p>
            </div>
            <Link href="/projects" className="rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-paper hover:bg-ink/85">
              看全部案例 →
            </Link>
          </Reveal>
          <Reveal delay={100}>
            <ul className="mt-8 flex flex-wrap gap-2">
              {domains.map((d) => (
                <li key={d.id}>
                  <Link href={`/projects?d=${d.id}`} className="block rounded-full border border-ink/20 bg-white/60 px-4 py-2 text-sm font-medium hover:border-ink">
                    {d.label}
                    <span className="ml-1.5 font-mono text-xs text-ink-soft">{projects.filter((p) => p.domains.includes(d.id)).length}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

    </>
  );
}
