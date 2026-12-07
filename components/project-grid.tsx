"use client";

// 作品頁：上方領域篩選鈕＋精簡小卡（商業痛點 → 關鍵取捨 → 實作結果與防呆）
// 篩選結果寫進網址 ?d=fintech，方便直接把某個領域的連結貼給對方

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Domain, Project } from "@/lib/projects";

// 只傳小卡需要的欄位給瀏覽器
export type GridCard = Pick<Project, "slug" | "name" | "category" | "status" | "url" | "repo" | "accent" | "cover" | "release" | "domains" | "tradeoff">;

type Filter = Domain | "all";

export function ProjectGrid({ cards, filters }: { cards: GridCard[]; filters: { id: Domain; label: string }[] }) {
  const [filter, setFilter] = useState<Filter>("all");

  // 進頁時讀取網址上的篩選條件
  useEffect(() => {
    const d = new URLSearchParams(window.location.search).get("d");
    if (d && filters.some((f) => f.id === d)) setFilter(d as Domain);
  }, [filters]);

  function choose(next: Filter) {
    setFilter(next);
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("d");
    else url.searchParams.set("d", next);
    window.history.replaceState(null, "", url);
  }

  const shown = filter === "all" ? cards : cards.filter((c) => c.domains.includes(filter));
  const options: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "全部", count: cards.length },
    ...filters.map((f) => ({ ...f, count: cards.filter((c) => c.domains.includes(f.id)).length })),
  ];

  return (
    <>
      <div role="tablist" aria-label="依領域篩選" className="mt-8 flex flex-wrap gap-2">
        {options.map((o) => {
          const on = o.id === filter;
          return (
            <button
              key={o.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => choose(o.id)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${on ? "border-ink bg-ink text-paper" : "border-ink/20 bg-white/60 hover:border-ink"}`}
            >
              {o.label}
              <span className={`ml-1.5 font-mono text-xs ${on ? "text-paper/70" : "text-ink-soft"}`}>{o.count}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((p) => (
          <article key={p.slug} className="lens-in flex flex-col overflow-hidden rounded-2xl border border-line bg-white/60">
            <Link href={`/projects/${p.slug}`} className="group relative block aspect-[16/8] overflow-hidden border-b border-line bg-paper-2">
              {p.cover ? (
                <Image src={p.cover} alt={`${p.name} 畫面`} fill sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover object-top transition duration-700 group-hover:scale-[1.03]" />
              ) : (
                <div className="flex h-full items-center justify-center font-serif text-2xl font-bold" style={{ background: `${p.accent}14`, color: p.accent }}>
                  {p.name}
                </div>
              )}
            </Link>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full px-2.5 py-1 font-medium text-white" style={{ background: p.accent }}>
                  {p.category}
                </span>
                <span className={`rounded-full border px-2.5 py-1 ${p.status === "上線中" ? "border-emerald-700/30 text-emerald-800" : "border-amber-700/30 text-amber-800"}`}>● {p.status}</span>
              </div>
              <h2 className="mt-3 font-serif text-xl font-bold sm:text-2xl">{p.name}</h2>
              <p className="mt-1 font-mono text-[11px] leading-5 text-ink-soft">{p.release}</p>

              <ol className="mt-5 space-y-4 border-t border-line pt-5 text-sm leading-6">
                <Step no="1" label="商業痛點" accent={p.accent}>{p.tradeoff.pain}</Step>
                <Step no="2" label="我的關鍵取捨" accent={p.accent} strong>{p.tradeoff.choice}</Step>
                <Step no="3" label="實作結果與防呆" accent={p.accent}>{p.tradeoff.result}</Step>
              </ol>

              <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-6 text-sm font-medium">
                <Link href={`/projects/${p.slug}`} className="rounded-full bg-ink px-4 py-2 text-paper hover:bg-ink/85">
                  案例與 PRD →
                </Link>
                {p.url && (
                  <a href={p.url} target="_blank" rel="noreferrer" className="text-ink-soft underline-offset-4 hover:text-ink hover:underline">
                    網站 ↗
                  </a>
                )}
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer" className="text-ink-soft underline-offset-4 hover:text-ink hover:underline">
                    GitHub ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

function Step({ no, label, accent, strong, children }: { no: string; label: string; accent: string; strong?: boolean; children: React.ReactNode }) {
  return (
    <li>
      <p className="flex items-center gap-2 text-xs font-semibold tracking-wide" style={{ color: strong ? accent : undefined }}>
        <span className="flex size-5 items-center justify-center rounded-full font-mono text-[10px] text-white" style={{ background: accent }}>
          {no}
        </span>
        {label}
        {no !== "3" && <span className="text-ink-soft">➔</span>}
      </p>
      <p className={`mt-1.5 ${strong ? "rounded-lg px-3 py-2 text-ink" : "text-ink-soft"}`} style={strong ? { background: `${accent}10` } : undefined}>
        {children}
      </p>
    </li>
  );
}
