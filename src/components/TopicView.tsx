import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Circle,
  ClipboardList,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { DIAGRAM_MAP } from '../data/diagrams';
import type { Chapter, LangMode, Topic } from '../types/syllabus';
import { BiBlock } from './BiBlock';
import { DiagramInspector } from './DiagramInspector';

interface TopicViewProps {
  chapter: Chapter;
  topic: Topic;
  lang: LangMode;
  isCompleted: boolean;
  onToggleComplete: (topicId: string) => void;
  mcqAnswers: Record<string, number>;
  onAnswerMcq: (mcqId: string, optionIndex: number) => void;
  onResetTopicMcqs: (mcqIds: string[]) => void;
  prevTopic?: { chapterId: string; topicId: string; label: string };
  nextTopic?: { chapterId: string; topicId: string; label: string };
  onNavigateTopic: (chapterId: string, topicId: string) => void;
}

type TopicTab = 'learn' | 'short' | 'long' | 'mcqs';

const THEME_TEXT: Record<Chapter['theme'], string> = {
  general: 'text-sky-700 dark:text-sky-400',
  word: 'text-blue-700 dark:text-blue-400',
  excel: 'text-emerald-700 dark:text-emerald-400',
  ppt: 'text-orange-700 dark:text-orange-400',
  access: 'text-rose-700 dark:text-rose-400',
};

const THEME_BORDER_ACTIVE: Record<Chapter['theme'], string> = {
  general: 'border-sky-700 dark:border-sky-400 text-sky-800 dark:text-sky-300',
  word: 'border-blue-600 dark:border-blue-400 text-blue-800 dark:text-blue-300',
  excel: 'border-emerald-600 dark:border-emerald-400 text-emerald-800 dark:text-emerald-300',
  ppt: 'border-orange-600 dark:border-orange-400 text-orange-800 dark:text-orange-300',
  access: 'border-rose-700 dark:border-rose-400 text-rose-800 dark:text-rose-300',
};

export function TopicView({
  chapter,
  topic,
  lang,
  isCompleted,
  onToggleComplete,
  mcqAnswers,
  onAnswerMcq,
  onResetTopicMcqs,
  prevTopic,
  nextTopic,
  onNavigateTopic,
}: TopicViewProps) {
  const [activeTab, setActiveTab] = useState<TopicTab>('learn');
  const [openShortIds, setOpenShortIds] = useState<Record<string, boolean>>({});
  const [openLongIds, setOpenLongIds] = useState<Record<string, boolean>>(() =>
    topic.longQAs[0] ? { [topic.longQAs[0].id]: true } : {},
  );

  const toggleShort = (id: string) =>
    setOpenShortIds((prev) => ({ ...prev, [id]: !prev[id] }));

  const toggleLong = (id: string) =>
    setOpenLongIds((prev) => ({ ...prev, [id]: !prev[id] }));

  const answeredCount = topic.mcqs.filter((m) => mcqAnswers[m.id] !== undefined).length;
  const correctCount = topic.mcqs.filter((m) => mcqAnswers[m.id] === m.correctIndex).length;

  const tabs: { id: TopicTab; label: string; count?: number; icon: typeof BookOpen }[] = [
    { id: 'learn', label: 'Learn & Diagrams', icon: BookOpen },
    { id: 'short', label: 'Short Q&As', count: topic.shortQAs.length, icon: HelpCircle },
    { id: 'long', label: '10-Mark Long', count: topic.longQAs.length, icon: ClipboardList },
    { id: 'mcqs', label: 'Topic MCQs', count: topic.mcqs.length, icon: Sparkles },
  ];

  return (
    <article className="space-y-6">
      {/* Topic Header */}
      <header className="space-y-3 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className={`font-semibold ${THEME_TEXT[chapter.theme]}`}>
              Chapter {chapter.number}
            </span>
            <span className="mx-2 text-slate-300 dark:text-slate-700">·</span>
            <span className="font-mono tabular-nums">Topic {topic.number}</span>
            <span className="mx-2 text-slate-300 dark:text-slate-700">·</span>
            <span>{chapter.practicalRange}</span>
          </p>

          <button
            type="button"
            onClick={() => onToggleComplete(topic.id)}
            className={`no-print inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
              isCompleted
                ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {isCompleted ? (
              <CheckCircle2 className="w-3.5 h-3.5" />
            ) : (
              <Circle className="w-3.5 h-3.5" />
            )}
            {isCompleted ? 'Topic Completed' : 'Mark Complete'}
          </button>
        </div>

        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            <span className={`font-mono mr-2.5 ${THEME_TEXT[chapter.theme]}`}>{topic.number}</span>
            {lang !== 'ur' ? topic.title.en : ''}
            {lang === 'ur' && (
              <span dir="rtl" className="font-urdu">
                {topic.title.ur}
              </span>
            )}
          </h1>
          {lang === 'both' && (
            <p dir="rtl" className="font-urdu text-lg text-slate-600 dark:text-slate-300 text-right mt-1">
              {topic.title.ur}
            </p>
          )}
        </div>

        <BiBlock
          text={topic.summary}
          lang={lang}
          enClassName="text-sm text-slate-600 dark:text-slate-400"
          urClassName="text-[15px] text-slate-500 dark:text-slate-400"
        />

        {/* Official PBTE Syllabus Checklist */}
        <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
          <span className="font-semibold text-slate-700 dark:text-slate-300 mr-1.5">
            Official PBTE outline coverage:
          </span>
          {topic.officialPoints.join(' · ')}
        </p>
      </header>

      {/* Horizontal Section Tabs (hidden on print where all sections expand) */}
      <nav className="no-print flex flex-wrap gap-1 border-b border-slate-200 dark:border-slate-800">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? THEME_BORDER_ACTIVE[chapter.theme]
                  : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                  ({tab.count})
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* 1. LEARN & DIAGRAMS */}
      <section className={`space-y-6 ${activeTab === 'learn' ? 'block' : 'hidden print-expand'}`}>
        {topic.diagramIds.map((dId) => {
          const spec = DIAGRAM_MAP[dId];
          if (!spec) return null;
          return <DiagramInspector key={dId} diagram={spec} lang={lang} />;
        })}

        {topic.sections.map((sec, sIdx) => (
          <div
            key={sIdx}
            className="print-card rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                {sec.outlineCode && (
                  <span className={`font-mono text-sm mr-2 ${THEME_TEXT[chapter.theme]}`}>
                    {sec.outlineCode}
                  </span>
                )}
                {lang !== 'ur' && sec.title.en}
                {lang === 'ur' && (
                  <span dir="rtl" className="font-urdu">
                    {sec.title.ur}
                  </span>
                )}
              </h2>
              {lang === 'both' && (
                <span dir="rtl" className="font-urdu text-[15px] text-slate-500 dark:text-slate-400">
                  {sec.title.ur}
                </span>
              )}
            </div>

            {sec.intro && <BiBlock text={sec.intro} lang={lang} />}

            <ol className="space-y-3.5 list-none">
              {sec.points.map((pt, pIdx) => (
                <li
                  key={pIdx}
                  className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800/80 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display font-semibold text-sm text-slate-900 dark:text-slate-100">
                      <span className="font-mono text-slate-400 mr-2 tabular-nums">
                        {pIdx + 1}.
                      </span>
                      {lang !== 'ur' && pt.heading.en}
                      {lang === 'both' && (
                        <span className="mx-1.5 text-slate-300 dark:text-slate-700">·</span>
                      )}
                      {lang !== 'en' && (
                        <span dir="rtl" className="font-urdu font-semibold text-[15px]">
                          {pt.heading.ur}
                        </span>
                      )}
                    </h3>
                    {pt.code && <code className="kbd-key">{pt.code}</code>}
                  </div>
                  <BiBlock
                    text={pt.body}
                    lang={lang}
                    compact
                    enClassName="text-sm text-slate-700 dark:text-slate-300"
                    urClassName="text-[15px] text-slate-600 dark:text-slate-300"
                  />
                </li>
              ))}
            </ol>

            {sec.example && (
              <div className="rounded-lg border border-sky-200 dark:border-sky-900/60 bg-sky-50/60 dark:bg-sky-950/30 p-4 space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wide text-sky-800 dark:text-sky-300">
                  {lang !== 'ur' ? sec.example.title.en : sec.example.title.ur}
                </p>
                <BiBlock
                  text={sec.example.body}
                  lang={lang}
                  compact
                  enClassName="text-sm text-slate-700 dark:text-slate-200"
                  urClassName="text-[15px] text-slate-700 dark:text-slate-200"
                />
                {sec.example.formula && (
                  <pre className="mt-2 p-2.5 rounded-md bg-white dark:bg-slate-900 border border-sky-200 dark:border-sky-900 font-mono text-xs sm:text-sm text-sky-900 dark:text-sky-200 overflow-x-auto">
                    {sec.example.formula}
                  </pre>
                )}
              </div>
            )}

            {sec.note && (
              <div className="rounded-lg border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-3.5 flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-1" />
                <BiBlock
                  text={sec.note}
                  lang={lang}
                  compact
                  enClassName="text-xs sm:text-sm text-amber-950 dark:text-amber-100"
                  urClassName="text-sm text-amber-950 dark:text-amber-100"
                />
              </div>
            )}
          </div>
        ))}

        {/* Comparison Tables */}
        {topic.tables?.map((tbl, tIdx) => (
          <div
            key={tIdx}
            className="print-card rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
          >
            <div className="px-5 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80">
              <h3 className="font-display font-semibold text-sm text-slate-900 dark:text-slate-100">
                {lang !== 'ur' && tbl.title.en}
                {lang === 'both' && <span className="mx-1.5 text-slate-300">·</span>}
                {lang !== 'en' && (
                  <span dir="rtl" className="font-urdu text-[15px]">
                    {tbl.title.ur}
                  </span>
                )}
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40">
                    {tbl.headers.map((h, i) => (
                      <th
                        key={i}
                        className="px-4 py-2.5 font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {tbl.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-2.5 text-slate-700 dark:text-slate-300 ${
                            cIdx === 0 ? 'font-medium text-slate-900 dark:text-slate-100' : ''
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}

        {/* Memory Trick + Key Points */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {topic.memoryTrick && (
            <div className="print-card rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/60 dark:bg-amber-950/25 p-5 space-y-2">
              <h3 className="font-display font-semibold text-sm flex items-center gap-2 text-amber-900 dark:text-amber-300">
                <Lightbulb className="w-4 h-4" />
                Memory Trick · یاد رکھنے کا آسان طریقہ
              </h3>
              <BiBlock
                text={topic.memoryTrick}
                lang={lang}
                enClassName="text-sm text-amber-950 dark:text-amber-100"
                urClassName="text-[15px] text-amber-950 dark:text-amber-100"
              />
            </div>
          )}

          <div
            className={`print-card rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2 ${
              topic.memoryTrick ? '' : 'md:col-span-2'
            }`}
          >
            <h3 className="font-display font-semibold text-sm text-slate-900 dark:text-slate-100">
              Exam Key Points · امتحان کے اہم نکات
            </h3>
            <ul className="space-y-2">
              {topic.keyPoints.map((kp, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm">
                  <CheckCircle2 className={`w-4 h-4 shrink-0 mt-1 ${THEME_TEXT[chapter.theme]}`} />
                  <BiBlock
                    text={kp}
                    lang={lang}
                    compact
                    enClassName="text-sm text-slate-700 dark:text-slate-300"
                    urClassName="text-[15px] text-slate-700 dark:text-slate-300"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 2. SHORT QUESTIONS */}
      <section className={`space-y-3 ${activeTab === 'short' ? 'block' : 'hidden print-expand'}`}>
        <div className="print-only pt-4 border-t border-slate-300">
          <h2 className="font-display text-lg font-bold">Short Questions & Answers</h2>
        </div>
        {topic.shortQAs.map((sq, idx) => {
          const isOpen = openShortIds[sq.id] ?? true;
          return (
            <div
              key={sq.id}
              className="print-card rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleShort(sq.id)}
                className="w-full px-5 py-4 text-left flex items-start justify-between gap-4 hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors cursor-pointer"
              >
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono font-semibold tabular-nums">Q{idx + 1}</span>
                    <span>·</span>
                    <span className="font-mono">{sq.outlineRef}</span>
                    <span>·</span>
                    <span className="font-mono tabular-nums">{sq.marks} Marks</span>
                  </div>
                  <BiBlock
                    text={sq.question}
                    lang={lang}
                    compact
                    enClassName="font-medium text-slate-900 dark:text-slate-100"
                    urClassName="font-medium text-[16px] text-slate-800 dark:text-slate-200"
                  />
                </div>
                <ChevronDown
                  className={`no-print w-4 h-4 text-slate-400 shrink-0 mt-1 transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-4 pt-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 space-y-2">
                  <BiBlock
                    text={sq.answer}
                    lang={lang}
                    enClassName="text-sm text-slate-800 dark:text-slate-200 leading-relaxed"
                    urClassName="text-[15.5px] text-slate-700 dark:text-slate-200"
                  />
                  {(sq.example || sq.shortcut) && (
                    <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-600 dark:text-slate-400">
                      {sq.example && (
                        <span>
                          <strong className="text-slate-800 dark:text-slate-200">Example:</strong>{' '}
                          {sq.example}
                        </span>
                      )}
                      {sq.shortcut && <span className="kbd-key">{sq.shortcut}</span>}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* 3. 10-MARK LONG QUESTION */}
      <section className={`space-y-4 ${activeTab === 'long' ? 'block' : 'hidden print-expand'}`}>
        <div className="print-only pt-4 border-t border-slate-300">
          <h2 className="font-display text-lg font-bold">10-Mark Long Question</h2>
        </div>
        {topic.longQAs.map((lq) => {
          const isOpen = openLongIds[lq.id] ?? true;
          return (
            <div
              key={lq.id}
              className="print-card rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleLong(lq.id)}
                className="w-full px-5 py-4 text-left flex items-start justify-between gap-4 hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors cursor-pointer"
              >
                <div className="space-y-1 flex-1">
                  <p className={`text-xs font-mono font-semibold tabular-nums ${THEME_TEXT[chapter.theme]}`}>
                    LONG QUESTION · {lq.marks} MARKS
                  </p>
                  <BiBlock
                    text={lq.question}
                    lang={lang}
                    compact
                    enClassName="font-display font-semibold text-base text-slate-900 dark:text-slate-100"
                    urClassName="font-semibold text-[16px] text-slate-800 dark:text-slate-200"
                  />
                </div>
                <ChevronDown
                  className={`no-print w-4 h-4 text-slate-400 shrink-0 mt-1 transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-6 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-5">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">
                      Introduction · تعارف
                    </h4>
                    <BiBlock text={lq.intro} lang={lang} />
                  </div>

                  {lq.diagramId && DIAGRAM_MAP[lq.diagramId] && (
                    <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/50 p-3">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
                        Exam Diagram Reference: <strong>{DIAGRAM_MAP[lq.diagramId].title.en}</strong>
                      </p>
                      <div dangerouslySetInnerHTML={{ __html: DIAGRAM_MAP[lq.diagramId].svg }} />
                    </div>
                  )}

                  {lq.sections.map((s, i) => (
                    <div key={i} className="space-y-2">
                      <h4 className="font-display font-semibold text-[15px] text-slate-900 dark:text-slate-100">
                        {lang !== 'ur' && s.heading.en}
                        {lang === 'both' && <span className="mx-1.5 text-slate-300">·</span>}
                        {lang !== 'en' && (
                          <span dir="rtl" className="font-urdu">
                            {s.heading.ur}
                          </span>
                        )}
                      </h4>
                      <ul className="space-y-2 pl-4 list-disc marker:text-slate-400">
                        {s.points.map((pt, j) => (
                          <li key={j}>
                            <BiBlock
                              text={pt}
                              lang={lang}
                              compact
                              enClassName="text-sm text-slate-700 dark:text-slate-300"
                              urClassName="text-[15px] text-slate-700 dark:text-slate-300"
                            />
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  {lq.table && (
                    <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                      <table className="w-full text-sm text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                            {lq.table.headers.map((h, i) => (
                              <th key={i} className="px-3.5 py-2 font-semibold">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                          {lq.table.rows.map((r, ri) => (
                            <tr key={ri}>
                              {r.map((c, ci) => (
                                <td key={ci} className="px-3.5 py-2 text-slate-700 dark:text-slate-300">
                                  {c}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">
                      Conclusion · خلاصہ
                    </h4>
                    <BiBlock text={lq.conclusion} lang={lang} />
                  </div>

                  {/* PBTE Practice Marking Breakdown */}
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">
                      Suggested Marking Breakdown (Practice Guide)
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
                      {lq.markingGuide.map((mg, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between border-b border-slate-200/70 dark:border-slate-800 pb-1"
                        >
                          <span className="text-slate-700 dark:text-slate-300">{mg.part}</span>
                          <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                            {mg.marks}m
                          </span>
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

      {/* 4. TOPIC MCQS */}
      <section className={`space-y-4 ${activeTab === 'mcqs' ? 'block' : 'hidden print-expand'}`}>
        <div className="no-print flex flex-wrap items-center justify-between gap-2 pb-1">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Score:{' '}
            <strong className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
              {correctCount}/{topic.mcqs.length}
            </strong>{' '}
            <span className="text-slate-400">·</span> Answered{' '}
            <span className="font-mono tabular-nums">{answeredCount}</span>
          </p>
          <button
            type="button"
            onClick={() => onResetTopicMcqs(topic.mcqs.map((m) => m.id))}
            className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Topic Quiz
          </button>
        </div>

        {topic.mcqs.map((mcq, idx) => {
          const picked = mcqAnswers[mcq.id];
          const answered = picked !== undefined;
          const isCorrect = picked === mcq.correctIndex;
          const letters = ['A', 'B', 'C', 'D'];

          return (
            <div
              key={mcq.id}
              className="print-card rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1 flex-1">
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    MCQ {idx + 1} · {mcq.difficulty}
                  </p>
                  <BiBlock
                    text={mcq.question}
                    lang={lang}
                    compact
                    enClassName="font-medium text-slate-900 dark:text-slate-100"
                    urClassName="font-medium text-[16px] text-slate-800 dark:text-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {mcq.options.map((opt, oIdx) => {
                  const isThisPicked = picked === oIdx;
                  const isThisCorrect = oIdx === mcq.correctIndex;

                  let btnClass =
                    'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200';
                  if (answered) {
                    if (isThisCorrect) {
                      btnClass =
                        'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-medium';
                    } else if (isThisPicked) {
                      btnClass =
                        'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                    } else {
                      btnClass =
                        'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-400 dark:text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={answered}
                      onClick={() => onAnswerMcq(mcq.id, oIdx)}
                      className={`text-left px-3.5 py-2.5 rounded-lg border text-sm flex items-center justify-between gap-2 transition-colors ${
                        answered ? 'cursor-default' : 'cursor-pointer'
                      } ${btnClass}`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="font-mono font-semibold text-xs text-slate-500 dark:text-slate-400">
                          {letters[oIdx]}.
                        </span>
                        <span>{opt}</span>
                      </span>
                      {answered && isThisCorrect && (
                        <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                          ✓ Correct
                        </span>
                      )}
                      {answered && isThisPicked && !isThisCorrect && (
                        <span className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                          ✕ Wrong
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div
                  className={`rounded-lg p-3 border text-sm ${
                    isCorrect
                      ? 'border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/25'
                      : 'border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/25'
                  }`}
                >
                  <p className="font-semibold text-xs mb-1">
                    {isCorrect
                      ? `✓ Correct (${letters[mcq.correctIndex]})`
                      : `✕ Correct Answer: ${letters[mcq.correctIndex]} — ${mcq.options[mcq.correctIndex]}`}
                  </p>
                  <BiBlock
                    text={mcq.explanation}
                    lang={lang}
                    compact
                    enClassName="text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                    urClassName="text-sm text-slate-700 dark:text-slate-200"
                  />
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Prev / Next Topic Footer */}
      <footer className="no-print pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        {prevTopic ? (
          <button
            type="button"
            onClick={() => onNavigateTopic(prevTopic.chapterId, prevTopic.topicId)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="truncate max-w-[220px]">{prevTopic.label}</span>
          </button>
        ) : (
          <span />
        )}

        {nextTopic && (
          <button
            type="button"
            onClick={() => onNavigateTopic(nextTopic.chapterId, nextTopic.topicId)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 dark:bg-sky-600 text-white text-sm font-medium hover:bg-slate-800 dark:hover:bg-sky-500 cursor-pointer"
          >
            <span className="truncate max-w-[220px]">{nextTopic.label}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </footer>
    </article>
  );
}
