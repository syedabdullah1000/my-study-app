import { useMemo, useState } from 'react';
import { Check, Copy, Search } from 'lucide-react';
import { SHORTCUTS } from '../data/extras';
import type { LangMode, ShortcutItem } from '../types/syllabus';

interface ShortcutsViewProps {
  lang: LangMode;
}

const APPS: ('All' | ShortcutItem['app'])[] = [
  'All',
  'Word',
  'Excel',
  'PowerPoint',
  'Access',
  'Windows & Urdu',
];

const APP_TEXT: Record<ShortcutItem['app'], string> = {
  Word: 'text-blue-700 dark:text-blue-400',
  Excel: 'text-emerald-700 dark:text-emerald-400',
  PowerPoint: 'text-orange-700 dark:text-orange-400',
  Access: 'text-rose-700 dark:text-rose-400',
  'Windows & Urdu': 'text-sky-700 dark:text-sky-400',
};

export function ShortcutsView({ lang }: ShortcutsViewProps) {
  const [appFilter, setAppFilter] = useState<'All' | ShortcutItem['app']>('All');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHORTCUTS.filter((s) => {
      if (appFilter !== 'All' && s.app !== appFilter) return false;
      if (!q) return true;
      return (
        s.keys.toLowerCase().includes(q) ||
        s.action.en.toLowerCase().includes(q) ||
        s.action.ur.includes(q) ||
        s.app.toLowerCase().includes(q)
      );
    });
  }, [appFilter, query]);

  const handleCopy = (item: ShortcutItem) => {
    navigator.clipboard?.writeText(item.keys).catch(() => {});
    setCopiedId(item.id);
    window.setTimeout(() => setCopiedId(null), 1400);
  };

  return (
    <div className="space-y-6">
      <header className="pb-5 border-b border-slate-200 dark:border-slate-800 space-y-3">
        <div>
          <p className="text-xs font-mono uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Quick Reference · {SHORTCUTS.length} High-Yield Key Combinations
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 mt-0.5">
            Shortcut Keys Cheat Sheet
          </h1>
          {lang !== 'en' && (
            <p dir="rtl" className="font-urdu text-lg text-slate-600 dark:text-slate-300 mt-1">
              ورڈ، ایکسل، پاورپوائنٹ، ایکسیس اور اردو ٹائپنگ کی اہم شارٹ کٹ کیز
            </p>
          )}
        </div>

        <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {APPS.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAppFilter(a)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  appFilter === a
                    ? 'border-slate-900 dark:border-sky-400 bg-slate-900 dark:bg-sky-600 text-white'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                }`}
              >
                {a}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search key or action..."
              className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 w-52 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
            />
          </div>
        </div>
      </header>

      <div className="print-card rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                <th className="px-4 py-2.5 font-semibold whitespace-nowrap">App</th>
                <th className="px-4 py-2.5 font-semibold whitespace-nowrap">Shortcut Keys</th>
                <th className="px-4 py-2.5 font-semibold">Action / استعمال</th>
                <th className="px-4 py-2.5 font-semibold whitespace-nowrap">Exam Priority</th>
                <th className="no-print px-3 py-2.5 w-10" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                  <td className={`px-4 py-2.5 font-medium whitespace-nowrap ${APP_TEXT[s.app]}`}>
                    {s.app}
                  </td>
                  <td className="px-4 py-2.5 whitespace-nowrap">
                    <span className="kbd-key">{s.keys}</span>
                  </td>
                  <td className="px-4 py-2.5">
                    {lang !== 'ur' && (
                      <p className="text-slate-800 dark:text-slate-200">{s.action.en}</p>
                    )}
                    {lang !== 'en' && (
                      <p dir="rtl" className="font-urdu text-[15px] text-slate-600 dark:text-slate-400 text-right">
                        {s.action.ur}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-2.5 whitespace-nowrap text-xs font-medium text-slate-500 dark:text-slate-400">
                    {s.frequency === 'High' ? '● High' : s.frequency}
                  </td>
                  <td className="no-print px-3 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleCopy(s)}
                      aria-label={`Copy ${s.keys}`}
                      className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                    >
                      {copiedId === s.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                    No shortcuts match "{query}".
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
