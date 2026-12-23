import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { FLASHCARDS } from '../data/extras';
import type { LangMode } from '../types/syllabus';
import { BiBlock } from './BiBlock';

interface FlashcardsViewProps {
  lang: LangMode;
  statusMap: Record<string, 'mastered' | 'review'>;
  onSetStatus: (id: string, status: 'mastered' | 'review') => void;
}

const CHAPTER_FILTERS = [
  { id: 'all', label: 'All Chapters' },
  { id: 'ch1', label: 'Ch 1 · Intro' },
  { id: 'ch2', label: 'Ch 2 · Word' },
  { id: 'ch3', label: 'Ch 3 · Excel' },
  { id: 'ch4', label: 'Ch 4 · PowerPoint' },
  { id: 'ch5', label: 'Ch 5 · Access' },
];

export function FlashcardsView({ lang, statusMap, onSetStatus }: FlashcardsViewProps) {
  const [filter, setFilter] = useState('all');
  const [seed, setSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo(() => {
    const base = filter === 'all' ? FLASHCARDS : FLASHCARDS.filter((c) => c.chapterId === filter);
    if (seed === 0) return base;
    const copy = [...base];
    let s = seed;
    for (let i = copy.length - 1; i > 0; i--) {
      s = (s * 16807) % 2147483647;
      const j = s % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [filter, seed]);

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [filter, seed]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        setIndex((i) => Math.min(deck.length - 1, i + 1));
        setFlipped(false);
      } else if (e.key === 'ArrowLeft') {
        setIndex((i) => Math.max(0, i - 1));
        setFlipped(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [deck.length]);

  const card = deck[index];
  const masteredCount = FLASHCARDS.filter((c) => statusMap[c.id] === 'mastered').length;
  const reviewCount = FLASHCARDS.filter((c) => statusMap[c.id] === 'review').length;

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <header className="pb-5 border-b border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-mono uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Rapid Exam Revision · Press Space to Flip
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 mt-0.5">
              Interactive Flashcards
            </h1>
          </div>
          <p className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400">
            <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
              {masteredCount} Mastered
            </span>
            <span className="mx-2 text-slate-300 dark:text-slate-700">·</span>
            <span className="text-amber-700 dark:text-amber-400 font-semibold">
              {reviewCount} Review
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {CHAPTER_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  filter === f.id
                    ? 'border-slate-900 dark:border-sky-400 bg-slate-900 dark:bg-sky-600 text-white'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSeed((s) => s + 17)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Shuffle
          </button>
        </div>
      </header>

      {card && (
        <>
          <div className="flex items-center justify-between text-xs font-mono text-slate-500 tabular-nums">
            <span>
              Card {index + 1} of {deck.length}
            </span>
            <span>
              {statusMap[card.id] === 'mastered'
                ? '✓ Mastered'
                : statusMap[card.id] === 'review'
                  ? '● Needs Review'
                  : 'Not rated yet'}
            </span>
          </div>

          {/* 3D Flip Stage */}
          <div
            className="flip-stage cursor-pointer select-none"
            onClick={() => setFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            aria-label="Flip flashcard"
          >
            <div className={`flip-inner ${flipped ? 'is-flipped' : ''}`}>
              {/* Front */}
              <div className="flip-face absolute inset-0 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 flex flex-col items-center justify-center text-center shadow-sm">
                <p className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-5">
                  Question · Click to Flip
                </p>
                <BiBlock
                  text={card.front}
                  lang={lang}
                  enClassName="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100"
                  urClassName="text-xl font-semibold text-slate-700 dark:text-slate-300 mt-3 text-center"
                />
              </div>

              {/* Back */}
              <div className="flip-face flip-back absolute inset-0 rounded-2xl border border-sky-200 dark:border-sky-800 bg-sky-50 dark:bg-slate-900 p-8 flex flex-col items-center justify-center text-center shadow-sm">
                <p className="text-xs font-mono uppercase tracking-widest text-sky-700 dark:text-sky-400 mb-4">
                  Answer
                </p>
                <BiBlock
                  text={card.back}
                  lang={lang}
                  enClassName="text-base sm:text-lg font-medium text-slate-900 dark:text-slate-100 max-w-xl"
                  urClassName="text-[17px] text-slate-800 dark:text-slate-200 mt-3 text-center max-w-xl"
                />
                {card.code && (
                  <code className="mt-5 kbd-key text-sm px-3 py-1">{card.code}</code>
                )}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => {
                setIndex((i) => Math.max(0, i - 1));
                setFlipped(false);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm disabled:opacity-40 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Prev
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onSetStatus(card.id, 'review');
                  if (index < deck.length - 1) {
                    setIndex((i) => i + 1);
                    setFlipped(false);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 text-sm font-medium cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Needs Review
              </button>
              <button
                type="button"
                onClick={() => {
                  onSetStatus(card.id, 'mastered');
                  if (index < deck.length - 1) {
                    setIndex((i) => i + 1);
                    setFlipped(false);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Mastered
              </button>
            </div>

            <button
              type="button"
              disabled={index === deck.length - 1}
              onClick={() => {
                setIndex((i) => Math.min(deck.length - 1, i + 1));
                setFlipped(false);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm disabled:opacity-40 cursor-pointer"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
