import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { AdminView } from "@/components/admin-view";
import { ProjectGrid, type GridCard } from "@/components/project-grid";
import { Reveal } from "@/components/reveal";
import { domains, projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "產品案例",
  description: "每個案例精簡成三段：商業痛點、我的關鍵取捨、實作結果與防呆；可依領域篩選。",
};

const securityRules = [
  { title: "金鑰不落地", body: "使用者自備的金鑰只存在瀏覽器，由標頭帶入、伺服器用完即丟" },
  { title: "API 嚴格驗證", body: "未登入回 401、權限不足回 403，頁面與 API 共用同一份權限表" },
  { title: "登入憑證保護", body: "HTTP-only、SameSite=Lax cookie，憑證內只放使用者 ID" },
  { title: "最小化個資", body: "錯誤日誌寫入前自動遮蔽金鑰與 token" },
  { title: "分權與稽核", body: "擁有者、管理員、唯讀客服分開授權，每次修改留下紀錄" },
  { title: "測試與正式分離", body: "測試使用獨立資料庫；本站後台截圖全部使用假資料" },
];

export default function ProjectsPage() {
  const cards: GridCard[] = projects.map(({ slug, name, category, status, url, repo, accent, cover, release, domains, tradeoff }) => ({
    slug,
    name,
    category,
    status,
    url,
    repo,
    accent,
    cover,
    release,
    domains,
    tradeoff,
  }));

  return (
    <>
      <section className="paper-grain border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.25em] text-ink-soft">SELECTED WORK</p>
            <h1 className="mt-4 font-serif text-3xl font-bold sm:text-5xl">產品案例</h1>
            <p className="mt-4 max-w-3xl leading-7 text-ink-soft">
              每個案例只講三件事：
              <span className="font-semibold text-ink">商業痛點 ➔ 我的關鍵取捨（為什麼砍功能／改架構）➔ 實作結果與防呆</span>
              。完整的 PRD、時程、架構與問題排除紀錄都在案例頁。
            </p>
          </Reveal>
          <ProjectGrid cards={cards} filters={domains} />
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

// 甘特圖：2026/09/15 到 12/10，實心為製作期、斜線為維護期（深色後台樣式）
function Gantt() {
  const start = new Date("2026-09-15").getTime();
  const total = 86;
  const pos = (d: string) => ((new Date(d).getTime() - start) / 86400000 / total) * 100;
  // 期間文字「2026/09/23 – 2026/09/24」轉成起訖日期；「開發中」畫到圖表最右邊
  const range = (period: string): [string, string] => {
    const [a, b] = period.split("–").map((x) => x.trim().replaceAll("/", "-"));
    const end = /^\d/.test(b) ? new Date(new Date(b).getTime() + 86400000).toISOString().slice(0, 10) : "2026-12-10";
    return [a, end];
  };
  const months = [
    { label: "9/15", at: "2026-09-15" },
    { label: "10/01", at: "2026-10-01" },
    { label: "10/15", at: "2026-10-15" },
    { label: "11/01", at: "2026-11-01" },
    { label: "11/15", at: "2026-11-15" },
    { label: "12/01", at: "2026-12-01" },
    { label: "12/10", at: "2026-12-10" },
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
