import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Eye,
  Pause,
  Play,
  RotateCcw,
  Trophy,
} from 'lucide-react';
import { ALL_TOPICS } from '../data/chapters';
import type { LangMode, MockExamAttempt } from '../types/syllabus';
import { BiBlock } from './BiBlock';

interface MockExamViewProps {
  lang: LangMode;
  history: MockExamAttempt[];
  onSaveAttempt: (attempt: MockExamAttempt) => void;
}

const EXAM_DURATION_SEC = 150 * 60; // 2h 30m standard PBTE theory paper

function formatTimer(sec: number): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function MockExamView({ lang, history, onSaveAttempt }: MockExamViewProps) {
  // Deterministic 75-mark PBTE paper drawn directly from our verified topic bank:
  // Section A: 15 MCQs × 1 mark = 15 marks
  // Section B: 10 Short Qs × 3 marks = 30 marks
  // Section C: 3 Long Qs × 10 marks = 30 marks
  // Total = 75 Marks
  const paper = useMemo(() => {
    const pickEven = <T,>(items: T[], count: number): T[] => {
      if (items.length <= count) return items;
      const result: T[] = [];
      for (let i = 0; i < count; i++) {
        const idx = Math.floor((i * (items.length - 1)) / Math.max(1, count - 1));
        result.push(items[idx]);
      }
      return result;
    };

    const mcqs = pickEven(ALL_TOPICS.flatMap((t) => t.mcqs), 15);
    const shortQAs = pickEven(ALL_TOPICS.flatMap((t) => t.shortQAs), 10);
    const longQAs = [
      ALL_TOPICS.find((t) => t.id === 't1-1')?.longQAs[0],
      ALL_TOPICS.find((t) => t.id === 't3-4')?.longQAs[0],
      ALL_TOPICS.find((t) => t.id === 't5-2')?.longQAs[0],
    ].filter((x): x is NonNullable<typeof x> => Boolean(x));

    return { mcqs, shortQAs, longQAs };
  }, []);

  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(EXAM_DURATION_SEC);
  const [mcqPicks, setMcqPicks] = useState<Record<string, number>>({});
  const [shortScores, setShortScores] = useState<Record<string, number>>({});
  const [longScores, setLongScores] = useState<Record<string, number>>({});
  const [revealedShort, setRevealedShort] = useState<Record<string, boolean>>({});
  const [revealedLong, setRevealedLong] = useState<Record<string, boolean>>({});
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (!started || paused || submitted) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [started, paused, submitted]);

  const mcqScore = paper.mcqs.reduce(
    (sum, q) => sum + (mcqPicks[q.id] === q.correctIndex ? 1 : 0),
    0,
  );
  const shortScoreTotal = paper.shortQAs.reduce((sum, q) => sum + (shortScores[q.id] ?? 0), 0);
  const longScoreTotal = paper.longQAs.reduce((sum, q) => sum + (longScores[q.id] ?? 0), 0);
  const grandTotal = mcqScore + shortScoreTotal + longScoreTotal;

  const handleReset = () => {
    setStarted(false);
    setPaused(false);
    setSubmitted(false);
    setSecondsLeft(EXAM_DURATION_SEC);
    setMcqPicks({});
    setShortScores({});
    setLongScores({});
    setRevealedShort({});
    setRevealedLong({});
    setSavedNotice(false);
  };

  const handleSaveScore = () => {
    onSaveAttempt({
      id: String(Date.now()),
      date: new Date().toLocaleDateString('en-PK', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      mcqScore,
      mcqTotal: 15,
      shortScore: shortScoreTotal,
      shortTotal: 30,
      longScore: longScoreTotal,
      longTotal: 30,
      total: grandTotal,
      timeUsedSec: EXAM_DURATION_SEC - secondsLeft,
    });
    setSavedNotice(true);
  };

  const letters = ['A', 'B', 'C', 'D'];

  return (
    <div className="space-y-6">
      {/* Exam Header */}
      <header className="pb-5 border-b border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-wide text-slate-500 dark:text-slate-400">
              PBTE Model Paper Simulator · Total 75 Marks · 2h 30m
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 mt-0.5">
              75-Mark Timed Mock Exam
            </h1>
            {lang !== 'en' && (
              <p dir="rtl" className="font-urdu text-lg text-slate-600 dark:text-slate-300 mt-1">
                ٹائمر کے ساتھ مکمل 75 نمبر کا ماڈل امتحان اور مارکنگ روبرک
              </p>
            )}
          </div>

          <div className="no-print flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-sm font-semibold tabular-nums">
              <Clock className={`w-4 h-4 ${secondsLeft < 600 ? 'text-rose-600' : 'text-sky-600'}`} />
              {formatTimer(secondsLeft)}
            </div>

            {!started && !submitted && (
              <button
                type="button"
                onClick={() => setStarted(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-600 text-white text-sm font-medium cursor-pointer"
              >
                <Play className="w-4 h-4" />
                Start Exam
              </button>
            )}

            {started && !submitted && (
              <>
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm cursor-pointer"
                >
                  {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                  {paused ? 'Resume' : 'Pause'}
                </button>
                <button
                  type="button"
                  onClick={() => setSubmitted(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Finish & Grade
                </button>
              </>
            )}

            {(started || submitted) && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Paper blueprint summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 flex justify-between">
            <span className="text-slate-600 dark:text-slate-400">Section A · 15 MCQs</span>
            <span className="font-mono font-semibold tabular-nums">15m</span>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 flex justify-between">
            <span className="text-slate-600 dark:text-slate-400">Section B · 10 Short Qs</span>
            <span className="font-mono font-semibold tabular-nums">30m</span>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 flex justify-between">
            <span className="text-slate-600 dark:text-slate-400">Section C · 3 Long Qs</span>
            <span className="font-mono font-semibold tabular-nums">30m</span>
          </div>
        </div>
      </header>

      {/* Final Scoreboard after Finish */}
      {submitted && (
        <section className="rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-display font-bold text-xl text-emerald-950 dark:text-emerald-100 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              Total Score: <span className="font-mono tabular-nums">{grandTotal} / 75</span> (
              {Math.round((grandTotal / 75) * 100)}%)
            </p>
            <p className="text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 font-mono tabular-nums">
              MCQs {mcqScore}/15 · Short {shortScoreTotal}/30 · Long {longScoreTotal}/30
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              MCQs are auto-graded. Reveal model answers below to self-score Sections B & C using PBTE rubrics.
            </p>
          </div>
          <button
            type="button"
            disabled={savedNotice}
            onClick={handleSaveScore}
            className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 disabled:opacity-60 text-white text-sm font-medium cursor-pointer"
          >
            {savedNotice ? 'Saved to History ✓' : 'Save Attempt to History'}
          </button>
        </section>
      )}

      {/* SECTION A: 15 MCQs */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
          Section A: Objective MCQs (15 × 1 = 15 Marks)
        </h2>
        <div className="space-y-3">
          {paper.mcqs.map((m, idx) => {
            const picked = mcqPicks[m.id];
            return (
              <div
                key={m.id}
                className="print-card rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2.5"
              >
                <div className="flex items-start gap-2">
                  <span className="font-mono text-xs font-semibold text-slate-400 mt-1 tabular-nums">
                    {idx + 1}.
                  </span>
                  <BiBlock
                    text={m.question}
                    lang={lang}
                    compact
                    enClassName="text-sm font-medium text-slate-900 dark:text-slate-100"
                    urClassName="text-[15px]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {m.options.map((opt, oIdx) => {
                    const chosen = picked === oIdx;
                    const correct = oIdx === m.correctIndex;
                    let cls =
                      'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200';
                    if (submitted) {
                      if (correct) cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-medium';
                      else if (chosen) cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                    } else if (chosen) {
                      cls = 'border-sky-600 bg-sky-50 dark:bg-sky-950/40 text-sky-900 dark:text-sky-200 font-medium';
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => setMcqPicks((prev) => ({ ...prev, [m.id]: oIdx }))}
                        className={`text-left px-3 py-2 rounded-lg border text-sm transition-colors cursor-pointer ${cls}`}
                      >
                        <span className="font-mono text-xs mr-2 text-slate-500">
                          {letters[oIdx]}.
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    <strong className="text-slate-900 dark:text-slate-100">
                      Answer {letters[m.correctIndex]}:
                    </strong>{' '}
                    {m.explanation.en}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION B: 10 Short Questions */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
          Section B: Short Questions (10 × 3 = 30 Marks)
        </h2>
        {paper.shortQAs.map((sq, idx) => {
          const shown = revealedShort[sq.id] || false;
          return (
            <div
              key={sq.id}
              className="print-card rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-2 flex-1">
                  <span className="font-mono text-xs font-semibold text-slate-400 mt-1 tabular-nums">
                    {idx + 1}.
                  </span>
                  <BiBlock
                    text={sq.question}
                    lang={lang}
                    compact
                    enClassName="text-sm font-medium text-slate-900 dark:text-slate-100"
                    urClassName="text-[15px]"
                  />
                </div>
                <span className="font-mono text-xs text-slate-500">3 marks</span>
              </div>

              <div className="no-print flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setRevealedShort((p) => ({ ...p, [sq.id]: !p[sq.id] }))}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  {shown ? 'Hide Model Answer' : 'Reveal Model Answer'}
                </button>
                <div className="flex items-center gap-1 text-xs">
                  <span className="text-slate-500 mr-1">Self-score:</span>
                  {[0, 1, 2, 3].map((pt) => (
                    <button
                      key={pt}
                      type="button"
                      onClick={() => setShortScores((p) => ({ ...p, [sq.id]: pt }))}
                      className={`w-7 h-7 rounded font-mono font-semibold border cursor-pointer tabular-nums ${
                        (shortScores[sq.id] ?? -1) === pt
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {pt}
                    </button>
                  ))}
                </div>
              </div>

              {(shown || false) && (
                <div className="rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-3">
                  <BiBlock
                    text={sq.answer}
                    lang={lang}
                    compact
                    enClassName="text-sm text-slate-700 dark:text-slate-300"
                    urClassName="text-[15px]"
                  />
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* SECTION C: 3 Long Questions */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
          Section C: Long Questions (3 × 10 = 30 Marks)
        </h2>
        {paper.longQAs.map((lq, idx) => {
          const shown = revealedLong[lq.id] || false;
          return (
            <div
              key={lq.id}
              className="print-card rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-2 flex-1">
                  <span className="font-mono text-xs font-semibold text-slate-400 mt-1 tabular-nums">
                    L{idx + 1}.
                  </span>
                  <BiBlock
                    text={lq.question}
                    lang={lang}
                    compact
                    enClassName="font-display font-semibold text-base text-slate-900 dark:text-slate-100"
                    urClassName="text-[16px] font-semibold"
                  />
                </div>
                <span className="font-mono text-xs text-slate-500">10 marks</span>
              </div>

              <div className="no-print flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setRevealedLong((p) => ({ ...p, [lq.id]: !p[lq.id] }))}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  {shown ? 'Hide Marking Rubric & Model Answer' : 'Reveal Marking Rubric & Model Answer'}
                </button>
                <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <span>Self-score (0–10):</span>
                  <input
                    type="number"
                    min={0}
                    max={10}
                    value={longScores[lq.id] ?? 0}
                    onChange={(e) =>
                      setLongScores((p) => ({
                        ...p,
                        [lq.id]: Math.max(0, Math.min(10, Number(e.target.value) || 0)),
                      }))
                    }
                    className="w-16 px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono text-center tabular-nums"
                  />
                </label>
              </div>

              {shown && (
                <div className="rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-4 space-y-4">
                  <BiBlock text={lq.intro} lang={lang} compact />
                  <div className="space-y-3">
                    {lq.sections.map((sec, si) => (
                      <div key={si} className="space-y-1.5">
                        <BiBlock
                          text={sec.heading}
                          lang={lang}
                          compact
                          enClassName="font-display font-semibold text-sm text-slate-900 dark:text-slate-100"
                          urClassName="text-[15px] font-semibold"
                        />
                        <ul className="space-y-1 pl-4 list-disc text-slate-700 dark:text-slate-300 text-xs sm:text-sm">
                          {sec.points.map((pt, pi) => (
                            <li key={pi}>
                              <BiBlock
                                text={pt}
                                lang={lang}
                                compact
                                enClassName="text-xs sm:text-sm"
                                urClassName="text-[14px]"
                              />
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  {lq.table && (
                    <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
                      <table className="w-full text-xs text-left border-collapse">
                        <thead className="bg-slate-100 dark:bg-slate-800/70">
                          <tr>
                            {lq.table.headers.map((h, hi) => (
                              <th key={hi} className="px-3 py-2 font-semibold border-b border-slate-200 dark:border-slate-700">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                          {lq.table.rows.map((row, ri) => (
                            <tr key={ri}>
                              {row.map((cell, ci) => (
                                <td key={ci} className="px-3 py-2">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  <BiBlock
                    text={lq.conclusion}
                    lang={lang}
                    compact
                    enClassName="text-xs sm:text-sm italic text-slate-700 dark:text-slate-300"
                    urClassName="text-[14px]"
                  />
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                    <p className="text-[11px] font-mono uppercase tracking-wide text-slate-500 mb-2">
                      PBTE Marking Guide
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {lq.markingGuide.map((mg, mi) => (
                        <div
                          key={mi}
                          className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-1"
                        >
                          <span>{mg.part}</span>
                          <span className="font-mono font-semibold tabular-nums">{mg.marks}m</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Attempt History */}
      {history.length > 0 && (
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          <div className="px-5 py-3 border-b border-slate-200 dark:border-slate-800">
            <h3 className="font-display font-semibold text-sm">Saved Mock Exam Attempts</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40">
                  <th className="px-4 py-2 font-semibold">Date</th>
                  <th className="px-4 py-2 font-semibold">MCQs</th>
                  <th className="px-4 py-2 font-semibold">Short</th>
                  <th className="px-4 py-2 font-semibold">Long</th>
                  <th className="px-4 py-2 font-semibold">Total /75</th>
                  <th className="px-4 py-2 font-semibold">Time Used</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono tabular-nums text-xs sm:text-sm">
                {history.map((h) => (
                  <tr key={h.id}>
                    <td className="px-4 py-2 font-sans">{h.date}</td>
                    <td className="px-4 py-2">{h.mcqScore}/{h.mcqTotal}</td>
                    <td className="px-4 py-2">{h.shortScore}/{h.shortTotal}</td>
                    <td className="px-4 py-2">{h.longScore}/{h.longTotal}</td>
                    <td className="px-4 py-2 font-bold text-emerald-700 dark:text-emerald-400">
                      {h.total}/75
                    </td>
                    <td className="px-4 py-2">{formatTimer(h.timeUsedSec)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
