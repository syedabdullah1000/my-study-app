import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileText,
  FlaskConical,
  Keyboard,
  Layers,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Printer,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { FlashcardsView } from './components/FlashcardsView';
import { MockExamView } from './components/MockExamView';
import { PracticalsView } from './components/PracticalsView';
import { ShortcutsView } from './components/ShortcutsView';
import { TopicView } from './components/TopicView';
import { ALL_TOPICS, CHAPTERS, TOTAL_TOPICS } from './data/chapters';
import { SHORTCUTS } from './data/extras';
import { PRACTICALS } from './data/practicals';
import type { AppThemeKey, LangMode, MockExamAttempt } from './types/syllabus';
import { downloadOfflineStudyBook } from './utils/offlineExporter';

type ViewId = 'book' | 'practicals' | 'mock' | 'flashcards' | 'shortcuts';

const STORAGE_KEY = 'pbte-dit-ms-office-2016-v1';

interface PersistedState {
  lang: LangMode;
  theme: 'light' | 'dark';
  completedTopics: string[];
  completedPracticals: number[];
  mcqAnswers: Record<string, number>;
  flashcardStatus: Record<string, 'mastered' | 'review'>;
  mockExamHistory: MockExamAttempt[];
  activeTopicId: string;
}

const DEFAULT_STATE: PersistedState = {
  lang: 'both',
  theme: 'light',
  completedTopics: [],
  completedPracticals: [],
  mcqAnswers: {},
  flashcardStatus: {},
  mockExamHistory: [],
  activeTopicId: ALL_TOPICS[0]?.id ?? 't1-1',
};

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      lang: parsed.lang === 'en' || parsed.lang === 'ur' || parsed.lang === 'both' ? parsed.lang : 'both',
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      completedTopics: Array.isArray(parsed.completedTopics) ? parsed.completedTopics : [],
      completedPracticals: Array.isArray(parsed.completedPracticals) ? parsed.completedPracticals : [],
      mcqAnswers: parsed.mcqAnswers && typeof parsed.mcqAnswers === 'object' ? parsed.mcqAnswers : {},
      flashcardStatus:
        parsed.flashcardStatus && typeof parsed.flashcardStatus === 'object' ? parsed.flashcardStatus : {},
      mockExamHistory: Array.isArray(parsed.mockExamHistory) ? parsed.mockExamHistory : [],
      activeTopicId:
        typeof parsed.activeTopicId === 'string' && ALL_TOPICS.some((t) => t.id === parsed.activeTopicId)
          ? parsed.activeTopicId
          : DEFAULT_STATE.activeTopicId,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

const NAV_ITEMS: { id: ViewId; label: string; icon: typeof BookOpen }[] = [
  { id: 'book', label: 'Study Book', icon: BookOpen },
  { id: 'practicals', label: 'Practicals', icon: FlaskConical },
  { id: 'mock', label: 'Mock Exam', icon: ClipboardCheck },
  { id: 'flashcards', label: 'Flashcards', icon: Layers },
  { id: 'shortcuts', label: 'Shortcuts', icon: Keyboard },
];

const APP_DOT: Record<AppThemeKey, string> = {
  general: 'bg-sky-600',
  word: 'bg-blue-600',
  excel: 'bg-emerald-600',
  ppt: 'bg-orange-600',
  access: 'bg-rose-600',
};

const APP_ACTIVE_BG: Record<AppThemeKey, string> = {
  general: 'bg-sky-50 dark:bg-sky-950/50 text-sky-800 dark:text-sky-300',
  word: 'bg-blue-50 dark:bg-blue-950/50 text-blue-800 dark:text-blue-300',
  excel: 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300',
  ppt: 'bg-orange-50 dark:bg-orange-950/50 text-orange-800 dark:text-orange-300',
  access: 'bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300',
};

export default function App() {
  const initial = useMemo(() => loadState(), []);

  const [view, setView] = useState<ViewId>('book');
  const [lang, setLang] = useState<LangMode>(initial.lang);
  const [theme, setTheme] = useState<'light' | 'dark'>(initial.theme);
  const [activeTopicId, setActiveTopicId] = useState<string>(initial.activeTopicId);
  const [completedTopics, setCompletedTopics] = useState<string[]>(initial.completedTopics);
  const [completedPracticals, setCompletedPracticals] = useState<number[]>(initial.completedPracticals);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>(initial.mcqAnswers);
  const [flashcardStatus, setFlashcardStatus] = useState<Record<string, 'mastered' | 'review'>>(
    initial.flashcardStatus,
  );
  const [mockExamHistory, setMockExamHistory] = useState<MockExamAttempt[]>(initial.mockExamHistory);

  const [drawerOpen, setDrawerOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [downloadToast, setDownloadToast] = useState(false);

  const searchBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        lang,
        theme,
        completedTopics,
        completedPracticals,
        mcqAnswers,
        flashcardStatus,
        mockExamHistory,
        activeTopicId,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [
    lang,
    theme,
    completedTopics,
    completedPracticals,
    mcqAnswers,
    flashcardStatus,
    mockExamHistory,
    activeTopicId,
  ]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  // Active chapter/topic + prev/next pointers across chapters
  const flatIndex = ALL_TOPICS.findIndex((t) => t.id === activeTopicId);
  const safeIndex = flatIndex >= 0 ? flatIndex : 0;
  const activeTopic = ALL_TOPICS[safeIndex];
  const activeChapter = CHAPTERS.find((c) => c.id === activeTopic.chapterId) ?? CHAPTERS[0];
  const prevT = safeIndex > 0 ? ALL_TOPICS[safeIndex - 1] : undefined;
  const nextT = safeIndex < ALL_TOPICS.length - 1 ? ALL_TOPICS[safeIndex + 1] : undefined;

  const mcqStats = useMemo(() => {
    const allMcqs = ALL_TOPICS.flatMap((t) => t.mcqs);
    const attempted = allMcqs.filter((m) => mcqAnswers[m.id] !== undefined).length;
    const correct = allMcqs.filter((m) => mcqAnswers[m.id] === m.correctIndex).length;
    return {
      attempted,
      correct,
      accuracy: attempted > 0 ? Math.round((correct / attempted) * 100) : null,
    };
  }, [mcqAnswers]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    const topics = ALL_TOPICS.filter(
      (t) =>
        t.number.toLowerCase().includes(q) ||
        t.title.en.toLowerCase().includes(q) ||
        t.title.ur.includes(q) ||
        t.summary.en.toLowerCase().includes(q) ||
        t.officialPoints.some((op) => op.toLowerCase().includes(q)),
    ).slice(0, 6);
    const labs = PRACTICALS.filter(
      (p) =>
        String(p.number).includes(q) ||
        p.title.en.toLowerCase().includes(q) ||
        p.title.ur.includes(q) ||
        (p.keyRef ?? '').toLowerCase().includes(q),
    ).slice(0, 4);
    const keys = SHORTCUTS.filter(
      (s) =>
        s.keys.toLowerCase().includes(q) ||
        s.action.en.toLowerCase().includes(q) ||
        s.action.ur.includes(q),
    ).slice(0, 4);
    return { topics, labs, keys, total: topics.length + labs.length + keys.length };
  }, [searchQuery]);

  const handleToggleTopic = (topicId: string) => {
    setCompletedTopics((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId],
    );
  };

  const handleTogglePractical = (num: number) => {
    setCompletedPracticals((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num],
    );
  };

  const handleAnswerMcq = (mcqId: string, optionIndex: number) => {
    setMcqAnswers((prev) => ({ ...prev, [mcqId]: optionIndex }));
  };

  const handleResetTopicMcqs = (mcqIds: string[]) => {
    setMcqAnswers((prev) => {
      const next = { ...prev };
      for (const id of mcqIds) delete next[id];
      return next;
    });
  };

  const handleNavigateTopic = (_chapterId: string, topicId: string) => {
    setView('book');
    setActiveTopicId(topicId);
    setMobileDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveMockAttempt = (attempt: MockExamAttempt) => {
    setMockExamHistory((prev) => [attempt, ...prev]);
  };

  const handleDownloadOffline = () => {
    downloadOfflineStudyBook();
    setDownloadToast(true);
    window.setTimeout(() => setDownloadToast(false), 3200);
  };

  const overallPercent = Math.round(
    ((completedTopics.length + completedPracticals.length) / (TOTAL_TOPICS + PRACTICALS.length)) * 100,
  );

  const renderSyllabusList = () => (
    <div className="space-y-4">
      {/* Compact Progress Meter */}
      <div className="px-2 pb-3 border-b border-slate-200 dark:border-slate-800 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-slate-600 dark:text-slate-300">Course Progress</span>
          <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
            {overallPercent}%
          </span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-sky-600 transition-all duration-300"
            style={{ width: `${overallPercent}%` }}
          />
        </div>
        <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
          {completedTopics.length}/{TOTAL_TOPICS} Topics · {completedPracticals.length}/60 Labs
          {mcqStats.accuracy !== null ? ` · MCQ ${mcqStats.accuracy}%` : ''}
        </p>
      </div>

      {/* 5 Chapters -> 26 Topics */}
      <nav aria-label="Course Syllabus" className="space-y-4 pb-8">
        {CHAPTERS.map((ch) => {
          const chDone = ch.topics.filter((t) => completedTopics.includes(t.id)).length;
          return (
            <div key={ch.id} className="space-y-1">
              <div className="px-2 flex items-start justify-between gap-2">
                <div className="flex items-start gap-2 min-w-0">
                  <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${APP_DOT[ch.theme]}`} />
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      Chapter {ch.number} · {ch.practicalRange}
                    </p>
                    <p className="text-xs font-display font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                      {ch.title.en}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-slate-400 shrink-0 tabular-nums">
                  {chDone}/{ch.topics.length}
                </span>
              </div>

              <div className="space-y-0.5 pl-1">
                {ch.topics.map((tp) => {
                  const isActive = tp.id === activeTopic.id && view === 'book';
                  const isDone = completedTopics.includes(tp.id);
                  return (
                    <button
                      key={tp.id}
                      type="button"
                      onClick={() => handleNavigateTopic(ch.id, tp.id)}
                      className={`w-full text-left px-2.5 py-2 rounded-lg text-xs transition-colors flex items-start gap-2 cursor-pointer ${
                        isActive
                          ? `${APP_ACTIVE_BG[ch.theme]} font-semibold`
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-slate-100'
                      }`}
                    >
                      <span className="mt-0.5 shrink-0">
                        {isDone ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                            {tp.number}
                          </span>
                        )}
                      </span>
                      <span className="min-w-0 leading-snug">
                        <span className="block truncate">{tp.title.en}</span>
                        {lang !== 'en' && (
                          <span
                            dir="rtl"
                            className="font-urdu block text-[13px] font-normal text-slate-500 dark:text-slate-400 truncate"
                          >
                            {tp.title.ur}
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* 3-Zone Top Navigation Bar */}
      <header className="no-print sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-[1440px] mx-auto px-4 h-14 flex items-center justify-between gap-4">
          {/* Left: Brand Wordmark */}
          <button
            type="button"
            onClick={() => setView('book')}
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap cursor-pointer"
          >
            <span className="w-8 h-8 rounded-lg bg-sky-700 text-white font-display font-bold text-xs flex items-center justify-center">
              MS
            </span>
            <span className="text-left leading-tight">
              <span className="block font-display font-bold text-sm text-slate-900 dark:text-slate-50">
                PBTE DIT · MS Office 2016
              </span>
              <span className="hidden sm:block text-[11px] text-slate-500 dark:text-slate-400">
                1st Semester Bilingual Study Book
              </span>
            </span>
          </button>

          {/* Center: 5 Single-Line Nav Links */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const active = view === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setView(id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {label}
                </button>
              );
            })}
          </nav>

          {/* Right: Single Primary Action + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDownloadOffline}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-sky-700 hover:bg-sky-600 text-white text-sm font-medium whitespace-nowrap transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Download HTML</span>
              <span className="sm:hidden">HTML</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <nav className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2 grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setView(id);
                  setMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium cursor-pointer ${
                  view === id
                    ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {label}
              </button>
            ))}
          </nav>
        )}
      </header>

      {/* Secondary Workspace Control Strip */}
      <div className="no-print border-b border-slate-200 dark:border-slate-800 bg-slate-50/95 dark:bg-slate-950/95">
        <div className="max-w-[1440px] mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2.5">
          {/* Left: Drawer Toggle + Language Mode + Search */}
          <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[240px]">
            {view === 'book' && (
              <>
                <button
                  type="button"
                  onClick={() => setDrawerOpen((o) => !o)}
                  title={drawerOpen ? 'Collapse Syllabus' : 'Expand Syllabus'}
                  className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {drawerOpen ? (
                    <PanelLeftClose className="w-3.5 h-3.5" />
                  ) : (
                    <PanelLeftOpen className="w-3.5 h-3.5" />
                  )}
                  Syllabus
                </button>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(true)}
                  className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Topics ({TOTAL_TOPICS})
                </button>
              </>
            )}

            {/* Both | EN | اردو Segmented Control */}
            <div
              role="group"
              aria-label="Language mode"
              className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden"
            >
              {([
                { id: 'both', label: 'Both' },
                { id: 'en', label: 'EN' },
                { id: 'ur', label: 'اردو' },
              ] as { id: LangMode; label: string }[]).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLang(opt.id)}
                  className={`px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    lang === opt.id
                      ? 'bg-sky-700 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Global Live Search */}
            <div ref={searchBoxRef} className="relative flex-1 max-w-sm min-w-[180px]">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="Search topics, practicals, shortcuts..."
                className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
              />

              {searchFocused && searchResults && (
                <div className="absolute left-0 right-0 top-full mt-1.5 z-40 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg max-h-[380px] overflow-y-auto thin-scroll p-2 space-y-2">
                  {searchResults.total === 0 ? (
                    <p className="text-xs text-slate-500 px-2 py-3 text-center">
                      No matches found for &ldquo;{searchQuery}&rdquo;.
                    </p>
                  ) : (
                    <>
                      {searchResults.topics.length > 0 && (
                        <div>
                          <p className="px-2 py-1 text-[10px] font-mono uppercase tracking-wide text-slate-400">
                            Topics
                          </p>
                          {searchResults.topics.map((t) => (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => {
                                handleNavigateTopic(t.chapterId, t.id);
                                setSearchFocused(false);
                                setSearchQuery('');
                              }}
                              className="w-full text-left px-2 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-xs flex items-center justify-between gap-2 cursor-pointer"
                            >
                              <span className="truncate">
                                <span className="font-mono text-slate-400 mr-1.5">{t.number}</span>
                                {t.title.en}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                      {searchResults.labs.length > 0 && (
                        <div className="border-t border-slate-100 dark:border-slate-800 pt-1">
                          <p className="px-2 py-1 text-[10px] font-mono uppercase tracking-wide text-slate-400">
                            Practicals
                          </p>
                          {searchResults.labs.map((p) => (
                            <button
                              key={p.number}
                              type="button"
                              onClick={() => {
                                setView('practicals');
                                setSearchFocused(false);
                                setSearchQuery('');
                              }}
                              className="w-full text-left px-2 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-xs truncate cursor-pointer"
                            >
                              <span className="font-mono text-slate-400 mr-1.5">#{p.number}</span>
                              {p.title.en}
                            </button>
                          ))}
                        </div>
                      )}
                      {searchResults.keys.length > 0 && (
                        <div className="border-t border-slate-100 dark:border-slate-800 pt-1">
                          <p className="px-2 py-1 text-[10px] font-mono uppercase tracking-wide text-slate-400">
                            Shortcuts
                          </p>
                          {searchResults.keys.map((s) => (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => {
                                setView('shortcuts');
                                setSearchFocused(false);
                                setSearchQuery('');
                              }}
                              className="w-full text-left px-2 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-xs flex items-center justify-between gap-2 cursor-pointer"
                            >
                              <span className="truncate">{s.action.en}</span>
                              <span className="kbd-key shrink-0">{s.keys}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right: Print PDF + Theme */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden xl:inline text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums mr-1">
              {completedTopics.length}/{TOTAL_TOPICS} Topics · {completedPracticals.length}/60 Labs
            </span>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print PDF
            </button>
            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label="Toggle color theme"
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Print-Only Cover Header */}
      <div className="print-only px-6 pt-4 pb-3 border-b-2 border-slate-900 mb-6">
        <h1 className="font-display text-2xl font-bold text-slate-900">
          PBTE 2-Year DIT (1st Semester) — MS Office 2016
        </h1>
        <p className="text-xs text-slate-600 mt-1">
          Official Syllabus Bilingual Study Book (English + اردو) · 75 Theory Marks · 25 Practical Marks · 5 Chapters · 26 Topics · 60 Practicals
        </p>
      </div>

      {/* Main Content Area */}
      {view === 'book' ? (
        <div className="max-w-[1440px] mx-auto flex min-h-[calc(100vh-110px)]">
          {/* Desktop Collapsible Syllabus Drawer */}
          {drawerOpen && (
            <aside className="no-print hidden lg:block w-[300px] shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-3 sticky top-[101px] h-[calc(100vh-101px)] overflow-y-auto thin-scroll">
              {renderSyllabusList()}
            </aside>
          )}

          {/* Mobile Slide-Over Syllabus Drawer */}
          {mobileDrawerOpen && (
            <div className="no-print lg:hidden fixed inset-0 z-50 flex">
              <div
                className="fixed inset-0 bg-slate-950/50"
                onClick={() => setMobileDrawerOpen(false)}
              />
              <aside className="relative w-[300px] max-w-[85vw] bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-3 overflow-y-auto thin-scroll z-10">
                <div className="flex items-center justify-between px-2 pb-3 mb-2 border-b border-slate-200 dark:border-slate-800">
                  <span className="font-display font-bold text-sm">Official PBTE Syllabus</span>
                  <button
                    type="button"
                    onClick={() => setMobileDrawerOpen(false)}
                    className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                {renderSyllabusList()}
              </aside>
            </div>
          )}

          <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-10 py-6 sm:py-8">
            <div className="max-w-4xl mx-auto">
              <TopicView
                chapter={activeChapter}
                topic={activeTopic}
                lang={lang}
                isCompleted={completedTopics.includes(activeTopic.id)}
                onToggleComplete={handleToggleTopic}
                mcqAnswers={mcqAnswers}
                onAnswerMcq={handleAnswerMcq}
                onResetTopicMcqs={handleResetTopicMcqs}
                prevTopic={
                  prevT
                    ? {
                        chapterId: prevT.chapterId,
                        topicId: prevT.id,
                        label: `${prevT.number} ${prevT.title.en}`,
                      }
                    : undefined
                }
                nextTopic={
                  nextT
                    ? {
                        chapterId: nextT.chapterId,
                        topicId: nextT.id,
                        label: `${nextT.number} ${nextT.title.en}`,
                      }
                    : undefined
                }
                onNavigateTopic={handleNavigateTopic}
              />
            </div>
          </main>
        </div>
      ) : (
        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          {view === 'practicals' && (
            <PracticalsView
              lang={lang}
              completedPracticals={completedPracticals}
              onTogglePractical={handleTogglePractical}
            />
          )}
          {view === 'mock' && (
            <MockExamView
              lang={lang}
              history={mockExamHistory}
              onSaveAttempt={handleSaveMockAttempt}
            />
          )}
          {view === 'flashcards' && (
            <FlashcardsView
              lang={lang}
              statusMap={flashcardStatus}
              onSetStatus={(id, status) =>
                setFlashcardStatus((prev) => ({ ...prev, [id]: status }))
              }
            />
          )}
          {view === 'shortcuts' && <ShortcutsView lang={lang} />}
        </main>
      )}

      {/* Subtle Download Toast */}
      {downloadToast && (
        <div
          role="status"
          className="no-print fixed bottom-5 right-5 z-50 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-white dark:bg-slate-900 shadow-lg px-4 py-3 flex items-center gap-2.5 text-sm"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>Offline HTML study book downloaded — works with zero internet.</span>
        </div>
      )}
    </div>
  );
}
