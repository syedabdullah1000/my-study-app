import type { DiagramSpec } from '../types/syllabus';

function hsPin(id: string, x: number, y: number, fill = '#dc2626'): string {
  return `<g class="hotspot-group" data-hs="${id}" role="button" tabindex="0" aria-label="Part ${id}">
    <circle class="hs-ring" cx="${x}" cy="${y}" r="13" fill="${fill}" stroke="#ffffff" stroke-width="2.2"/>
    <text x="${x}" y="${y + 4.5}" text-anchor="middle" font-family="Outfit,sans-serif" font-size="12" font-weight="700" fill="#ffffff">${id}</text>
  </g>`;
}

export const CORE_DIAGRAMS: DiagramSpec[] = [
  {
    id: 'office-flow',
    theme: 'general',
    title: {
      en: 'Office Automation Cycle & Software Licence Types',
      ur: 'آفس آٹومیشن کا عمل اور سافٹ ویئر لائسنس کی اقسام',
    },
    caption: {
      en: 'Click any numbered stage to understand how data moves through an automated office and how Open Source differs from Proprietary software.',
      ur: 'کسی بھی نمبر پر کلک کریں اور دیکھیں کہ آفس آٹومیشن میں ڈیٹا کیسے چلتا ہے اور اوپن سورس اور پروپرائٹری سافٹ ویئر میں کیا فرق ہے۔',
    },
    svg: `<svg class="diagram-svg" viewBox="0 0 800 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Office Automation Workflow and Licence Types">
      <rect x="0" y="0" width="800" height="300" rx="10" fill="#f8fafc"/>
      <text x="400" y="28" text-anchor="middle" font-family="Outfit,sans-serif" font-size="15" font-weight="700" fill="#0f172a">A. Office Automation Data Cycle</text>
      <defs>
        <marker id="arrBlue" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#0369a1"/></marker>
      </defs>
      <rect x="28" y="48" width="122" height="58" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.6"/>
      <text x="89" y="75" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="12.5" font-weight="700" fill="#0c4a6e">Create / Input</text>
      <text x="89" y="93" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#334155">Type letter / data</text>
      <line x1="150" y1="77" x2="176" y2="77" stroke="#0369a1" stroke-width="2" marker-end="url(#arrBlue)"/>

      <rect x="182" y="48" width="122" height="58" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.6"/>
      <text x="243" y="75" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="12.5" font-weight="700" fill="#0c4a6e">Process / Edit</text>
      <text x="243" y="93" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#334155">Format &amp; calculate</text>
      <line x1="304" y1="77" x2="330" y2="77" stroke="#0369a1" stroke-width="2" marker-end="url(#arrBlue)"/>

      <rect x="336" y="48" width="122" height="58" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.6"/>
      <text x="397" y="75" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="12.5" font-weight="700" fill="#0c4a6e">Store / Save</text>
      <text x="397" y="93" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#334155">.docx / .xlsx / DB</text>
      <line x1="458" y1="77" x2="484" y2="77" stroke="#0369a1" stroke-width="2" marker-end="url(#arrBlue)"/>

      <rect x="490" y="48" width="122" height="58" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.6"/>
      <text x="551" y="75" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="12.5" font-weight="700" fill="#0c4a6e">Retrieve</text>
      <text x="551" y="93" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#334155">Search &amp; reopen</text>
      <line x1="612" y1="77" x2="638" y2="77" stroke="#0369a1" stroke-width="2" marker-end="url(#arrBlue)"/>

      <rect x="644" y="48" width="128" height="58" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.6"/>
      <text x="708" y="75" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="12.5" font-weight="700" fill="#0c4a6e">Share / Print</text>
      <text x="708" y="93" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#334155">PDF, email, printer</text>

      <line x1="30" y1="132" x2="770" y2="132" stroke="#cbd5e1" stroke-dasharray="5 4"/>
      <text x="400" y="156" text-anchor="middle" font-family="Outfit,sans-serif" font-size="15" font-weight="700" fill="#0f172a">B. Software Classification by Licence</text>

      <rect x="310" y="168" width="180" height="34" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
      <text x="400" y="189" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="12.5" font-weight="700" fill="#92400e">Application Software</text>

      <line x1="360" y1="202" x2="215" y2="225" stroke="#475569" stroke-width="1.6"/>
      <line x1="440" y1="202" x2="585" y2="225" stroke="#475569" stroke-width="1.6"/>

      <rect x="55" y="226" width="320" height="58" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
      <text x="215" y="248" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="13" font-weight="700" fill="#065f46">1.1.1 Open Source Software</text>
      <text x="215" y="268" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#334155">Source code available · LibreOffice, Linux, Firefox, VLC</text>

      <rect x="425" y="226" width="320" height="58" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
      <text x="585" y="248" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="13" font-weight="700" fill="#1e40af">1.1.2 Proprietary Software</text>
      <text x="585" y="268" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#334155">Closed source code · MS Office, Windows, Photoshop</text>

      ${hsPin('1', 89, 44, '#0369a1')}
      ${hsPin('2', 397, 44, '#0369a1')}
      ${hsPin('3', 708, 44, '#0369a1')}
      ${hsPin('4', 60, 226, '#059669')}
      ${hsPin('5', 740, 226, '#2563eb')}
    </svg>`,
    hotspots: [
      {
        id: '1',
        label: '1',
        title: { en: 'Create / Input Stage', ur: 'بنانے / ان پٹ کا مرحلہ' },
        description: {
          en: 'Raw data such as letters, student marks, or employee records are entered using a keyboard or imported digitally.',
          ur: 'خام ڈیٹا جیسے خط، طلبہ کے نمبر یا ملازمین کا ریکارڈ کی بورڈ کے ذریعے کمپیوٹر میں داخل کیا جاتا ہے۔',
        },
        examTip: { en: 'Always mention input → process → store → share in 10-mark answers.', ur: '10 نمبر کے سوال میں ان پٹ سے شیئر تک تمام مراحل ضرور لکھیں۔' },
      },
      {
        id: '2',
        label: '2',
        title: { en: 'Store & Retrieve', ur: 'محفوظ کرنا اور دوبارہ نکالنا' },
        description: {
          en: 'Electronic files replace bulky paper cabinets. Saved files can be backed up, searched, and reopened in seconds.',
          ur: 'الیکٹرانک فائلیں کاغذی الماریوں کی جگہ لیتی ہیں۔ محفوظ شدہ فائل سیکنڈوں میں تلاش کر کے کھولی جا سکتی ہے۔',
        },
      },
      {
        id: '3',
        label: '3',
        title: { en: 'Share / Output Stage', ur: 'شیئر / آؤٹ پٹ کا مرحلہ' },
        description: {
          en: 'Finished work is exported as PDF, printed in multiple exact copies, or emailed electronically.',
          ur: 'مکمل شدہ کام کو PDF بنا کر، پرنٹ نکال کر یا ای میل کے ذریعے فوراً شیئر کیا جاتا ہے۔',
        },
      },
      {
        id: '4',
        label: '4',
        title: { en: 'Open Source Software (1.1.1)', ur: 'اوپن سورس سافٹ ویئر (1.1.1)' },
        description: {
          en: 'Source code is open under a licence allowing users to study, modify, and share it. Usually free, though freedom—not price—defines it.',
          ur: 'اس کا سورس کوڈ لائسنس کے تحت کھلا ہوتا ہے جسے پڑھنے، بدلنے اور شیئر کرنے کی اجازت ہوتی ہے۔ یہ عموماً مفت ہوتا ہے مگر اصل فرق آزادی ہے۔',
        },
        examTip: { en: 'Give LibreOffice, Linux, Firefox, VLC as examples.', ur: 'مثال میں LibreOffice، Linux، Firefox اور VLC لکھیں۔' },
      },
      {
        id: '5',
        label: '5',
        title: { en: 'Proprietary Software (1.1.2)', ur: 'پروپرائٹری سافٹ ویئر (1.1.2)' },
        description: {
          en: 'Owned by a company or individual with closed source code. Users buy/accept a licence to use it—not to modify or redistribute it.',
          ur: 'یہ کسی کمپنی یا فرد کی ملکیت ہوتا ہے اور سورس کوڈ خفیہ رہتا ہے۔ صارف صرف استعمال کا لائسنس لیتا ہے، تبدیلی یا کاپی کا حق نہیں۔',
        },
        examTip: { en: 'Microsoft Office 2016 itself is proprietary software.', ur: 'یاد رکھیں: MS Office 2016 خود پروپرائٹری سافٹ ویئر ہے۔' },
      },
    ],
  },
  {
    id: 'office-suite',
    theme: 'general',
    title: {
      en: 'Microsoft Office Suite 2016 & File Extensions',
      ur: 'مائیکروسافٹ آفس 2016 سویٹ اور فائل ایکسٹینشنز',
    },
    caption: {
      en: 'Four core applications covered in the PBTE DIT 1st Semester syllabus, their file types, and primary uses.',
      ur: 'PBTE DIT فرسٹ سمسٹر سلیبس میں شامل چار اہم ایپلیکیشنز، ان کی فائل ایکسٹینشنز اور بنیادی استعمال۔',
    },
    svg: `<svg class="diagram-svg" viewBox="0 0 800 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MS Office Suite 2016">
      <rect x="0" y="0" width="800" height="225" rx="10" fill="#f8fafc"/>
      <rect x="260" y="18" width="280" height="44" rx="8" fill="#0f172a"/>
      <text x="400" y="45" text-anchor="middle" font-family="Outfit,sans-serif" font-size="15.5" font-weight="700" fill="#ffffff">Microsoft Office Suite 2016</text>

      <line x1="400" y1="62" x2="105" y2="95" stroke="#64748b" stroke-width="1.8"/>
      <line x1="400" y1="62" x2="302" y2="95" stroke="#64748b" stroke-width="1.8"/>
      <line x1="400" y1="62" x2="498" y2="95" stroke="#64748b" stroke-width="1.8"/>
      <line x1="400" y1="62" x2="695" y2="95" stroke="#64748b" stroke-width="1.8"/>

      <rect x="22" y="96" width="166" height="106" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <rect x="22" y="96" width="166" height="32" rx="7" fill="#2b579a"/>
      <text x="105" y="117" text-anchor="middle" font-family="Outfit,sans-serif" font-size="13.5" font-weight="700" fill="#ffffff">Word 2016</text>
      <text x="105" y="148" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" font-weight="600" fill="#1e3a8a">Word Processor</text>
      <text x="105" y="166" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="12" font-weight="600" fill="#2563eb">.docx</text>
      <text x="105" y="186" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#475569">Letters, reports, notices</text>

      <rect x="219" y="96" width="166" height="106" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <rect x="219" y="96" width="166" height="32" rx="7" fill="#217346"/>
      <text x="302" y="117" text-anchor="middle" font-family="Outfit,sans-serif" font-size="13.5" font-weight="700" fill="#ffffff">Excel 2016</text>
      <text x="302" y="148" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" font-weight="600" fill="#065f46">Spreadsheet</text>
      <text x="302" y="166" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="12" font-weight="600" fill="#059669">.xlsx / .xlsm</text>
      <text x="302" y="186" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#475569">Formulas, charts, budgets</text>

      <rect x="415" y="96" width="166" height="106" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.8"/>
      <rect x="415" y="96" width="166" height="32" rx="7" fill="#d24726"/>
      <text x="498" y="117" text-anchor="middle" font-family="Outfit,sans-serif" font-size="13.5" font-weight="700" fill="#ffffff">PowerPoint 2016</text>
      <text x="498" y="148" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" font-weight="600" fill="#9a3412">Presentation</text>
      <text x="498" y="166" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="12" font-weight="600" fill="#ea580c">.pptx</text>
      <text x="498" y="186" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#475569">Slides, charts, animation</text>

      <rect x="612" y="96" width="166" height="106" rx="8" fill="#fff1f2" stroke="#be123c" stroke-width="1.8"/>
      <rect x="612" y="96" width="166" height="32" rx="7" fill="#a4373a"/>
      <text x="695" y="117" text-anchor="middle" font-family="Outfit,sans-serif" font-size="13.5" font-weight="700" fill="#ffffff">Access 2016</text>
      <text x="695" y="148" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" font-weight="600" fill="#881337">Database (RDBMS)</text>
      <text x="695" y="166" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="12" font-weight="600" fill="#be123c">.accdb</text>
      <text x="695" y="186" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#475569">Tables, forms, queries</text>

      ${hsPin('1', 178, 96, '#2563eb')}
      ${hsPin('2', 375, 96, '#059669')}
      ${hsPin('3', 571, 96, '#ea580c')}
      ${hsPin('4', 768, 96, '#be123c')}
    </svg>`,
    hotspots: [
      {
        id: '1', label: '1',
        title: { en: 'Microsoft Word 2016 (.docx)', ur: 'مائیکروسافٹ ورڈ 2016 (.docx)' },
        description: { en: 'Creates, edits, formats, and prints text documents like letters, CVs, notices, and reports. A Word file is called a Document.', ur: 'خط، درخواستیں، سی وی، نوٹس اور رپورٹس بنانے، فارمیٹ کرنے اور پرنٹ کرنے کے لیے استعمال ہوتا ہے۔ اس کی فائل کو Document کہتے ہیں۔' },
        examTip: { en: 'Default font in Word 2016 is Calibri 11 pt.', ur: 'Word 2016 کا ڈیفالٹ فونٹ Calibri 11 pt ہوتا ہے۔' },
      },
      {
        id: '2', label: '2',
        title: { en: 'Microsoft Excel 2016 (.xlsx / .xlsm)', ur: 'مائیکروسافٹ ایکسل 2016 (.xlsx / .xlsm)' },
        description: { en: 'Spreadsheet application organized in rows and columns for calculations, marksheets, formulas, charts, and macros. Saved as Workbook.', ur: 'قطاروں اور کالموں پر مشتمل اسپریڈشیٹ پروگرام جو حساب، مارک شیٹس، فارمولوں، چارٹس اور میکروز کے لیے ہے۔ اس کی فائل کو Workbook کہتے ہیں۔' },
        examTip: { en: 'Macro-enabled workbooks save as .xlsm.', ur: 'میکرو والی ورک بک .xlsm ایکسٹینشن سے محفوظ ہوتی ہے۔' },
      },
      {
        id: '3', label: '3',
        title: { en: 'Microsoft PowerPoint 2016 (.pptx)', ur: 'مائیکروسافٹ پاورپوائنٹ 2016 (.pptx)' },
        description: { en: 'Used to design visual slide shows for lectures, seminars, and business meetings with transitions and animations.', ur: 'لیکچرز، سیمینارز اور میٹنگز کے لیے بصری سلائیڈز (Presentations) بنانے کے لیے استعمال ہوتا ہے۔' },
      },
      {
        id: '4', label: '4',
        title: { en: 'Microsoft Access 2016 (.accdb)', ur: 'مائیکروسافٹ ایکسیس 2016 (.accdb)' },
        description: { en: 'Relational Database Management System (RDBMS) storing connected tables, forms, queries, and printable reports.', ur: 'ڈیٹابیس پروگرام (RDBMS) جو آپس میں جڑے ہوئے ٹیبلز، فارمز، کیوریز اور رپورٹس کو محفوظ اور منظم کرتا ہے۔' },
      },
    ],
  },
  {
    id: 'word-window',
    theme: 'word',
    title: {
      en: 'MS Office / Word 2016 Primary User Interface',
      ur: 'ایم ایس آفس / ورڈ 2016 کا بنیادی یوزر انٹرفیس',
    },
    caption: {
      en: 'Official 1.3 User Interface diagram — click pins 1–7 to inspect every required PBTE window component.',
      ur: 'ٹاپک 1.3 کا مکمل ڈایاگرام — کسی بھی نمبر (1 تا 7) پر کلک کریں اور ہر حصے کا کام اور شارٹ کٹ دیکھیں۔',
    },
    svg: `<svg class="diagram-svg" viewBox="0 0 800 390" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Word 2016 Primary User Interface">
      <rect x="10" y="10" width="780" height="370" rx="8" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
      <!-- Title Bar -->
      <rect x="10" y="10" width="780" height="34" rx="7" fill="#2b579a"/>
      <rect x="10" y="28" width="780" height="16" fill="#2b579a"/>
      <text x="26" y="32" font-family="DM Sans,sans-serif" font-size="12" fill="#ffffff">Save  ↶  ↷  ▾</text>
      <text x="400" y="32" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="13" font-weight="600" fill="#ffffff">Document1.docx - Word</text>
      <text x="772" y="32" text-anchor="end" font-family="IBM Plex Mono,monospace" font-size="12" fill="#ffffff">–   □   ×</text>

      <!-- Tabs Bar -->
      <rect x="10" y="44" width="780" height="28" fill="#2b579a"/>
      <rect x="10" y="44" width="48" height="28" fill="#1e3f73"/>
      <text x="34" y="62" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" font-weight="600" fill="#ffffff">File</text>
      <rect x="60" y="44" width="56" height="28" fill="#f1f5f9"/>
      <text x="88" y="62" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" font-weight="700" fill="#2b579a">Home</text>
      <text x="144" y="62" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" fill="#e2e8f0">Insert</text>
      <text x="196" y="62" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" fill="#e2e8f0">Design</text>
      <text x="250" y="62" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" fill="#e2e8f0">Layout</text>
      <text x="315" y="62" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" fill="#e2e8f0">References</text>
      <text x="382" y="62" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" fill="#e2e8f0">Mailings</text>
      <text x="442" y="62" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" fill="#e2e8f0">Review</text>
      <text x="492" y="62" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" fill="#e2e8f0">View</text>
      <rect x="530" y="49" width="206" height="18" rx="3" fill="#1e3f73"/>
      <text x="540" y="62" font-family="DM Sans,sans-serif" font-size="10.5" fill="#e2e8f0">Tell me what you want to do...</text>

      <!-- Ribbon -->
      <rect x="10" y="72" width="780" height="72" fill="#f1f5f9" stroke="#cbd5e1"/>
      <text x="68" y="96" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" fill="#1e293b">Paste · Cut</text>
      <text x="68" y="113" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#475569">Copy · Painter</text>
      <text x="68" y="136" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10" fill="#64748b">Clipboard</text>
      <line x1="128" y1="80" x2="128" y2="136" stroke="#cbd5e1"/>

      <text x="220" y="95" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" fill="#1e293b">Calibri  ·  11  ·  A▲ A▼</text>
      <text x="220" y="113" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">B   I   U   ab   x₂   x²</text>
      <text x="220" y="136" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10" fill="#64748b">Font ↘</text>
      <line x1="312" y1="80" x2="312" y2="136" stroke="#cbd5e1"/>

      <text x="398" y="95" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" fill="#1e293b">•  1.  Indent  ↕</text>
      <text x="398" y="113" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#475569">Align L · C · R · J</text>
      <text x="398" y="136" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10" fill="#64748b">Paragraph ↘</text>
      <line x1="484" y1="80" x2="484" y2="136" stroke="#cbd5e1"/>

      <text x="572" y="96" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" fill="#1e293b">Normal  ·  Heading 1</text>
      <text x="572" y="113" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#475569">Title  ·  Subtitle</text>
      <text x="572" y="136" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10" fill="#64748b">Styles ↘</text>
      <line x1="660" y1="80" x2="660" y2="136" stroke="#cbd5e1"/>

      <text x="724" y="96" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" fill="#1e293b">Find · Replace</text>
      <text x="724" y="113" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#475569">Select</text>
      <text x="724" y="136" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10" fill="#64748b">Editing</text>

      <!-- Ruler -->
      <rect x="200" y="148" width="400" height="16" fill="#ffffff" stroke="#94a3b8"/>
      <text x="400" y="160" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="9" fill="#475569">▼  ·  1  ·  2  ·  3  ·  4  ·  5  ·  6  ▼</text>

      <!-- Document Page -->
      <rect x="200" y="170" width="400" height="176" fill="#ffffff" stroke="#94a3b8"/>
      <text x="230" y="205" font-family="DM Sans,sans-serif" font-size="13" font-weight="700" fill="#0f172a">To, The Principal,</text>
      <text x="230" y="226" font-family="DM Sans,sans-serif" font-size="11.5" fill="#334155">Government Technical Training College.</text>
      <text x="230" y="254" font-family="DM Sans,sans-serif" font-size="11.5" fill="#334155">Subject: Request for 2 days leave.|</text>
      <line x1="230" y1="274" x2="560" y2="274" stroke="#cbd5e1" stroke-width="5"/>
      <line x1="230" y1="290" x2="535" y2="290" stroke="#cbd5e1" stroke-width="5"/>
      <line x1="230" y1="306" x2="490" y2="306" stroke="#cbd5e1" stroke-width="5"/>

      <!-- Scrollbar -->
      <rect x="772" y="144" width="18" height="206" fill="#e2e8f0"/>
      <rect x="775" y="165" width="12" height="62" rx="4" fill="#94a3b8"/>

      <!-- Status Bar -->
      <rect x="10" y="350" width="780" height="30" rx="4" fill="#2b579a"/>
      <text x="26" y="369" font-family="DM Sans,sans-serif" font-size="11.5" fill="#ffffff">Page 1 of 1    ·    14 words    ·    English (US)</text>
      <text x="770" y="369" text-anchor="end" font-family="DM Sans,sans-serif" font-size="11.5" fill="#ffffff">Read · Print · Web     −  ───●───  +   100%</text>

      ${hsPin('1', 285, 27)}
      ${hsPin('2', 112, 27)}
      ${hsPin('3', 515, 58)}
      ${hsPin('4', 758, 118)}
      ${hsPin('5', 302, 136, '#0369a1')}
      ${hsPin('6', 580, 240)}
      ${hsPin('7', 355, 365)}
    </svg>`,
    hotspots: [
      { id: '1', label: '1', title: { en: 'Title Bar (1.3.1)', ur: 'ٹائٹل بار (1.3.1)' }, description: { en: 'Top horizontal bar showing the active file name, application name, and Minimize/Maximize/Close window controls.', ur: 'ونڈو کے بالکل اوپر والی پٹی جہاں فائل اور پروگرام کا نام اور Minimize، Maximize، Close کے بٹن ہوتے ہیں۔' }, shortcut: 'Alt + F4 (Close)' },
      { id: '2', label: '2', title: { en: 'Quick Access Toolbar (1.3.2 / 1.3.3)', ur: 'کوئیک ایکسس ٹول بار (1.3.2 / 1.3.3)' }, description: { en: 'Customizable mini toolbar holding frequent one-click commands like Save, Undo, and Redo regardless of active tab.', ur: 'چھوٹا ٹول بار جہاں Save، Undo اور Redo جیسے بار بار استعمال ہونے والے بٹن ایک کلک پر موجود رہتے ہیں۔' }, shortcut: 'Ctrl+S / Ctrl+Z / Ctrl+Y', examTip: { en: 'Official PBTE outline lists QAT at both 1.3.2 and 1.3.3.', ur: 'آفیشل آؤٹ لائن میں QAT نمبر 1.3.2 اور 1.3.3 دونوں پر لکھا ہے۔' } },
      { id: '3', label: '3', title: { en: 'Ribbon Tabs (1.3.5)', ur: 'ربن ٹیبز (1.3.5)' }, description: { en: 'Named tabs (File, Home, Insert, Design, Layout, References, Mailings, Review, View) organizing related command groups.', ur: 'File، Home، Insert، Design، Layout وغیرہ جیسے ٹیبز جو متعلقہ کمانڈ گروپس کو ترتیب دیتے ہیں۔' }, shortcut: 'Alt (KeyTips)' },
      { id: '4', label: '4', title: { en: 'Ribbon & Groups (1.3.4)', ur: 'ربن اور گروپس (1.3.4)' }, description: { en: 'Wide command band below the Title Bar organized into Tabs → Groups → Commands.', ur: 'ٹائٹل بار کے نیچے چوڑی پٹی جس میں Tabs، Groups اور Commands منظم انداز میں ہوتی ہیں۔' }, shortcut: 'Ctrl + F1 (Collapse/Expand)' },
      { id: '5', label: '5', title: { en: 'Dialog Box Launcher', ur: 'ڈائیلاگ باکس لانچر' }, description: { en: 'Tiny diagonal arrow (↘) at the bottom-right corner of groups like Font or Paragraph opening full advanced settings.', ur: 'Font یا Paragraph گروپ کے نیچے دائیں کونے کا چھوٹا تیر جو مزید تفصیلی سیٹنگز کی ونڈو کھولتا ہے۔' }, shortcut: 'Ctrl + D (Font Dialog)' },
      { id: '6', label: '6', title: { en: 'Document Page / Work Area (1.3.6)', ur: 'ڈاکومنٹ پیج / ورک ایریا (1.3.6)' }, description: { en: 'The main white canvas where you type text, insert tables/pictures, and see the blinking insertion point (cursor).', ur: 'مرکزی سفید صفحہ جہاں ٹیکسٹ ٹائپ کیا جاتا ہے، ٹیبل یا تصاویر ڈالی جاتی ہیں اور کرسر دکھائی دیتا ہے۔' } },
      { id: '7', label: '7', title: { en: 'Status Bar (1.3.7)', ur: 'اسٹیٹس بار (1.3.7)' }, description: { en: 'Bottom bar displaying current page, word count, proofing language, document view buttons, and Zoom slider (10%–500% in Word).', ur: 'سب سے نیچے والی پٹی جو پیج نمبر، الفاظ کی تعداد، زبان، ویو بٹن اور زوم سلائیڈر دکھاتی ہے۔' } },
    ],
  },
  {
    id: 'ribbon-hierarchy',
    theme: 'word',
    title: {
      en: 'Ribbon Hierarchy: Tab → Group → Command → Launcher',
      ur: 'ربن کی ساخت: ٹیب ← گروپ ← کمانڈ ← لانچر',
    },
    caption: {
      en: 'Understanding the exact hierarchy makes navigating Word, Excel, PowerPoint, and Access effortless.',
      ur: 'اس ترتیب کو سمجھنے سے Word، Excel، PowerPoint اور Access میں ہر آپشن آسانی سے مل جاتا ہے۔',
    },
    svg: `<svg class="diagram-svg" viewBox="0 0 800 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ribbon Hierarchy">
      <rect x="0" y="0" width="800" height="185" rx="10" fill="#f8fafc"/>
      <defs>
        <marker id="arrDark" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker>
      </defs>
      <rect x="28" y="48" width="150" height="72" rx="8" fill="#1e3a8a"/>
      <text x="103" y="78" text-anchor="middle" font-family="Outfit,sans-serif" font-size="13.5" font-weight="700" fill="#ffffff">1. Tab</text>
      <text x="103" y="99" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" fill="#bfdbfe">Example: Home</text>

      <line x1="178" y1="84" x2="218" y2="84" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arrDark)"/>

      <rect x="224" y="48" width="155" height="72" rx="8" fill="#2563eb"/>
      <text x="301" y="78" text-anchor="middle" font-family="Outfit,sans-serif" font-size="13.5" font-weight="700" fill="#ffffff">2. Group</text>
      <text x="301" y="99" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" fill="#dbeafe">Example: Font</text>

      <line x1="379" y1="84" x2="419" y2="84" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arrDark)"/>

      <rect x="425" y="48" width="155" height="72" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
      <text x="502" y="78" text-anchor="middle" font-family="Outfit,sans-serif" font-size="13.5" font-weight="700" fill="#1e3a8a">3. Command</text>
      <text x="502" y="99" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" fill="#1e40af">Bold (B), Size, Color</text>

      <line x1="580" y1="84" x2="620" y2="84" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arrDark)"/>

      <rect x="626" y="48" width="146" height="72" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <text x="699" y="78" text-anchor="middle" font-family="Outfit,sans-serif" font-size="13" font-weight="700" fill="#92400e">4. Launcher ↘</text>
      <text x="699" y="99" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#78350f">Font Dialog Box</text>

      <rect x="28" y="138" width="744" height="30" rx="6" fill="#e2e8f0"/>
      <text x="400" y="157" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" fill="#334155">File Tab opens Backstage View (New, Open, Save, Save As, Print, Export, Options) · Contextual Tabs appear only when Table/Picture/Chart is selected.</text>

      ${hsPin('1', 103, 44, '#0f172a')}
      ${hsPin('2', 301, 44, '#0f172a')}
      ${hsPin('3', 502, 44, '#0f172a')}
      ${hsPin('4', 699, 44, '#d97706')}
    </svg>`,
    hotspots: [
      { id: '1', label: '1', title: { en: 'Tab & Backstage View', ur: 'ٹیب اور بیک اسٹیج ویو' }, description: { en: 'Standard tabs sit permanently on the Ribbon. Clicking File switches to Backstage View for file management.', ur: 'عام ٹیبز ہمیشہ ربن پر رہتے ہیں۔ File ٹیب پر کلک کرنے سے Backstage View کھلتا ہے جہاں Save، Print اور Options ہوتے ہیں۔' } },
      { id: '2', label: '2', title: { en: 'Command Group', ur: 'کمانڈ گروپ' }, description: { en: 'Groups cluster related buttons separated by vertical hairline dividers—e.g. Clipboard, Font, Paragraph, Styles.', ur: 'متعلقہ بٹن عمودی لکیر سے الگ گروپ میں رکھے جاتے ہیں جیسے Clipboard، Font اور Paragraph۔' } },
      { id: '3', label: '3', title: { en: 'Command Button', ur: 'کمانڈ بٹن' }, description: { en: 'Clickable tool performing an action (Bold, Italic, Center Align, Insert Table).', ur: 'وہ بٹن جس پر کلک کرنے سے کوئی کام ہوتا ہے جیسے Bold، Align یا Insert Table۔' } },
      { id: '4', label: '4', title: { en: 'Dialog Box Launcher', ur: 'ڈائیلاگ باکس لانچر' }, description: { en: 'Opens advanced controls not shown directly on the Ribbon, such as Character Spacing inside the Font dialog.', ur: 'ایسی اضافی سیٹنگز کھولتا ہے جو ربن پر نظر نہیں آتیں، جیسے Font میں Character Spacing۔' } },
    ],
  },
  {
    id: 'word-indents',
    theme: 'word',
    title: {
      en: 'Word 2016 Ruler, Paragraph Indents & Alignment',
      ur: 'ورڈ 2016 رولر، پیراگراف انڈینٹس اور الائنمنٹ',
    },
    caption: {
      en: 'Visual difference between First Line Indent, Hanging Indent, Left Indent, and Right Indent on the Horizontal Ruler.',
      ur: 'افقی رولر پر فرسٹ لائن انڈینٹ، ہینگنگ انڈینٹ، لیفٹ انڈینٹ اور رائٹ انڈینٹ کا واضح فرق۔',
    },
    svg: `<svg class="diagram-svg" viewBox="0 0 800 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Word Paragraph Indents">
      <rect x="0" y="0" width="800" height="300" rx="10" fill="#f8fafc"/>
      <!-- Ruler -->
      <rect x="70" y="20" width="660" height="28" rx="4" fill="#e2e8f0" stroke="#94a3b8"/>
      <rect x="130" y="20" width="540" height="28" fill="#ffffff" stroke="#94a3b8"/>
      <text x="400" y="39" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="11" fill="#334155">0    ·    1    ·    2    ·    3    ·    4    ·    5    ·    6</text>
      <!-- First Line triangle -->
      <polygon points="180,21 189,21 184.5,29" fill="#2563eb"/>
      <!-- Hanging triangle -->
      <polygon points="130,47 139,47 134.5,39" fill="#059669"/>
      <!-- Right indent triangle -->
      <polygon points="661,47 670,47 665.5,39" fill="#d97706"/>

      <!-- Example 1: First Line Indent -->
      <rect x="70" y="68" width="660" height="62" rx="7" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="86" y="88" font-family="Outfit,sans-serif" font-size="12.5" font-weight="700" fill="#2563eb">A. First Line Indent (only 1st line moves inward)</text>
      <line x1="185" y1="100" x2="655" y2="100" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/>
      <line x1="130" y1="114" x2="655" y2="114" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>

      <!-- Example 2: Hanging Indent -->
      <rect x="70" y="144" width="660" height="62" rx="7" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="86" y="164" font-family="Outfit,sans-serif" font-size="12.5" font-weight="700" fill="#059669">B. Hanging Indent (1st line stays left; other lines indent)</text>
      <line x1="130" y1="176" x2="655" y2="176" stroke="#059669" stroke-width="6" stroke-linecap="round"/>
      <line x1="185" y1="190" x2="655" y2="190" stroke="#6ee7b7" stroke-width="5" stroke-linecap="round"/>

      <!-- Example 3: Left + Right Indent -->
      <rect x="70" y="220" width="660" height="62" rx="7" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="86" y="240" font-family="Outfit,sans-serif" font-size="12.5" font-weight="700" fill="#d97706">C. Left &amp; Right Indent (whole paragraph narrows inward)</text>
      <line x1="205" y1="252" x2="595" y2="252" stroke="#d97706" stroke-width="6" stroke-linecap="round"/>
      <line x1="205" y1="266" x2="595" y2="266" stroke="#fbbf24" stroke-width="5" stroke-linecap="round"/>

      ${hsPin('1', 184, 18, '#2563eb')}
      ${hsPin('2', 134, 54, '#059669')}
      ${hsPin('3', 666, 54, '#d97706')}
      ${hsPin('4', 705, 250, '#475569')}
    </svg>`,
    hotspots: [
      { id: '1', label: '1', title: { en: 'First Line Indent Marker', ur: 'فرسٹ لائن انڈینٹ' }, description: { en: 'Top triangle on the ruler moves only the first line of a paragraph inward (commonly 0.5 inch in letters and essays).', ur: 'رولر کا اوپر والا تکون صرف پیراگراف کی پہلی لائن کو اندر کی طرف دھکیلتا ہے (عام طور پر 0.5 انچ)۔' }, shortcut: 'Tab key' },
      { id: '2', label: '2', title: { en: 'Hanging Indent Marker', ur: 'ہینگنگ انڈینٹ' }, description: { en: 'Middle triangle keeps line 1 at the left margin while pushing line 2 onwards inward—ideal for bullet lists and references.', ur: 'درمیانی تکون پہلی لائن کو باہر رکھ کر دوسری اور باقی لائنوں کو اندر دھکیلتا ہے—بلٹس اور حوالہ جات کے لیے بہترین۔' }, shortcut: 'Ctrl + T' },
      { id: '3', label: '3', title: { en: 'Right Indent Marker', ur: 'رائٹ انڈینٹ' }, description: { en: 'Limits how far text reaches toward the right margin (useful for block quotes).', ur: 'پیراگراف کی تمام لائنوں کو دائیں حاشیے سے اندر محدود رکھتا ہے۔' } },
      { id: '4', label: '4', title: { en: 'Alignment Shortcuts', ur: 'الائنمنٹ شارٹ کٹس' }, description: { en: 'Left (Ctrl+L), Center (Ctrl+E), Right (Ctrl+R), and Justify (Ctrl+J) control horizontal line edges.', ur: 'بائیں (Ctrl+L)، درمیان (Ctrl+E)، دائیں (Ctrl+R) اور جسٹیفائی (Ctrl+J) لائنوں کی سمت طے کرتے ہیں۔' } },
    ],
  },
  {
    id: 'word-page-layout',
    theme: 'word',
    title: {
      en: 'Page Margins, Orientation, Columns & Breaks',
      ur: 'پیج مارجن، اوریئنٹیشن، کالمز اور بریکس',
    },
    caption: {
      en: 'Key Layout tab controls used in official letters, certificates, and newspaper-style multi-column layouts.',
      ur: 'Layout ٹیب کی اہم سیٹنگز جو خطوط، سرٹیفیکیٹس اور اخبار کی طرز کے کالمز کے لیے استعمال ہوتی ہیں۔',
    },
    svg: `<svg class="diagram-svg" viewBox="0 0 800 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Word Page Layout Concepts">
      <rect x="0" y="0" width="800" height="250" rx="10" fill="#f8fafc"/>
      <!-- Portrait + Margins -->
      <rect x="42" y="28" width="136" height="178" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>
      <rect x="64" y="52" width="92" height="130" fill="#eff6ff" stroke="#2563eb" stroke-dasharray="4 3"/>
      <text x="110" y="44" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="9.5" fill="#2563eb">Top Margin</text>
      <text x="110" y="196" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="9.5" fill="#2563eb">Bottom Margin</text>
      <text x="110" y="118" text-anchor="middle" font-family="Outfit,sans-serif" font-size="11.5" font-weight="700" fill="#1e3a8a">Portrait</text>
      <text x="110" y="134" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="9.5" fill="#475569">Taller (A4: 8.27×11.69")</text>

      <!-- Landscape -->
      <rect x="218" y="62" width="176" height="122" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>
      <rect x="234" y="78" width="144" height="90" fill="#ecfdf5" stroke="#059669" stroke-dasharray="4 3"/>
      <text x="306" y="121" text-anchor="middle" font-family="Outfit,sans-serif" font-size="11.5" font-weight="700" fill="#065f46">Landscape</text>
      <text x="306" y="137" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="9.5" fill="#475569">Wider (Charts / Tables)</text>

      <!-- Two Columns -->
      <rect x="434" y="28" width="142" height="178" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>
      <line x1="450" y1="54" x2="498" y2="54" stroke="#64748b" stroke-width="4"/>
      <line x1="450" y1="68" x2="498" y2="68" stroke="#64748b" stroke-width="4"/>
      <line x1="450" y1="82" x2="498" y2="82" stroke="#64748b" stroke-width="4"/>
      <line x1="450" y1="96" x2="498" y2="96" stroke="#64748b" stroke-width="4"/>
      <line x1="512" y1="54" x2="560" y2="54" stroke="#2563eb" stroke-width="4"/>
      <line x1="512" y1="68" x2="560" y2="68" stroke="#2563eb" stroke-width="4"/>
      <line x1="512" y1="82" x2="560" y2="82" stroke="#2563eb" stroke-width="4"/>
      <line x1="512" y1="96" x2="560" y2="96" stroke="#2563eb" stroke-width="4"/>
      <line x1="505" y1="48" x2="505" y2="188" stroke="#cbd5e1" stroke-dasharray="3 2"/>
      <text x="505" y="198" text-anchor="middle" font-family="Outfit,sans-serif" font-size="11" font-weight="700" fill="#0f172a">Columns</text>

      <!-- Page vs Section Break -->
      <rect x="614" y="28" width="144" height="82" rx="4" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
      <text x="686" y="54" text-anchor="middle" font-family="Outfit,sans-serif" font-size="11" font-weight="700" fill="#9a3412">Page Break</text>
      <text x="686" y="72" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="10" fill="#ea580c">Ctrl + Enter</text>
      <text x="686" y="90" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="9.5" fill="#475569">Starts new page only</text>

      <rect x="614" y="124" width="144" height="82" rx="4" fill="#fff1f2" stroke="#be123c" stroke-width="1.5"/>
      <text x="686" y="150" text-anchor="middle" font-family="Outfit,sans-serif" font-size="11" font-weight="700" fill="#881337">Section Break</text>
      <text x="686" y="168" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="9.5" fill="#be123c">Next Page / Continuous</text>
      <text x="686" y="186" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="9.5" fill="#475569">Mix Portrait &amp; Landscape</text>

      ${hsPin('1', 64, 52, '#2563eb')}
      ${hsPin('2', 306, 62, '#059669')}
      ${hsPin('3', 505, 28, '#0f172a')}
      ${hsPin('4', 614, 124, '#be123c')}
    </svg>`,
    hotspots: [
      { id: '1', label: '1', title: { en: 'Margins (Normal = 1 inch)', ur: 'مارجنز (عام طور پر 1 انچ)' }, description: { en: 'Blank space between text edges and the paper edge (Top, Bottom, Left, Right).', ur: 'کاغذ کے کناروں اور تحریر کے درمیان خالی جگہ (اوپر، نیچے، بائیں اور دائیں)۔' } },
      { id: '2', label: '2', title: { en: 'Page Orientation', ur: 'پیج اوریئنٹیشن' }, description: { en: 'Portrait is vertical (standard letters); Landscape is horizontal (wide tables, certificates, banners).', ur: 'Portrait کھڑا صفحہ (خطوط کے لیے) اور Landscape آڑا صفحہ (چوڑے ٹیبلز اور سرٹیفیکیٹس کے لیے)۔' } },
      { id: '3', label: '3', title: { en: 'Newspaper Columns', ur: 'کالمز (Columns)' }, description: { en: 'Splits body text into two or more vertical columns flowing top-to-bottom across each column.', ur: 'متن کو اخبار کی طرح دو یا زیادہ عمودی کالموں میں تقسیم کرتا ہے۔' } },
      { id: '4', label: '4', title: { en: 'Page Break vs Section Break', ur: 'پیج بریک بمقابلہ سیکشن بریک' }, description: { en: 'Page Break (Ctrl+Enter) jumps to the next page with same layout. Section Break lets different pages have different margins, orientation, or headers.', ur: 'Page Break صرف اگلے صفحے پر لے جاتا ہے، جبکہ Section Break ایک ہی فائل میں مختلف پیج اوریئنٹیشن، مارجن یا ہیڈر لگانے کی سہولت دیتا ہے۔' }, shortcut: 'Ctrl + Enter' },
    ],
  },
  {
    id: 'word-table-ops',
    theme: 'word',
    title: {
      en: 'Tables: AutoFit, Merge Cells & Split Cells',
      ur: 'ٹیبلز: آٹو فٹ، سیلز کو ملانا (Merge) اور تقسیم کرنا (Split)',
    },
    caption: {
      en: 'Visual comparison of merging multiple header cells into one vs splitting one cell into smaller cells.',
      ur: 'متعدد ہیڈر سیلز کو ملا کر ایک بنانا اور ایک سیل کو متعدد حصوں میں تقسیم کرنے کی وضاحت۔',
    },
    svg: `<svg class="diagram-svg" viewBox="0 0 800 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Word Table Operations">
      <rect x="0" y="0" width="800" height="225" rx="10" fill="#f8fafc"/>
      <!-- Before Table -->
      <text x="150" y="28" text-anchor="middle" font-family="Outfit,sans-serif" font-size="13" font-weight="700" fill="#0f172a">Before (3×3 Grid)</text>
      <rect x="35" y="42" width="230" height="126" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>
      <rect x="35" y="42" width="230" height="42" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
      <line x1="112" y1="42" x2="112" y2="168" stroke="#334155"/>
      <line x1="188" y1="42" x2="188" y2="168" stroke="#334155"/>
      <line x1="35" y1="84" x2="265" y2="84" stroke="#334155"/>
      <line x1="35" y1="126" x2="265" y2="126" stroke="#334155"/>
      <text x="73" y="67" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#1e3a8a">Cell 1</text>
      <text x="150" y="67" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#1e3a8a">Cell 2</text>
      <text x="226" y="67" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#1e3a8a">Cell 3</text>
      <text x="150" y="151" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#475569">Row 3</text>

      <!-- Arrow 1 -->
      <line x1="278" y1="105" x2="318" y2="105" stroke="#2563eb" stroke-width="2.4"/>
      <polygon points="318,99 330,105 318,111" fill="#2563eb"/>
      <text x="304" y="92" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10" font-weight="700" fill="#2563eb">Merge</text>

      <!-- Merged Table -->
      <text x="455" y="28" text-anchor="middle" font-family="Outfit,sans-serif" font-size="13" font-weight="700" fill="#0f172a">Merged Row 1 Header</text>
      <rect x="340" y="42" width="230" height="126" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>
      <rect x="340" y="42" width="230" height="42" fill="#2563eb"/>
      <text x="455" y="67" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="12" font-weight="700" fill="#ffffff">STUDENT MARKS REPORT</text>
      <line x1="417" y1="84" x2="417" y2="168" stroke="#334155"/>
      <line x1="493" y1="84" x2="493" y2="168" stroke="#334155"/>
      <line x1="340" y1="126" x2="570" y2="126" stroke="#334155"/>
      <text x="378" y="109" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#334155">Name</text>
      <text x="455" y="109" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#334155">Subject</text>
      <text x="531" y="109" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#334155">Marks</text>

      <!-- Split Box -->
      <text x="688" y="28" text-anchor="middle" font-family="Outfit,sans-serif" font-size="13" font-weight="700" fill="#0f172a">Split 1 Cell → 2×2</text>
      <rect x="610" y="42" width="156" height="126" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <line x1="688" y1="42" x2="688" y2="168" stroke="#059669" stroke-width="1.4" stroke-dasharray="4 2"/>
      <line x1="610" y1="105" x2="766" y2="105" stroke="#059669" stroke-width="1.4" stroke-dasharray="4 2"/>
      <text x="649" y="78" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" font-weight="600" fill="#065f46">1A</text>
      <text x="727" y="78" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" font-weight="600" fill="#065f46">1B</text>
      <text x="649" y="142" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" font-weight="600" fill="#065f46">2A</text>
      <text x="727" y="142" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" font-weight="600" fill="#065f46">2B</text>

      <rect x="35" y="184" width="731" height="28" rx="6" fill="#e2e8f0"/>
      <text x="400" y="202" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#334155">Move right: Tab  ·  Move left: Shift+Tab  ·  Tab in last cell adds a brand new row automatically!</text>

      ${hsPin('1', 455, 42, '#0f172a')}
      ${hsPin('2', 688, 105, '#059669')}
      ${hsPin('3', 150, 168, '#d97706')}
    </svg>`,
    hotspots: [
      { id: '1', label: '1', title: { en: 'Merge Cells', ur: 'سیلز کو مرج کرنا (Merge Cells)' }, description: { en: 'Combines two or more adjacent selected cells into a single large cell—perfect for table titles.', ur: 'دو یا زیادہ متصل سیلز کو ملا کر ایک بڑا سیل بنانا—ٹیبل کی مین ہیڈنگ کے لیے نہایت مفید۔' } },
      { id: '2', label: '2', title: { en: 'Split Cells', ur: 'سیلز کو تقسیم کرنا (Split Cells)' }, description: { en: 'Divides one selected cell into multiple rows and/or columns (e.g., splitting Marks into Theory & Practical).', ur: 'ایک سیل کو مزید کالمز یا قطاروں میں بانٹنا (جیسے نمبرز کو تھیوری اور پریکٹیکل میں تقسیم کرنا)۔' } },
      { id: '3', label: '3', title: { en: 'AutoFit Options', ur: 'آٹو فٹ آپشنز (AutoFit)' }, description: { en: 'AutoFit Contents hugs text width; AutoFit Window fills page width; Fixed Column Width locks column size.', ur: 'AutoFit Contents متن کے مطابق، AutoFit Window صفحے کی چوڑائی کے مطابق اور Fixed Column Width مستقل سائز رکھتا ہے۔' } },
    ],
  },
  {
    id: 'urdu-rtl-flow',
    theme: 'word',
    title: {
      en: 'Urdu Setup, Phonetic Keyboard & LTR vs RTL Direction',
      ur: 'اردو سیٹ اپ، فونیٹک کی بورڈ اور LTR بمقابلہ RTL سمت',
    },
    caption: {
      en: 'Exact setup steps for Windows 10/11 built-in Urdu and older Windows (Pak-Urdu Installer) plus text direction switching.',
      ur: 'ونڈوز 10/11 میں بلٹ اِن اردو اور پرانی ونڈوز کے لیے پاک اردو انسٹالر کا طریقہ اور دائیں سے بائیں (RTL) لکھائی۔',
    },
    svg: `<svg class="diagram-svg" viewBox="0 0 800 228" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Urdu Language Setting and RTL Typing">
      <rect x="0" y="0" width="800" height="228" rx="10" fill="#f8fafc"/>
      <rect x="24" y="22" width="172" height="72" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
      <text x="110" y="48" text-anchor="middle" font-family="Outfit,sans-serif" font-size="12" font-weight="700" fill="#1e3a8a">Step 1: Add Urdu</text>
      <text x="110" y="67" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#334155">Win 10/11 Settings →</text>
      <text x="110" y="82" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#334155">Time &amp; Language → Urdu</text>

      <line x1="196" y1="58" x2="220" y2="58" stroke="#2563eb" stroke-width="2"/>
      <rect x="220" y="22" width="172" height="72" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
      <text x="306" y="48" text-anchor="middle" font-family="Outfit,sans-serif" font-size="12" font-weight="700" fill="#065f46">Step 2: Switch Input</text>
      <text x="306" y="67" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="11.5" font-weight="600" fill="#059669">Win + Space</text>
      <text x="306" y="82" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#334155">or Alt + Shift (ENG ⇄ UR)</text>

      <line x1="392" y1="58" x2="416" y2="58" stroke="#059669" stroke-width="2"/>
      <rect x="416" y="22" width="172" height="72" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
      <text x="502" y="48" text-anchor="middle" font-family="Outfit,sans-serif" font-size="12" font-weight="700" fill="#92400e">Step 3: Click RTL</text>
      <text x="502" y="67" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#334155">Home → Paragraph group</text>
      <text x="502" y="82" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#334155">Right-to-Left (¶←)</text>

      <line x1="588" y1="58" x2="612" y2="58" stroke="#d97706" stroke-width="2"/>
      <rect x="612" y="22" width="164" height="72" rx="8" fill="#fff1f2" stroke="#be123c" stroke-width="1.6"/>
      <text x="694" y="48" text-anchor="middle" font-family="Outfit,sans-serif" font-size="12" font-weight="700" fill="#881337">Step 4: Urdu Font</text>
      <text x="694" y="67" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#334155">Jameel Noori Nastaleeq</text>
      <text x="694" y="82" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#334155">or Urdu Typesetting</text>

      <!-- LTR vs RTL box -->
      <rect x="24" y="118" width="368" height="88" rx="8" fill="#ffffff" stroke="#94a3b8"/>
      <text x="42" y="142" font-family="Outfit,sans-serif" font-size="12.5" font-weight="700" fill="#2563eb">LTR — Left-to-Right (English)</text>
      <text x="42" y="166" font-family="DM Sans,sans-serif" font-size="13" fill="#0f172a">Pakistan is our beloved country.  →</text>
      <text x="42" y="190" font-family="DM Sans,sans-serif" font-size="10.5" fill="#64748b">Cursor moves left → right; punctuation at right end.</text>

      <rect x="408" y="118" width="368" height="88" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
      <text x="758" y="142" text-anchor="end" font-family="Outfit,sans-serif" font-size="12.5" font-weight="700" fill="#065f46">RTL — Right-to-Left (Urdu)</text>
      <text x="758" y="168" text-anchor="end" font-family="Noto Naskh Arabic,Tahoma,sans-serif" font-size="14" fill="#0f172a">←  پاکستان ہمارا پیارا وطن ہے۔</text>
      <text x="758" y="190" text-anchor="end" font-family="DM Sans,sans-serif" font-size="10.5" fill="#475569">Cursor moves right → left; full stop (۔) stays on left.</text>

      ${hsPin('1', 110, 20, '#2563eb')}
      ${hsPin('2', 306, 20, '#059669')}
      ${hsPin('3', 502, 20, '#d97706')}
      ${hsPin('4', 592, 118, '#059669')}
    </svg>`,
    hotspots: [
      { id: '1', label: '1', title: { en: 'Windows 10/11 Built-in vs Pak-Urdu Installer', ur: 'ونڈوز 10/11 اور پاک اردو انسٹالر' }, description: { en: 'Windows 10/11 includes Urdu natively via Time & Language settings. Older Windows (XP/7/8) use Pak-Urdu Installer for Phonetic typing and Nastaleeq fonts.', ur: 'ونڈوز 10/11 میں اردو سیٹنگز سے براہِ راست شامل کی جا سکتی ہے۔ پرانی ونڈوز میں پاک اردو انسٹالر استعمال ہوتا ہے جو فونیٹک کی بورڈ اور فونٹ انسٹال کر دیتا ہے۔' } },
      { id: '2', label: '2', title: { en: 'Switching Languages Quickly', ur: 'زبان تیزی سے تبدیل کرنا' }, description: { en: 'Press Win+Space or Alt+Shift to toggle between English (ENG) and Urdu (UR) keyboards on the taskbar.', ur: 'انگریزی اور اردو کی بورڈ کے درمیان تیزی سے سوئچ کرنے کے لیے Win+Space یا Alt+Shift دبائیں۔' }, shortcut: 'Win + Space / Alt + Shift' },
      { id: '3', label: '3', title: { en: 'RTL Text Direction Button', ur: 'RTL سمت بٹن' }, description: { en: 'Right-to-Left text direction is DIFFERENT from Right Align. RTL keeps mixed English words, numbers, and full stops (۔) in proper Urdu order.', ur: 'RTL ڈائریکشن صرف Right Align نہیں ہوتی؛ یہ انگریزی الفاظ، اعداد اور ختمہ (۔) کو درست اردو ترتیب میں رکھتی ہے۔' } },
      { id: '4', label: '4', title: { en: 'Phonetic Keyboard Mapping', ur: 'فونیٹک کی بورڈ میپنگ' }, description: { en: 'Maps Urdu letters by sound to English keys: A=ا, B=ب, P=پ, T=ت, S=س, M=م, N=ن, K=ک.', ur: 'فونیٹک کی بورڈ میں حروف آواز کے مطابق ہوتے ہیں: A=ا، B=ب، P=پ، T=ت، M=م، N=ن، K=ک۔' } },
    ],
  },
];
