import type { BiText, LangMode } from '../types/syllabus';

interface BiBlockProps {
  text: BiText;
  lang: LangMode;
  className?: string;
  enClassName?: string;
  urClassName?: string;
  compact?: boolean;
}

export function BiBlock({
  text,
  lang,
  className = '',
  enClassName = '',
  urClassName = '',
  compact = false,
}: BiBlockProps) {
  return (
    <div className={className}>
      {lang !== 'ur' && (
        <p className={`text-slate-800 dark:text-slate-200 leading-relaxed ${enClassName}`}>
          {text.en}
        </p>
      )}
      {lang !== 'en' && (
        <p
          dir="rtl"
          className={`font-urdu text-slate-700 dark:text-slate-300 text-right ${
            compact ? 'text-[15px] mt-0.5' : 'text-[16px] mt-1.5'
          } ${urClassName}`}
        >
          {text.ur}
        </p>
      )}
    </div>
  );
}

interface BiInlineProps {
  text: BiText;
  lang: LangMode;
  enClassName?: string;
  urClassName?: string;
}

export function BiInline({ text, lang, enClassName = '', urClassName = '' }: BiInlineProps) {
  if (lang === 'en') return <span className={enClassName}>{text.en}</span>;
  if (lang === 'ur') {
    return (
      <span dir="rtl" className={`font-urdu ${urClassName}`}>
        {text.ur}
      </span>
    );
  }
  return (
    <>
      <span className={enClassName}>{text.en}</span>
      <span className="mx-1.5 text-slate-400 dark:text-slate-500">·</span>
      <span dir="rtl" className={`font-urdu ${urClassName}`}>
        {text.ur}
      </span>
    </>
  );
}
