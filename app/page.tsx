import Image from "next/image";
import Link from "next/link";
import { AdminView } from "@/components/admin-view";
import { ProjectCards, type CardData } from "@/components/project-cards";
import { Reveal } from "@/components/reveal";
import { projects } from "@/lib/projects";

const identities = ["產品經理 Product Manager", "AI 應用與數位專案交付", "FinTech × B2B／B2C SaaS", "經濟學・財務背景"];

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
    proof: "本站每個專案皆附可線上閱讀、可列印的 PRD，從案例頁直接開啟；切換工程師視角，可看到每個產品的狀態流轉與例外處理。",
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

const securityRules = [
  { title: "金鑰不落地", body: "使用者自備的金鑰只存在瀏覽器，由標頭帶入、伺服器用完即丟" },
  { title: "API 嚴格驗證", body: "未登入回 401、權限不足回 403，頁面與 API 共用同一份權限表" },
  { title: "登入憑證保護", body: "HTTP-only、SameSite=Lax cookie，憑證內只放使用者 ID" },
  { title: "最小化個資", body: "錯誤日誌寫入前自動遮蔽金鑰與 token" },
  { title: "分權與稽核", body: "擁有者、管理員、唯讀客服分開授權，每次修改留下紀錄" },
  { title: "測試與正式分離", body: "測試使用獨立資料庫；本站後台截圖全部使用假資料" },
];

export default function Home() {
  const cards: CardData[] = projects.map((p) => ({
    slug: p.slug,
    name: p.name,
    category: p.category,
    tagline: p.tagline,
    status: p.status,
    url: p.url,
    repo: p.repo,
    accent: p.accent,
    cover: p.cover,
    period: p.period,
    release: p.release,
    lens: p.lens,
    scopeIn: p.pm.scopeIn.length,
    scopeOut: p.pm.scopeOut[0].split("：")[0],
    // Sprint 里程碑：v1.0 開發的最後三個節點，加上最新一次上線後迭代
    sprints: [...p.pm.timeline.filter((m) => m.kind !== "maintenance").slice(-3), ...p.pm.timeline.filter((m) => m.kind === "maintenance").slice(-1)].map((m) => ({
      date: m.date,
      phase: m.phase,
      maintenance: m.kind === "maintenance",
    })),
  }));

  return (
    <>
      {/* ───────── 主畫面：一句話說清楚我是誰 ───────── */}
      <section className="paper-grain relative flex min-h-[calc(100svh-3.5rem)] items-center overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.25em] text-ink-soft">ANNICE · PRODUCT &amp; PROJECT MANAGER</p>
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
              <Link href="#work" className="rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-paper hover:bg-ink/85">
                查看產品案例 ↓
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

      {/* ───────── 作品：雙視角切換 ───────── */}
      <section id="work" className="border-t border-line bg-paper-2/50">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.25em] text-ink-soft">SELECTED WORK</p>
            <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">產品案例</h2>
            <p className="mt-3 text-ink-soft">B2B 與職場 SaaS 在前，生活類產品在後。每個案例都附 PRD；切換 PM／工程視角，看同一個產品的兩種讀法。</p>
          </Reveal>
          <ProjectCards cards={cards} />
        </div>
      </section>

      {/* ───────── 後台監控模式 ───────── */}
      <AdminView>
        <div>
          <h3 className="font-mono text-sm tracking-wider text-[#8b949e] uppercase">Delivery・交付時程</h3>
          <div className="mt-4 overflow-x-auto">
            <Gantt />
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="font-mono text-sm tracking-wider text-[#8b949e] uppercase">Iterations・Sprint 里程碑</h3>
            <table className="mt-4 w-full text-sm">
              <thead className="text-left font-mono text-xs text-[#8b949e]">
                <tr className="border-b border-[#2b2f36]">
                  <th className="py-2 pr-3 font-normal">專案</th>
                  <th className="py-2 font-normal">版本里程碑</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p.slug} className="border-b border-[#2b2f36] align-top">
                    <td className="py-2.5 pr-3 font-medium whitespace-nowrap">{p.name}</td>
                    <td className="py-2.5 text-[#c9d1d9]">{p.release}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h3 className="font-mono text-sm tracking-wider text-[#8b949e] uppercase">Security・資安檢查</h3>
            <ul className="mt-4 space-y-2">
              {securityRules.map((r) => (
                <li key={r.title} className="flex gap-3 text-sm">
                  <span className="mt-0.5 text-[#3fb950]">✓</span>
                  <span>
                    <span className="font-semibold">{r.title}</span>
                    <span className="text-[#8b949e]">　{r.body}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <h3 className="font-mono text-sm tracking-wider text-[#8b949e] uppercase">Consoles・專案管理後台（假資料拍攝）</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {projects
              .filter((p) => p.adminShots.length > 0)
              .map((p) => (
                <Link key={p.slug} href={`/projects/${p.slug}#admin`} className="group overflow-hidden rounded-lg border border-[#2b2f36] bg-[#1b1f26] hover:border-[#3b424d]">
                  <Image src={p.adminShots[0].src} alt={`${p.name} 後台`} width={1440} height={900} sizes="(min-width: 640px) 50vw, 100vw" className="block h-auto w-full opacity-90 transition group-hover:opacity-100" />
                  <p className="flex items-center justify-between px-4 py-3 text-sm">
                    <span className="font-semibold">{p.name}</span>
                    <span className="font-mono text-xs text-[#58a6ff]">{p.adminShots.length} 個畫面 →</span>
                  </p>
                </Link>
              ))}
          </div>
        </div>
      </AdminView>
    </>
  );
}

// 甘特圖：2026/09/15 到 11/30，實心為製作期、斜線為維護期（深色後台樣式）
function Gantt() {
  const start = new Date("2026-09-15").getTime();
  const total = 76;
  const pos = (d: string) => ((new Date(d).getTime() - start) / 86400000 / total) * 100;
  // 期間文字「2026/09/23 – 2026/09/24」轉成起訖日期；「開發中」畫到圖表最右邊
  const range = (period: string): [string, string] => {
    const [a, b] = period.split("–").map((x) => x.trim().replaceAll("/", "-"));
    const end = /^\d/.test(b) ? new Date(new Date(b).getTime() + 86400000).toISOString().slice(0, 10) : "2026-11-30";
    return [a, end];
  };
  const months = [
    { label: "9/15", at: "2026-09-15" },
    { label: "10/01", at: "2026-10-01" },
    { label: "10/15", at: "2026-10-15" },
    { label: "11/01", at: "2026-11-01" },
    { label: "11/15", at: "2026-11-15" },
    { label: "11/30", at: "2026-11-30" },
  ];
  return (
    <div className="min-w-[560px] rounded-lg border border-[#2b2f36] bg-[#1b1f26] p-5">
      <div className="relative ml-28 h-5 text-[11px] text-[#8b949e]">
        {months.map((m) => (
          <span key={m.label} className="absolute -translate-x-1/2 font-mono" style={{ left: `${pos(m.at)}%` }}>
            {m.label}
          </span>
        ))}
      </div>
      <div className="mt-3 space-y-3">
        {projects.map((p) => {
          const [a, b] = range(p.period);
          const m = p.maintenance && range(p.maintenance.period);
          return (
            <div key={p.slug} className="flex items-center">
              <span className="w-28 shrink-0 text-sm">{p.name}</span>
              <div className="relative h-6 flex-1 rounded bg-white/[0.04]">
                <span className="absolute inset-y-1 rounded" style={{ left: `${pos(a)}%`, width: `${pos(b) - pos(a)}%`, background: p.accent }} />
                {m && (
                  <span
                    className="absolute inset-y-1 rounded border"
                    style={{
                      left: `${pos(m[0])}%`,
                      width: `${pos(m[1]) - pos(m[0])}%`,
                      borderColor: p.accent,
                      background: `repeating-linear-gradient(135deg, ${p.accent}88 0 4px, transparent 4px 8px)`,
                    }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-4 font-mono text-xs text-[#8b949e]">實心＝v1.0 MVP 開發・斜線＝上線後迭代・CollabOffice 開發中</p>
    </div>
  );
}
