import { useEffect, useRef, useState } from 'react';
import { Keyboard, Lightbulb, MousePointerClick } from 'lucide-react';
import type { DiagramSpec, LangMode } from '../types/syllabus';
import { BiBlock } from './BiBlock';

interface DiagramInspectorProps {
  diagram: DiagramSpec;
  lang: LangMode;
}

const ACCENT_RING: Record<DiagramSpec['theme'], string> = {
  general: 'bg-sky-700 text-white border-sky-700',
  word: 'bg-blue-600 text-white border-blue-600',
  excel: 'bg-emerald-600 text-white border-emerald-600',
  ppt: 'bg-orange-600 text-white border-orange-600',
  access: 'bg-rose-700 text-white border-rose-700',
};

export function DiagramInspector({ diagram, lang }: DiagramInspectorProps) {
  const [activeId, setActiveId] = useState<string>(diagram.hotspots[0]?.id ?? '1');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveId(diagram.hotspots[0]?.id ?? '1');
  }, [diagram.id]);

  // Attach click + keyboard handlers to SVG hotspot pins
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const groups = root.querySelectorAll<SVGGElement>('[data-hs]');
    const onClick = (e: Event) => {
      const target = e.currentTarget as SVGGElement;
      const hsId = target.getAttribute('data-hs');
      if (hsId) setActiveId(hsId);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const target = e.currentTarget as SVGGElement;
        const hsId = target.getAttribute('data-hs');
        if (hsId) setActiveId(hsId);
      }
    };

    groups.forEach((g) => {
      const hsId = g.getAttribute('data-hs');
      const circle = g.querySelector('circle');
      if (circle) {
        if (hsId === activeId) {
          circle.setAttribute('r', '15');
          circle.setAttribute('stroke-width', '3');
        } else {
          circle.setAttribute('r', '13');
          circle.setAttribute('stroke-width', '2.2');
        }
      }
      g.style.opacity = hsId === activeId ? '1' : '0.88';
      g.addEventListener('click', onClick);
      g.addEventListener('keydown', onKeyDown);
    });

    return () => {
      groups.forEach((g) => {
        g.removeEventListener('click', onClick);
        g.removeEventListener('keydown', onKeyDown);
      });
    };
  }, [activeId, diagram.svg]);

  const activeHotspot =
    diagram.hotspots.find((h) => h.id === activeId) ?? diagram.hotspots[0];

  return (
    <figure className="print-card rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="font-display font-semibold text-base text-slate-900 dark:text-slate-100">
            {lang !== 'ur' ? diagram.title.en : ''}
            {lang === 'both' && <span className="mx-2 text-slate-300 dark:text-slate-600">·</span>}
            {lang !== 'en' && (
              <span dir="rtl" className="font-urdu text-[15px]">
                {diagram.title.ur}
              </span>
            )}
          </h4>
          <BiBlock
            text={diagram.caption}
            lang={lang}
            compact
            enClassName="text-xs text-slate-500 dark:text-slate-400"
            urClassName="text-xs text-slate-500 dark:text-slate-400"
          />
        </div>
        <span className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
          <MousePointerClick className="w-3.5 h-3.5" />
          Interactive diagram
        </span>
      </div>

      {/* Two-zone stage: ~65% Diagram Canvas + ~35% Synchronized Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div
          ref={containerRef}
          className="lg:col-span-8 p-4 bg-slate-50/70 dark:bg-slate-950/50 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 flex items-center justify-center overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: diagram.svg }}
        />

        <div className="lg:col-span-4 p-4 flex flex-col justify-between gap-4 bg-white dark:bg-slate-900">
          <div>
            <div className="no-print flex flex-wrap gap-1.5 mb-3.5">
              {diagram.hotspots.map((hs) => {
                const isSelected = hs.id === activeHotspot?.id;
                return (
                  <button
                    key={hs.id}
                    type="button"
                    onClick={() => setActiveId(hs.id)}
                    className={`w-7 h-7 rounded-md text-xs font-semibold tabular-nums border transition-colors cursor-pointer ${
                      isSelected
                        ? ACCENT_RING[diagram.theme]
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {hs.label}
                  </button>
                );
              })}
            </div>

            {activeHotspot && (
              <div className="space-y-2.5">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                    PART {activeHotspot.label}
                  </span>
                </div>
                <BiBlock
                  text={activeHotspot.title}
                  lang={lang}
                  compact
                  enClassName="font-display font-semibold text-[15px] text-slate-900 dark:text-slate-100"
                  urClassName="font-urdu font-semibold text-[16px] text-slate-900 dark:text-slate-100"
                />
                <BiBlock
                  text={activeHotspot.description}
                  lang={lang}
                  enClassName="text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                  urClassName="text-[15px] text-slate-700 dark:text-slate-300"
                />

                {activeHotspot.shortcut && (
                  <div className="pt-1 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                    <Keyboard className="w-3.5 h-3.5 shrink-0" />
                    <span className="kbd-key">{activeHotspot.shortcut}</span>
                  </div>
                )}

                {activeHotspot.examTip && (
                  <div className="mt-2 rounded-lg border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-2.5 flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <BiBlock
                      text={activeHotspot.examTip}
                      lang={lang}
                      compact
                      enClassName="text-xs font-medium text-amber-900 dark:text-amber-200"
                      urClassName="text-xs text-amber-900 dark:text-amber-200"
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Complete legend summary for printing / quick scanning */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1">
            {diagram.hotspots.map((hs) => (
              <button
                key={hs.id}
                type="button"
                onClick={() => setActiveId(hs.id)}
                className={`w-full text-left flex items-baseline gap-2 px-1.5 py-1 rounded text-xs transition-colors cursor-pointer ${
                  hs.id === activeHotspot?.id
                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-medium'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <span className="font-mono font-semibold tabular-nums shrink-0">{hs.label}.</span>
                <span className="truncate">{hs.title.en}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}
