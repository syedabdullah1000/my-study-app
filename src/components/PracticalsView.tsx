import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Circle,
  MessageSquareText,
  Search,
} from 'lucide-react';
import { PRACTICALS } from '../data/practicals';
import type { LangMode, Practical } from '../types/syllabus';
import { BiBlock } from './BiBlock';

interface PracticalsViewProps {
  lang: LangMode;
  completedPracticals: number[];
  onTogglePractical: (num: number) => void;
}

const APP_FILTERS: { id: 'all' | Practical['app']; label: string; range: string }[] = [
  { id: 'all', label: 'All Practicals', range: '1–60' },
  { id: 'intro', label: 'Intro', range: '1–2' },
  { id: 'word', label: 'Word 2016', range: '3–20' },
  { id: 'excel', label: 'Excel 2016', range: '21–45' },
  { id: 'ppt', label: 'PowerPoint', range: '46–50' },
  { id: 'access', label: 'Access 2016', range: '51–60' },
];

const APP_COLOR: Record<Practical['app'], string> = {
  intro: 'text-sky-700 dark:text-sky-400',
  word: 'text-blue-700 dark:text-blue-400',
  excel: 'text-emerald-700 dark:text-emerald-400',
  ppt: 'text-orange-700 dark:text-orange-400',
  access: 'text-rose-700 dark:text-rose-400',
};

export function PracticalsView({
  lang,
  completedPracticals,
  onTogglePractical,
}: PracticalsViewProps) {
  const [filterApp, setFilterApp] = useState<'all' | Practical['app']>('all');
  const [search, setSearch] = useState('');
  const [expandedNum, setExpandedNum] = useState<number | null>(1);
  const [hideDone, setHideDone] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PRACTICALS.filter((p) => {
      if (filterApp !== 'all' && p.app !== filterApp) return false;
      if (hideDone && completedPracticals.includes(p.number)) return false;
      if (!q) return true;
      return (
        String(p.number).includes(q) ||
        p.title.en.toLowerCase().includes(q) ||
        p.title.ur.includes(q) ||
        p.objective.en.toLowerCase().includes(q) ||
        (p.keyRef ?? '').toLowerCase().includes(q)
      );
    });
  }, [filterApp, search, hideDone, completedPracticals]);

  const pct = Math.round((completedPracticals.length / PRACTICALS.length) * 100);

  return (
    <div className="space-y-6">
      <header className="pb-5 border-b border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-wide text-slate-500 dark:text-slate-400">
              PBTE Official Lab Syllabus · 25 Practical Marks
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 mt-0.5">
              All 60 Official Practicals & Viva Q&As
            </h1>
            {lang !== 'en' && (
              <p dir="rtl" className="font-urdu text-lg text-slate-600 dark:text-slate-300 mt-1">
                تمام 60 آفیشل پریکٹیکلز بمع مرحلہ وار طریقہ کار اور وائیوا سوالات
              </p>
            )}
          </div>

          <div className="min-w-[200px]">
            <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 mb-1.5">
              <span>Lab Progress</span>
              <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {completedPracticals.length}/60 ({pct}%)
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap gap-1.5">
            {APP_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilterApp(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  filterApp === f.id
                    ? 'border-slate-900 dark:border-sky-400 bg-slate-900 dark:bg-sky-600 text-white'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {f.label}{' '}
                <span className={`font-mono ml-0.5 ${filterApp === f.id ? 'text-slate-300 dark:text-sky-100' : 'text-slate-400'}`}>
                  {f.range}
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                checked={hideDone}
                onChange={(e) => setHideDone(e.target.checked)}
                className="rounded border-slate-300 dark:border-slate-600"
              />
              Hide done
            </label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter practicals..."
                className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500/40 w-44 sm:w-56"
              />
            </div>
          </div>
        </div>
      </header>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-2">
          <p className="font-display font-semibold text-slate-900 dark:text-slate-100">
            No matching practicals found
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Try clearing your search or switching back to All Practicals (1–60).
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((p) => {
            const done = completedPracticals.includes(p.number);
            const open = expandedNum === p.number;

            return (
              <div
                key={p.number}
                className={`print-card rounded-xl border transition-colors bg-white dark:bg-slate-900 overflow-hidden ${
                  done
                    ? 'border-emerald-200 dark:border-emerald-900/70'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="px-4 sm:px-5 py-3.5 flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => onTogglePractical(p.number)}
                    aria-label={`Mark practical ${p.number} complete`}
                    className="no-print mt-0.5 shrink-0 text-slate-400 hover:text-emerald-600 cursor-pointer"
                  >
                    {done ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setExpandedNum(open ? null : p.number)}
                    className="flex-1 text-left flex items-start justify-between gap-3 cursor-pointer"
                  >
                    <div className="space-y-0.5 flex-1">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        <span className={`font-mono font-bold tabular-nums ${APP_COLOR[p.app]}`}>
                          Practical {p.number}
                        </span>
                        {p.keyRef && (
                          <>
                            <span className="mx-1.5 text-slate-300 dark:text-slate-700">·</span>
                            <span className="font-mono">{p.keyRef}</span>
                          </>
                        )}
                      </p>
                      <BiBlock
                        text={p.title}
                        lang={lang}
                        compact
                        enClassName={`font-medium text-sm sm:text-[15px] ${
                          done ? 'text-slate-500 dark:text-slate-400' : 'text-slate-900 dark:text-slate-100'
                        }`}
                        urClassName="text-[15px] text-slate-700 dark:text-slate-300"
                      />
                    </div>
                    <ChevronDown
                      className={`no-print w-4 h-4 text-slate-400 shrink-0 mt-1 transition-transform ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>

                <div
                  className={`px-5 pb-5 pt-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 space-y-4 ${
                    open ? 'block' : 'hidden print-expand'
                  }`}
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1">
                      Objective · مقصد
                    </p>
                    <BiBlock
                      text={p.objective}
                      lang={lang}
                      compact
                      enClassName="text-sm text-slate-700 dark:text-slate-300"
                      urClassName="text-[15px]"
                    />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">
                      Step-by-Step Procedure · طریقہ کار
                    </p>
                    <ol className="space-y-2 list-decimal pl-5 marker:font-mono marker:text-xs marker:text-slate-500">
                      {p.steps.map((step, i) => (
                        <li key={i}>
                          <BiBlock
                            text={step}
                            lang={lang}
                            compact
                            enClassName="text-sm text-slate-800 dark:text-slate-200"
                            urClassName="text-[15px]"
                          />
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="rounded-lg border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/60 dark:bg-emerald-950/25 p-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800 dark:text-emerald-300 mb-0.5">
                      Expected Output · متوقع نتیجہ
                    </p>
                    <BiBlock
                      text={p.expectedOutput}
                      lang={lang}
                      compact
                      enClassName="text-sm text-emerald-950 dark:text-emerald-100"
                      urClassName="text-[15px] text-emerald-950 dark:text-emerald-100"
                    />
                  </div>

                  {p.viva.map((v, vIdx) => (
                    <div
                      key={vIdx}
                      className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 space-y-1.5"
                    >
                      <p className="text-xs font-semibold flex items-center gap-1.5 text-sky-700 dark:text-sky-400">
                        <MessageSquareText className="w-3.5 h-3.5" />
                        Viva Question · وائیوا سوال
                      </p>
                      <BiBlock
                        text={v.q}
                        lang={lang}
                        compact
                        enClassName="text-sm font-medium text-slate-900 dark:text-slate-100"
                        urClassName="text-[15px] font-medium"
                      />
                      <div className="pt-1.5 border-t border-slate-100 dark:border-slate-800">
                        <BiBlock
                          text={v.a}
                          lang={lang}
                          compact
                          enClassName="text-sm text-slate-700 dark:text-slate-300"
                          urClassName="text-[15px]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
