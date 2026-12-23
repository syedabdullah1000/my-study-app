import type { DiagramSpec } from '../types/syllabus';

function hsPin(id: string, x: number, y: number, fill = '#dc2626'): string {
  return `<g class="hotspot-group" data-hs="${id}" role="button" tabindex="0" aria-label="Part ${id}">
    <circle class="hs-ring" cx="${x}" cy="${y}" r="13" fill="${fill}" stroke="#ffffff" stroke-width="2.2"/>
    <text x="${x}" y="${y + 4.5}" text-anchor="middle" font-family="Outfit,sans-serif" font-size="12" font-weight="700" fill="#ffffff">${id}</text>
  </g>`;
}

export const APPS_DIAGRAMS: DiagramSpec[] = [
  {
    id: 'excel-window',
    theme: 'excel',
    title: {
      en: 'Microsoft Excel 2016 Window & Worksheet Anatomy',
      ur: 'مائیکروسافٹ ایکسل 2016 ونڈو اور ورک شیٹ کے حصے',
    },
    caption: {
      en: 'Click pins 1–7 to inspect Name Box, Formula Bar, Column/Row headers, Active Cell, Fill Handle, Sheet Tabs, and Status Bar.',
      ur: 'نمبر 1 تا 7 پر کلک کریں اور نیم باکس، فارمولا بار، کالم/رو ہیڈرز، ایکٹو سیل، فل ہینڈل، شیٹ ٹیبز اور اسٹیٹس بار سمجھیں۔',
    },
    svg: `<svg class="diagram-svg" viewBox="0 0 800 370" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Excel 2016 Interface">
      <rect x="10" y="10" width="780" height="350" rx="8" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
      <!-- Title Bar -->
      <rect x="10" y="10" width="780" height="32" rx="7" fill="#217346"/>
      <rect x="10" y="28" width="780" height="14" fill="#217346"/>
      <text x="26" y="31" font-family="DM Sans,sans-serif" font-size="11.5" fill="#ffffff">Save  ↶  ↷</text>
      <text x="400" y="31" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="12.5" font-weight="600" fill="#ffffff">Marksheet.xlsx - Excel</text>
      <text x="772" y="31" text-anchor="end" font-family="IBM Plex Mono,monospace" font-size="12" fill="#ffffff">–   □   ×</text>

      <!-- Tabs & Compact Ribbon -->
      <rect x="10" y="42" width="780" height="24" fill="#217346"/>
      <text x="34" y="58" font-family="DM Sans,sans-serif" font-size="11" font-weight="600" fill="#bbf7d0">File</text>
      <rect x="64" y="42" width="54" height="24" fill="#f1f5f9"/>
      <text x="91" y="58" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" font-weight="700" fill="#217346">Home</text>
      <text x="145" y="58" font-family="DM Sans,sans-serif" font-size="11" fill="#ecfdf5">Insert   Page Layout   Formulas   Data   Review   View   Developer</text>
      <rect x="10" y="66" width="780" height="36" fill="#f1f5f9" stroke="#cbd5e1"/>
      <text x="400" y="88" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#475569">Clipboard   |   Font   |   Alignment (Wrap / Merge)   |   Number ($ % ,)   |   Styles   |   Cells   |   Editing (Σ AutoSum)</text>

      <!-- Name Box + Formula Bar -->
      <rect x="10" y="102" width="780" height="30" fill="#ffffff" stroke="#94a3b8"/>
      <rect x="16" y="106" width="84" height="22" rx="3" fill="#ecfdf5" stroke="#059669"/>
      <text x="58" y="121" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="11.5" font-weight="700" fill="#065f46">D2</text>
      <text x="116" y="121" font-family="DM Sans,sans-serif" font-size="12" font-weight="700" fill="#64748b">×  ✓  fx</text>
      <rect x="166" y="106" width="612" height="22" rx="3" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="178" y="121" font-family="IBM Plex Mono,monospace" font-size="11.5" font-weight="600" fill="#0f172a">=SUM(B2:C2)</text>

      <!-- Grid Headers -->
      <rect x="10" y="132" width="46" height="24" fill="#e2e8f0" stroke="#94a3b8"/>
      <text x="33" y="148" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10" fill="#475569">◢</text>
      <rect x="56" y="132" width="146" height="24" fill="#e2e8f0" stroke="#94a3b8"/><text x="129" y="148" text-anchor="middle" font-family="Outfit,sans-serif" font-size="12" font-weight="700" fill="#334155">A</text>
      <rect x="202" y="132" width="146" height="24" fill="#e2e8f0" stroke="#94a3b8"/><text x="275" y="148" text-anchor="middle" font-family="Outfit,sans-serif" font-size="12" font-weight="700" fill="#334155">B</text>
      <rect x="348" y="132" width="146" height="24" fill="#e2e8f0" stroke="#94a3b8"/><text x="421" y="148" text-anchor="middle" font-family="Outfit,sans-serif" font-size="12" font-weight="700" fill="#334155">C</text>
      <rect x="494" y="132" width="146" height="24" fill="#bbf7d0" stroke="#059669"/><text x="567" y="148" text-anchor="middle" font-family="Outfit,sans-serif" font-size="12" font-weight="700" fill="#065f46">D</text>
      <rect x="640" y="132" width="150" height="24" fill="#e2e8f0" stroke="#94a3b8"/><text x="715" y="148" text-anchor="middle" font-family="Outfit,sans-serif" font-size="12" font-weight="700" fill="#334155">E … XFD</text>

      <!-- Rows -->
      <rect x="10" y="156" width="46" height="32" fill="#e2e8f0" stroke="#94a3b8"/><text x="33" y="177" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="11.5" font-weight="600" fill="#334155">1</text>
      <rect x="56" y="156" width="146" height="32" fill="#f8fafc" stroke="#cbd5e1"/><text x="129" y="177" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="12" font-weight="700" fill="#0f172a">Student Name</text>
      <rect x="202" y="156" width="146" height="32" fill="#f8fafc" stroke="#cbd5e1"/><text x="275" y="177" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="12" font-weight="700" fill="#0f172a">Theory</text>
      <rect x="348" y="156" width="146" height="32" fill="#f8fafc" stroke="#cbd5e1"/><text x="421" y="177" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="12" font-weight="700" fill="#0f172a">Practical</text>
      <rect x="494" y="156" width="146" height="32" fill="#f8fafc" stroke="#cbd5e1"/><text x="567" y="177" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="12" font-weight="700" fill="#0f172a">Total</text>
      <rect x="640" y="156" width="150" height="32" fill="#f8fafc" stroke="#cbd5e1"/><text x="715" y="177" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="12" font-weight="700" fill="#0f172a">Status</text>

      <rect x="10" y="188" width="46" height="32" fill="#bbf7d0" stroke="#059669"/><text x="33" y="209" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="11.5" font-weight="700" fill="#065f46">2</text>
      <rect x="56" y="188" width="146" height="32" fill="#ffffff" stroke="#cbd5e1"/><text x="68" y="209" font-family="DM Sans,sans-serif" font-size="12" fill="#1e293b">Ali Raza</text>
      <rect x="202" y="188" width="146" height="32" fill="#ffffff" stroke="#cbd5e1"/><text x="334" y="209" text-anchor="end" font-family="IBM Plex Mono,monospace" font-size="12" fill="#1e293b">64</text>
      <rect x="348" y="188" width="146" height="32" fill="#ffffff" stroke="#cbd5e1"/><text x="480" y="209" text-anchor="end" font-family="IBM Plex Mono,monospace" font-size="12" fill="#1e293b">22</text>
      <!-- Active Cell D2 + Fill Handle -->
      <rect x="494" y="188" width="146" height="32" fill="#ecfdf5" stroke="#059669" stroke-width="2.6"/>
      <text x="626" y="209" text-anchor="end" font-family="IBM Plex Mono,monospace" font-size="12.5" font-weight="700" fill="#065f46">86</text>
      <rect x="636" y="216" width="8" height="8" fill="#059669" stroke="#ffffff" stroke-width="1"/>
      <rect x="640" y="188" width="150" height="32" fill="#ffffff" stroke="#cbd5e1"/><text x="652" y="209" font-family="DM Sans,sans-serif" font-size="12" fill="#059669">Pass</text>

      <rect x="10" y="220" width="46" height="32" fill="#e2e8f0" stroke="#94a3b8"/><text x="33" y="241" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="11.5" fill="#334155">3</text>
      <rect x="56" y="220" width="146" height="32" fill="#ffffff" stroke="#cbd5e1"/><text x="68" y="241" font-family="DM Sans,sans-serif" font-size="12" fill="#1e293b">Ayesha Khan</text>
      <rect x="202" y="220" width="146" height="32" fill="#ffffff" stroke="#cbd5e1"/><text x="334" y="241" text-anchor="end" font-family="IBM Plex Mono,monospace" font-size="12" fill="#1e293b">70</text>
      <rect x="348" y="220" width="146" height="32" fill="#ffffff" stroke="#cbd5e1"/><text x="480" y="241" text-anchor="end" font-family="IBM Plex Mono,monospace" font-size="12" fill="#1e293b">24</text>
      <rect x="494" y="220" width="146" height="32" fill="#ffffff" stroke="#cbd5e1"/>
      <rect x="640" y="220" width="150" height="32" fill="#ffffff" stroke="#cbd5e1"/>

      <rect x="10" y="252" width="46" height="44" fill="#e2e8f0" stroke="#94a3b8"/><text x="33" y="276" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="9" fill="#475569">⋮<tspan x="33" dy="11">1048576</tspan></text>
      <rect x="56" y="252" width="734" height="44" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="423" y="279" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#64748b">1,048,576 Rows × 16,384 Columns (Last Column = XFD)</text>

      <!-- Sheet Tabs -->
      <rect x="10" y="296" width="780" height="30" fill="#e2e8f0" stroke="#cbd5e1"/>
      <rect x="42" y="298" width="90" height="28" fill="#ffffff" stroke="#059669"/>
      <text x="87" y="316" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" font-weight="700" fill="#065f46">Sheet1</text>
      <text x="166" y="316" font-family="DM Sans,sans-serif" font-size="11.5" fill="#475569">Sheet2    ⊕</text>

      <!-- Status Bar -->
      <rect x="10" y="326" width="780" height="34" rx="4" fill="#217346"/>
      <text x="26" y="347" font-family="DM Sans,sans-serif" font-size="11.5" fill="#ffffff">Ready    ·    Average: 86    Count: 1    Sum: 86</text>
      <text x="770" y="347" text-anchor="end" font-family="DM Sans,sans-serif" font-size="11.5" fill="#ffffff">Normal · Page Layout · Page Break     100%</text>

      ${hsPin('1', 20, 117, '#059669')}
      ${hsPin('2', 390, 102, '#0369a1')}
      ${hsPin('3', 715, 132, '#475569')}
      ${hsPin('4', 567, 188, '#dc2626')}
      ${hsPin('5', 656, 224, '#d97706')}
      ${hsPin('6', 110, 310, '#065f46')}
      ${hsPin('7', 385, 343, '#0f172a')}
    </svg>`,
    hotspots: [
      { id: '1', label: '1', title: { en: 'Name Box', ur: 'نیم باکس (Name Box)' }, description: { en: 'Shows the address of the active cell (e.g., D2). You can type any cell address here and press Enter to jump instantly.', ur: 'موجودہ فعال سیل کا پتہ (جیسے D2) دکھاتا ہے۔ یہاں کوئی بھی سیل ایڈریس لکھ کر Enter دبانے سے فوراً اس پر جا سکتے ہیں۔' } },
      { id: '2', label: '2', title: { en: 'Formula Bar', ur: 'فارمولا بار (Formula Bar)' }, description: { en: 'Displays the real formula or content stored inside the active cell (=SUM(B2:C2)), even when the cell itself displays 86.', ur: 'ایکٹو سیل کا اصل فارمولا دکھاتا ہے (=SUM(B2:C2))، جبکہ سیل میں صرف نتیجہ (86) نظر آتا ہے۔' }, shortcut: 'Ctrl + ~ (Show all formulas)' },
      { id: '3', label: '3', title: { en: 'Column & Row Headers', ur: 'کالم اور قطار ہیڈرز' }, description: { en: 'Columns run A–XFD (16,384 total). Rows run 1–1,048,576. Every Excel cell address = Column letter + Row number.', ur: 'کالم A سے XFD تک (16,384) اور قطاریں 1 سے 1,048,576 تک ہوتی ہیں۔ ہر سیل کا پتہ کالم اور رو سے بنتا ہے۔' }, examTip: { en: 'Very frequent PBTE MCQ numbers!', ur: 'یہ اعداد PBTE کے MCQs میں بار بار آتے ہیں!' } },
      { id: '4', label: '4', title: { en: 'Active Cell', ur: 'ایکٹو سیل (Active Cell)' }, description: { en: 'Selected cell outlined with a thick green border. Typing immediately goes into this cell.', ur: 'سبز موٹے بارڈر والا سیل جہاں آپ کا ٹائپ کیا ہوا ڈیٹا یا فارمولا فوراً درج ہوتا ہے۔' } },
      { id: '5', label: '5', title: { en: 'Fill Handle', ur: 'فل ہینڈل (Fill Handle)' }, description: { en: 'Tiny green square at the bottom-right corner of the active cell. Drag it to copy formulas or create series (Jan, Feb, Mon, Tue, 1, 2, 3).', ur: 'ایکٹو سیل کے نیچے دائیں کونے کا چھوٹا مربع۔ اسے کھینچ کر فارمولے کاپی یا سیریز (Jan, Feb / 1, 2, 3) بنائی جاتی ہے۔' } },
      { id: '6', label: '6', title: { en: 'Sheet Tabs', ur: 'شیٹ ٹیبز (Sheet Tabs)' }, description: { en: 'Switches between worksheets in a workbook. Double-click to rename, click + to add a new worksheet.', ur: 'ورک بک کی مختلف ورک شیٹس کے درمیان جانے کے لیے۔ ڈبل کلک سے نام بدلیں اور + سے نئی شیٹ بنائیں۔' } },
      { id: '7', label: '7', title: { en: 'Status Bar', ur: 'اسٹیٹس بار (Status Bar)' }, description: { en: 'Shows quick Average, Count, and Sum of selected numeric cells, plus Normal/Page Layout/Page Break views and Zoom.', ur: 'منتخب نمبرز کی فوری اوسط (Average)، تعداد (Count) اور مجموعہ (Sum) اور ویوز دکھاتا ہے۔' } },
    ],
  },
  {
    id: 'excel-refs',
    theme: 'excel',
    title: {
      en: 'Cell References: Relative (A1), Absolute ($A$1) & Mixed ($A1 / A$1)',
      ur: 'سیل ریفرنسز: ریلیٹیو (A1)، ایبسولوٹ ($A$1) اور مکسڈ ($A1 / A$1)',
    },
    caption: {
      en: 'See exactly what changes when a formula is copied down one row or right one column. Press F4 in Excel to cycle $ locks.',
      ur: 'دیکھیں فارمولا نیچے یا دائیں کاپی کرنے پر کون سا پتہ بدلتا ہے اور کون سا لاک رہتا ہے۔ $ لگانے کے لیے F4 دبائیں۔',
    },
    svg: `<svg class="diagram-svg" viewBox="0 0 800 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Excel Cell Reference Types">
      <rect x="0" y="0" width="800" height="230" rx="10" fill="#f8fafc"/>
      <!-- Relative -->
      <rect x="24" y="28" width="236" height="176" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
      <text x="142" y="54" text-anchor="middle" font-family="Outfit,sans-serif" font-size="13.5" font-weight="700" fill="#1e3a8a">Relative Reference</text>
      <rect x="86" y="68" width="112" height="32" rx="5" fill="#2563eb"/>
      <text x="142" y="89" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="14" font-weight="700" fill="#ffffff">=A1*B1</text>
      <text x="142" y="125" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" fill="#1e293b">Copy ↓ 1 row → <tspan font-family="IBM Plex Mono,monospace" font-weight="700" fill="#2563eb">=A2*B2</tspan></text>
      <text x="142" y="148" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" fill="#1e293b">Copy → 1 col → <tspan font-family="IBM Plex Mono,monospace" font-weight="700" fill="#2563eb">=B1*C1</tspan></text>
      <text x="142" y="180" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#475569">Both Column &amp; Row change</text>

      <!-- Absolute -->
      <rect x="282" y="28" width="236" height="176" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
      <text x="400" y="54" text-anchor="middle" font-family="Outfit,sans-serif" font-size="13.5" font-weight="700" fill="#065f46">Absolute Reference</text>
      <rect x="332" y="68" width="136" height="32" rx="5" fill="#059669"/>
      <text x="400" y="89" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="14" font-weight="700" fill="#ffffff">=A2*$D$1</text>
      <text x="400" y="125" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" fill="#1e293b">Copy ↓ 1 row → <tspan font-family="IBM Plex Mono,monospace" font-weight="700" fill="#059669">=A3*$D$1</tspan></text>
      <text x="400" y="148" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" fill="#1e293b">Copy → 1 col → <tspan font-family="IBM Plex Mono,monospace" font-weight="700" fill="#059669">=B2*$D$1</tspan></text>
      <text x="400" y="180" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#475569">Locked cell (Tax rate / Total)</text>

      <!-- Mixed -->
      <rect x="540" y="28" width="236" height="176" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
      <text x="658" y="54" text-anchor="middle" font-family="Outfit,sans-serif" font-size="13.5" font-weight="700" fill="#92400e">Mixed Reference</text>
      <rect x="585" y="68" width="146" height="32" rx="5" fill="#d97706"/>
      <text x="658" y="89" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="13.5" font-weight="700" fill="#ffffff">=$A2 * B$1</text>
      <text x="658" y="125" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" fill="#1e293b">$A2 locks <tspan font-weight="700" fill="#92400e">Column A</tspan></text>
      <text x="658" y="148" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" fill="#1e293b">B$1 locks <tspan font-weight="700" fill="#92400e">Row 1</tspan></text>
      <text x="658" y="180" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#475569">Multiplication tables &amp; grids</text>

      ${hsPin('1', 142, 24, '#2563eb')}
      ${hsPin('2', 400, 24, '#059669')}
      ${hsPin('3', 658, 24, '#d97706')}
    </svg>`,
    hotspots: [
      { id: '1', label: '1', title: { en: 'Relative (A1)', ur: 'ریلیٹیو ریفرنس (A1)' }, description: { en: 'Default reference in Excel. Changes automatically relative to where the formula is copied.', ur: 'ایکسل کا ڈیفالٹ ریفرنس۔ فارمولا جہاں کاپی ہوتا ہے اسی حساب سے کالم اور رو بدل جاتے ہیں۔' } },
      { id: '2', label: '2', title: { en: 'Absolute ($A$1)', ur: 'ایبسولوٹ ریفرنس ($A$1)' }, description: { en: 'Dollar sign ($) locks BOTH column and row. Essential when every row multiplies by a single GST/tax rate or divides by fixed total marks.', ur: 'ڈالر ($) کالم اور رو دونوں کو لاک کر دیتا ہے۔ جب سب طلبہ کے نمبروں کو ایک ہی فکس ٹیکس ریٹ یا کل نمبر والے سیل سے ضرب/تقسیم کرنا ہو تو یہ ضروری ہے۔' }, shortcut: 'F4' },
      { id: '3', label: '3', title: { en: 'Mixed ($A2 or B$1)', ur: 'مکسڈ ریفرنس ($A2 یا B$1)' }, description: { en: 'Locks ONLY the column OR ONLY the row. Press F4 repeatedly to cycle: A1 → $A$1 → A$1 → $A1.', ur: 'صرف کالم یا صرف رو کو لاک کرتا ہے۔ F4 بار بار دبانے سے تمام اقسام باری باری بدلتی ہیں۔' }, shortcut: 'F4 (Cycle)' },
    ],
  },
  {
    id: 'excel-chart',
    theme: 'excel',
    title: {
      en: 'Anatomy of an Excel 2016 Chart',
      ur: 'ایکسل 2016 چارٹ کے اہم حصے',
    },
    caption: {
      en: 'Every labelled chart element required for theory diagrams and Practicals 38–39.',
      ur: 'تھیوری ڈایاگرام اور پریکٹیکل 38–39 کے لیے چارٹ کے تمام لیبل شدہ حصے۔',
    },
    svg: `<svg class="diagram-svg" viewBox="0 0 800 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Excel Chart Anatomy">
      <rect x="16" y="14" width="768" height="252" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.6"/>
      <text x="400" y="42" text-anchor="middle" font-family="Outfit,sans-serif" font-size="16" font-weight="700" fill="#0f172a">Quarterly Sales Comparison (Chart Title)</text>
      <!-- Legend -->
      <rect x="302" y="54" width="12" height="12" fill="#059669" rx="2"/><text x="320" y="64" font-family="DM Sans,sans-serif" font-size="11.5" fill="#334155">2025 Sales</text>
      <rect x="412" y="54" width="12" height="12" fill="#2563eb" rx="2"/><text x="430" y="64" font-family="DM Sans,sans-serif" font-size="11.5" fill="#334155">2026 Sales</text>

      <!-- Plot Area -->
      <rect x="112" y="76" width="600" height="146" fill="#f8fafc" stroke="#cbd5e1"/>
      <line x1="112" y1="112" x2="712" y2="112" stroke="#e2e8f0" stroke-width="1"/>
      <line x1="112" y1="149" x2="712" y2="149" stroke="#e2e8f0" stroke-width="1"/>
      <line x1="112" y1="185" x2="712" y2="185" stroke="#e2e8f0" stroke-width="1"/>
      <!-- Y Axis -->
      <text x="102" y="84" text-anchor="end" font-family="IBM Plex Mono,monospace" font-size="10.5" fill="#475569">100</text>
      <text x="102" y="117" text-anchor="end" font-family="IBM Plex Mono,monospace" font-size="10.5" fill="#475569">75</text>
      <text x="102" y="153" text-anchor="end" font-family="IBM Plex Mono,monospace" font-size="10.5" fill="#475569">50</text>
      <text x="102" y="190" text-anchor="end" font-family="IBM Plex Mono,monospace" font-size="10.5" fill="#475569">25</text>
      <text x="102" y="224" text-anchor="end" font-family="IBM Plex Mono,monospace" font-size="10.5" fill="#475569">0</text>
      <text x="48" y="150" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" font-weight="600" fill="#334155" transform="rotate(-90 48 150)">Units (Value Axis)</text>

      <!-- Bars Q1-Q4 -->
      <rect x="165" y="142" width="32" height="80" fill="#059669" rx="2"/>
      <rect x="201" y="120" width="32" height="102" fill="#2563eb" rx="2"/>
      <text x="199" y="242" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" font-weight="600" fill="#334155">Q1</text>

      <rect x="305" y="126" width="32" height="96" fill="#059669" rx="2"/>
      <rect x="341" y="96" width="32" height="126" fill="#2563eb" rx="2"/>
      <text x="339" y="242" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" font-weight="600" fill="#334155">Q2</text>

      <rect x="445" y="155" width="32" height="67" fill="#059669" rx="2"/>
      <rect x="481" y="114" width="32" height="108" fill="#2563eb" rx="2"/>
      <text x="479" y="242" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" font-weight="600" fill="#334155">Q3</text>

      <rect x="585" y="108" width="32" height="114" fill="#059669" rx="2"/>
      <rect x="621" y="88" width="32" height="134" fill="#2563eb" rx="2"/>
      <text x="619" y="242" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" font-weight="600" fill="#334155">Q4</text>

      <text x="412" y="259" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11.5" font-weight="600" fill="#334155">Quarters (Category Axis)</text>

      ${hsPin('1', 592, 37, '#0f172a')}
      ${hsPin('2', 515, 60, '#059669')}
      ${hsPin('3', 357, 94, '#2563eb')}
      ${hsPin('4', 690, 149, '#64748b')}
      ${hsPin('5', 82, 150, '#d97706')}
      ${hsPin('6', 540, 248, '#be123c')}
    </svg>`,
    hotspots: [
      { id: '1', label: '1', title: { en: 'Chart Title', ur: 'چارٹ ٹائٹل' }, description: { en: 'Clear heading explaining what the chart measures and over what period.', ur: 'چارٹ کا واضح عنوان جو بتاتا ہے کہ گراف کس موضوع اور مدت کے اعداد دکھا رہا ہے۔' } },
      { id: '2', label: '2', title: { en: 'Legend', ur: 'لیجنڈ (Legend)' }, description: { en: 'Color key mapping each bar/line color to its corresponding data series name (2025 vs 2026).', ur: 'رنگوں کی فہرست جو بتاتی ہے کہ کون سا رنگ یا لائن کس ڈیٹا سیریز کی نمائندگی کرتی ہے۔' } },
      { id: '3', label: '3', title: { en: 'Data Series', ur: 'ڈیٹا سیریز (Data Series)' }, description: { en: 'Group of related values plotted from one row or column in the worksheet.', ur: 'ورک شیٹ کی ایک قطار یا کالم سے لیا گیا متعلقہ اقدار کا مجموعہ۔' } },
      { id: '4', label: '4', title: { en: 'Plot Area & Gridlines', ur: 'پلاٹ ایریا اور گرڈ لائنز' }, description: { en: 'Inner frame containing the actual bars/lines. Gridlines make values easier to read against the Y-axis.', ur: 'اندرونی حصہ جہاں گراف بنتا ہے؛ گرڈ لائنز کی مدد سے قیمتیں پڑھنا آسان ہو جاتا ہے۔' } },
      { id: '5', label: '5', title: { en: 'Value (Y) Axis', ur: 'ویلیو (Y) محور' }, description: { en: 'Vertical numeric scale showing the magnitude of values.', ur: 'عمودی عددی پیمانہ جو مقدار کو ظاہر کرتا ہے۔' } },
      { id: '6', label: '6', title: { en: 'Category (X) Axis', ur: 'کیٹیگری (X) محور' }, description: { en: 'Horizontal labels (Q1–Q4, Months, Students) comparing groups. Use Switch Row/Column to flip axes.', ur: 'افقی لیبلز (Q1–Q4، مہینے، طلبہ)۔ محور بدلنے کے لیے Switch Row/Column استعمال کریں۔' } },
    ],
  },
  {
    id: 'excel-macro-flow',
    theme: 'excel',
    title: {
      en: 'Excel 2016 Macro Workflow (Topics 3.6.1 – 3.6.10)',
      ur: 'ایکسل 2016 میکرو ورک فلو (ٹاپکس 3.6.1 – 3.6.10)',
    },
    caption: {
      en: 'From enabling the Developer tab to recording, saving as .xlsm, and assigning a Form Control button.',
      ur: 'Developer ٹیب فعال کرنے سے لے کر ریکارڈنگ، .xlsm میں محفوظ کرنے اور بٹن منسلک کرنے تک کا پورا طریقہ۔',
    },
    svg: `<svg class="diagram-svg" viewBox="0 0 800 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Excel Macro Workflow">
      <rect x="0" y="0" width="800" height="185" rx="10" fill="#f8fafc"/>
      <defs><marker id="arrGrn" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>
      <rect x="20" y="42" width="132" height="72" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
      <text x="86" y="70" text-anchor="middle" font-family="Outfit,sans-serif" font-size="11.5" font-weight="700" fill="#065f46">Developer Tab</text>
      <text x="86" y="90" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10" fill="#334155">File → Options →</text>
      <text x="86" y="103" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10" fill="#334155">Customize Ribbon</text>
      <line x1="152" y1="78" x2="174" y2="78" stroke="#059669" stroke-width="2" marker-end="url(#arrGrn)"/>

      <rect x="178" y="42" width="132" height="72" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
      <text x="244" y="70" text-anchor="middle" font-family="Outfit,sans-serif" font-size="11.5" font-weight="700" fill="#065f46">Record Macro</text>
      <text x="244" y="90" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10" fill="#334155">Name (no spaces)</text>
      <text x="244" y="103" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10" fill="#334155">+ Abs / Relative</text>
      <line x1="310" y1="78" x2="332" y2="78" stroke="#059669" stroke-width="2" marker-end="url(#arrGrn)"/>

      <rect x="336" y="42" width="132" height="72" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
      <text x="402" y="70" text-anchor="middle" font-family="Outfit,sans-serif" font-size="11.5" font-weight="700" fill="#92400e">Do Actions</text>
      <text x="402" y="90" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10" fill="#334155">Type list, Font,</text>
      <text x="402" y="103" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10" fill="#334155">Date format, etc.</text>
      <line x1="468" y1="78" x2="490" y2="78" stroke="#059669" stroke-width="2" marker-end="url(#arrGrn)"/>

      <rect x="494" y="42" width="132" height="72" rx="8" fill="#fff1f2" stroke="#be123c" stroke-width="1.6"/>
      <text x="560" y="70" text-anchor="middle" font-family="Outfit,sans-serif" font-size="11.5" font-weight="700" fill="#881337">Stop Recording</text>
      <text x="560" y="90" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10" fill="#334155">Assign Button</text>
      <text x="560" y="103" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10" fill="#334155">or Shortcut Key</text>
      <line x1="626" y1="78" x2="648" y2="78" stroke="#059669" stroke-width="2" marker-end="url(#arrGrn)"/>

      <rect x="652" y="42" width="128" height="72" rx="8" fill="#065f46"/>
      <text x="716" y="70" text-anchor="middle" font-family="Outfit,sans-serif" font-size="11.5" font-weight="700" fill="#ffffff">Save as .xlsm</text>
      <text x="716" y="90" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10" fill="#d1fae5">Macro-Enabled</text>
      <text x="716" y="103" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10" fill="#d1fae5">Workbook</text>

      <rect x="20" y="136" width="760" height="30" rx="6" fill="#e2e8f0"/>
      <text x="400" y="155" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#334155">Warning: Normal .xlsx deletes macros! Macro names must start with a letter and cannot contain spaces.</text>

      ${hsPin('1', 86, 38, '#059669')}
      ${hsPin('2', 244, 38, '#059669')}
      ${hsPin('3', 560, 38, '#be123c')}
      ${hsPin('4', 716, 38, '#0f172a')}
    </svg>`,
    hotspots: [
      { id: '1', label: '1', title: { en: 'Enable Developer Tab (3.6.2)', ur: 'Developer ٹیب فعال کرنا (3.6.2)' }, description: { en: 'Hidden by default. Enable via File → Options → Customize Ribbon → check Developer.', ur: 'یہ ڈیفالٹ طور پر چھپا ہوتا ہے۔ File → Options → Customize Ribbon میں جا کر Developer پر ٹک لگائیں۔' } },
      { id: '2', label: '2', title: { en: 'Record & Reference Mode (3.6.3–3.6.5)', ur: 'ریکارڈنگ اور ریفرنس موڈ (3.6.3–3.6.5)' }, description: { en: 'Absolute mode always repeats at the exact same cells (e.g., A1:A5). Relative mode starts wherever the active cell currently sits.', ur: 'Absolute موڈ ہمیشہ انہی مخصوص سیلز پر کام دہراتا ہے۔ Relative موڈ موجودہ ایکٹو سیل سے شروع ہو کر آگے چلتا ہے۔' } },
      { id: '3', label: '3', title: { en: 'Stop & Run via Button (3.6.6, 3.6.10)', ur: 'روکنا اور بٹن سے چلانا (3.6.6, 3.6.10)' }, description: { en: 'Always click Stop Recording first. Run via Alt+F8, your assigned shortcut, or Insert → Form Controls → Button.', ur: 'کام مکمل ہونے پر Stop Recording لازمی دبائیں۔ پھر Alt+F8، شارٹ کٹ، یا Form Control بٹن سے چلائیں۔' }, shortcut: 'Alt + F8' },
      { id: '4', label: '4', title: { en: 'Save as .xlsm', ur: '.xlsm میں محفوظ کرنا' }, description: { en: 'Save As "Excel Macro-Enabled Workbook (*.xlsm)" or Excel will strip away all recorded macros.', ur: 'فائل کو Excel Macro-Enabled Workbook (*.xlsm) میں محفوظ کریں ورنہ میکروز ڈیلیٹ ہو جائیں گے۔' } },
    ],
  },
  {
    id: 'ppt-window',
    theme: 'ppt',
    title: {
      en: 'Microsoft PowerPoint 2016 User Interface (Topic 4.1)',
      ur: 'مائیکروسافٹ پاورپوائنٹ 2016 یوزر انٹرفیس (ٹاپک 4.1)',
    },
    caption: {
      en: 'Every required PowerPoint interface part: Title Bar, QAT, Ribbon, Slides Pane, Main Work Area, Notes Pane, and Status Bar.',
      ur: 'پاورپوائنٹ کے تمام اہم حصے: ٹائٹل بار، QAT، ربن، سلائیڈز پین، مین ورک ایریا، نوٹس پین اور اسٹیٹس بار۔',
    },
    svg: `<svg class="diagram-svg" viewBox="0 0 800 365" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PowerPoint 2016 Interface">
      <rect x="10" y="10" width="780" height="345" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
      <!-- Title Bar -->
      <rect x="10" y="10" width="780" height="32" rx="7" fill="#d24726"/>
      <rect x="10" y="28" width="780" height="14" fill="#d24726"/>
      <text x="26" y="31" font-family="DM Sans,sans-serif" font-size="11.5" fill="#ffffff">Save  ↶  ↷  ▶</text>
      <text x="400" y="31" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="12.5" font-weight="600" fill="#ffffff">DIT_Lecture.pptx - PowerPoint</text>
      <text x="772" y="31" text-anchor="end" font-family="IBM Plex Mono,monospace" font-size="12" fill="#ffffff">–   □   ×</text>

      <!-- Tabs & Ribbon -->
      <rect x="10" y="42" width="780" height="24" fill="#d24726"/>
      <text x="34" y="58" font-family="DM Sans,sans-serif" font-size="11" font-weight="600" fill="#ffedd5">File</text>
      <rect x="64" y="42" width="54" height="24" fill="#f1f5f9"/>
      <text x="91" y="58" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" font-weight="700" fill="#d24726">Home</text>
      <text x="145" y="58" font-family="DM Sans,sans-serif" font-size="11" fill="#fff7ed">Insert   Design   Transitions   Animations   Slide Show   Review   View</text>
      <rect x="10" y="66" width="780" height="38" fill="#f1f5f9" stroke="#cbd5e1"/>
      <text x="400" y="89" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#475569">Clipboard  |  Slides (New Slide · Layout)  |  Font ↘  |  Paragraph ↘  |  Drawing (Quick Styles)  |  Editing</text>

      <!-- Slides Pane -->
      <rect x="10" y="104" width="154" height="222" fill="#f8fafc" stroke="#94a3b8"/>
      <text x="24" y="128" font-family="IBM Plex Mono,monospace" font-size="10" font-weight="700" fill="#d24726">1</text>
      <rect x="36" y="116" width="112" height="58" rx="3" fill="#ffffff" stroke="#d24726" stroke-width="2.2"/>
      <text x="92" y="149" text-anchor="middle" font-family="Outfit,sans-serif" font-size="10" font-weight="700" fill="#0f172a">Title Slide</text>

      <text x="24" y="200" font-family="IBM Plex Mono,monospace" font-size="10" fill="#64748b">2</text>
      <rect x="36" y="188" width="112" height="58" rx="3" fill="#ffffff" stroke="#94a3b8"/>
      <line x1="48" y1="205" x2="120" y2="205" stroke="#94a3b8" stroke-width="4"/>
      <line x1="48" y1="219" x2="136" y2="219" stroke="#cbd5e1" stroke-width="3"/>
      <line x1="48" y1="230" x2="125" y2="230" stroke="#cbd5e1" stroke-width="3"/>

      <text x="24" y="272" font-family="IBM Plex Mono,monospace" font-size="10" fill="#64748b">3</text>
      <rect x="36" y="260" width="112" height="54" rx="3" fill="#ffffff" stroke="#94a3b8"/>
      <rect x="52" y="272" width="18" height="32" fill="#ea580c"/>
      <rect x="78" y="282" width="18" height="22" fill="#2563eb"/>
      <rect x="104" y="268" width="18" height="36" fill="#059669"/>

      <!-- Main Work Area -->
      <rect x="164" y="104" width="626" height="176" fill="#cbd5e1"/>
      <rect x="234" y="122" width="486" height="142" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
      <rect x="266" y="140" width="422" height="52" fill="none" stroke="#94a3b8" stroke-dasharray="4 3"/>
      <text x="477" y="172" text-anchor="middle" font-family="Outfit,sans-serif" font-size="18" font-weight="700" fill="#0f172a">MS Office 2016 Overview</text>
      <rect x="326" y="204" width="302" height="38" fill="none" stroke="#94a3b8" stroke-dasharray="4 3"/>
      <text x="477" y="227" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="12" fill="#64748b">DIT 1st Semester · PBTE Lahore</text>

      <!-- Notes Pane -->
      <rect x="164" y="280" width="626" height="46" fill="#ffffff" stroke="#94a3b8"/>
      <text x="182" y="308" font-family="DM Sans,sans-serif" font-size="11.5" font-style="italic" fill="#64748b">Click to add speaker notes (visible only in Presenter View)</text>

      <!-- Status Bar -->
      <rect x="10" y="326" width="780" height="29" rx="4" fill="#d24726"/>
      <text x="26" y="344" font-family="DM Sans,sans-serif" font-size="11" fill="#ffffff">Slide 1 of 3    ·    Office Theme    ·    English (US)</text>
      <text x="770" y="344" text-anchor="end" font-family="DM Sans,sans-serif" font-size="11" fill="#ffffff">Notes · Normal · Sorter · Reading · Show (F5)     68%</text>

      ${hsPin('1', 285, 25, '#9a3412')}
      ${hsPin('2', 110, 25, '#0f172a')}
      ${hsPin('3', 755, 84, '#ea580c')}
      ${hsPin('4', 152, 160, '#2563eb')}
      ${hsPin('5', 706, 146, '#059669')}
      ${hsPin('6', 690, 302, '#d97706')}
      ${hsPin('7', 370, 340, '#0f172a')}
    </svg>`,
    hotspots: [
      { id: '1', label: '1', title: { en: 'Title Bar', ur: 'ٹائٹل بار' }, description: { en: 'Shows presentation file name (.pptx), application name, and window controls.', ur: 'پریزنٹیشن کا نام (.pptx)، ایپ کا نام اور ونڈو کنٹرول بٹن دکھاتا ہے۔' } },
      { id: '2', label: '2', title: { en: 'Quick Access Toolbar (QAT)', ur: 'کوئیک ایکسس ٹول بار' }, description: { en: 'Includes Save, Undo, Redo, and Start From Beginning (F5) icon in PowerPoint.', ur: 'پاورپوائنٹ میں Save، Undo، Redo اور Start Slide Show (F5) کے بٹن شامل ہوتے ہیں۔' }, shortcut: 'F5' },
      { id: '3', label: '3', title: { en: 'Ribbon & Transitions/Animations Tabs', ur: 'ربن اور اینیمیشن ٹیبز' }, description: { en: 'Unique tabs include Transitions (slide-to-slide), Animations (object movement), and Slide Show.', ur: 'پاورپوائنٹ کے خاص ٹیبز میں Transitions، Animations اور Slide Show شامل ہیں۔' } },
      { id: '4', label: '4', title: { en: 'Slides Pane (Thumbnails)', ur: 'سلائیڈز پین' }, description: { en: 'Displays miniature slide thumbnails on the left. Drag thumbnails to reorder, right-click to duplicate or delete.', ur: 'بائیں جانب تمام سلائیڈز کی چھوٹی تصاویر دکھاتا ہے۔ گھسیٹ کر ترتیب بدلیں یا رائیٹ کلک سے ڈپلیکیٹ/ڈیلیٹ کریں۔' } },
      { id: '5', label: '5', title: { en: 'Main Work Area (Slide Stage)', ur: 'مین ورک ایریا (سلائیڈ)' }, description: { en: 'Canvas holding Placeholders (dotted boxes for titles, text, tables, charts, or pictures).', ur: 'مرکزی جگہ جہاں پلیس ہولڈرز کے اندر عنوان، ٹیکسٹ، ٹیبلز، چارٹس اور تصاویر رکھی جاتی ہیں۔' } },
      { id: '6', label: '6', title: { en: 'Notes Pane', ur: 'نوٹس پین' }, description: { en: 'Stores private speaker notes seen on the presenter laptop via Presenter View—hidden from the audience projector.', ur: 'اسپیکر کے ذاتی نوٹس جو صرف پریزنٹر کی اسکرین (Presenter View) پر نظر آتے ہیں، آڈینس کو نہیں۔' } },
      { id: '7', label: '7', title: { en: 'Status Bar & View Buttons', ur: 'اسٹیٹس بار اور ویو بٹنز' }, description: { en: 'Shows Slide X of Y, theme name, Normal, Slide Sorter, Reading View, Slide Show, and Zoom.', ur: 'موجودہ سلائیڈ نمبر، تھیم، ویو بٹنز اور زوم سلائیڈر دکھاتا ہے۔' } },
    ],
  },
  {
    id: 'ppt-animation-timeline',
    theme: 'ppt',
    title: {
      en: 'Slide Transitions vs Animations & Start Timing (Topic 4.5)',
      ur: 'سلائیڈ ٹرانزیشن بمقابلہ اینیمیشن اور ٹائمنگ آپشنز (ٹاپک 4.5)',
    },
    caption: {
      en: 'Clear exam comparison between slide-to-slide Transitions, the 4 Animation categories, and the 3 Start Options.',
      ur: 'سلائیڈز کے درمیان ٹرانزیشن، اینیمیشن کی 4 اقسام اور 3 اسٹارٹ آپشنز کا واضح فرق۔',
    },
    svg: `<svg class="diagram-svg" viewBox="0 0 800 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PowerPoint Transitions vs Animations">
      <rect x="0" y="0" width="800" height="220" rx="10" fill="#f8fafc"/>
      <!-- Transition row -->
      <rect x="28" y="24" width="136" height="68" rx="6" fill="#ffffff" stroke="#d24726" stroke-width="1.8"/>
      <text x="96" y="62" text-anchor="middle" font-family="Outfit,sans-serif" font-size="13" font-weight="700" fill="#9a3412">Slide 1</text>
      <path d="M174 58 L244 58" stroke="#d24726" stroke-width="3" stroke-dasharray="6 4"/>
      <polygon points="242,52 256,58 242,64" fill="#d24726"/>
      <rect x="172" y="26" width="86" height="22" rx="4" fill="#ffedd5"/>
      <text x="215" y="41" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" font-weight="700" fill="#9a3412">Transition</text>
      <rect x="260" y="24" width="136" height="68" rx="6" fill="#ffffff" stroke="#d24726" stroke-width="1.8"/>
      <text x="328" y="62" text-anchor="middle" font-family="Outfit,sans-serif" font-size="13" font-weight="700" fill="#9a3412">Slide 2</text>

      <!-- Start Options box -->
      <rect x="424" y="24" width="348" height="68" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
      <text x="598" y="45" text-anchor="middle" font-family="Outfit,sans-serif" font-size="12" font-weight="700" fill="#1e3a8a">Start Options (Timing)</text>
      <text x="598" y="66" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#334155">1. On Click  ·  2. With Previous  ·  3. After Previous</text>
      <text x="598" y="82" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10" fill="#64748b">+ Duration (speed) &amp; Delay (wait seconds)</text>

      <!-- 4 Animation Types -->
      <text x="400" y="118" text-anchor="middle" font-family="Outfit,sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">4 Types of Object Animations (Applied inside a Slide)</text>
      <rect x="28" y="132" width="174" height="68" rx="7" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
      <text x="115" y="158" text-anchor="middle" font-family="Outfit,sans-serif" font-size="12.5" font-weight="700" fill="#065f46">Entrance (Green)</text>
      <text x="115" y="179" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#334155">Enters slide (Appear, Fly In)</text>

      <rect x="218" y="132" width="174" height="68" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
      <text x="305" y="158" text-anchor="middle" font-family="Outfit,sans-serif" font-size="12.5" font-weight="700" fill="#92400e">Emphasis (Yellow)</text>
      <text x="305" y="179" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#334155">Highlights (Pulse, Spin)</text>

      <rect x="408" y="132" width="174" height="68" rx="7" fill="#fff1f2" stroke="#be123c" stroke-width="1.6"/>
      <text x="495" y="158" text-anchor="middle" font-family="Outfit,sans-serif" font-size="12.5" font-weight="700" fill="#881337">Exit (Red)</text>
      <text x="495" y="179" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#334155">Leaves slide (Fade Out)</text>

      <rect x="598" y="132" width="174" height="68" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
      <text x="685" y="158" text-anchor="middle" font-family="Outfit,sans-serif" font-size="12.5" font-weight="700" fill="#1e3a8a">Motion Path</text>
      <text x="685" y="179" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#334155">Moves along drawn route</text>

      ${hsPin('1', 215, 76, '#d24726')}
      ${hsPin('2', 115, 130, '#059669')}
      ${hsPin('3', 685, 130, '#2563eb')}
    </svg>`,
    hotspots: [
      { id: '1', label: '1', title: { en: 'Transition (Between Slides)', ur: 'ٹرانزیشن (سلائیڈز کے درمیان)' }, description: { en: 'Controls how one whole slide exits and the next slide enters (Fade, Push, Wipe, Morph). Only ONE transition per slide.', ur: 'ایک سلائیڈ سے دوسری سلائیڈ میں بدلنے کا اثر (Fade، Push، Wipe)۔ ایک سلائیڈ پر صرف ایک ٹرانزیشن لگتی ہے۔' } },
      { id: '2', label: '2', title: { en: 'Entrance, Emphasis & Exit', ur: 'اینٹرنس، ایمفیسس اور ایگزٹ' }, description: { en: 'Animations apply to individual objects (text boxes, shapes, charts). One object can even hold multiple animations via Add Animation.', ur: 'اینیمیشنز سلائیڈ کے اندر موجود کسی ایک آبجیکٹ (ٹیکسٹ، شیپ، چارٹ) پر لگتی ہیں۔ Add Animation سے ایک آبجیکٹ پر متعدد اثرات لگائے جا سکتے ہیں۔' } },
      { id: '3', label: '3', title: { en: 'Motion Path Animation', ur: 'موشن پاتھ اینیمیشن' }, description: { en: 'Moves an object from point A to point B along a straight line, arc, loop, or custom drawn path.', ur: 'کسی آبجیکٹ کو مخصوص راستے (لائن، دائرے یا اپنی بنائی لکیر) پر چلاتا ہے۔' } },
    ],
  },
  {
    id: 'access-window',
    theme: 'access',
    title: {
      en: 'Microsoft Access 2016 Window & 4 Core Database Objects',
      ur: 'مائیکروسافٹ ایکسیس 2016 ونڈو اور 4 بنیادی آبجیکٹس',
    },
    caption: {
      en: 'Every Access database (.accdb) stores Tables, Queries, Forms, and Reports inside one single file.',
      ur: 'ایکسیس کی ایک ہی فائل (.accdb) کے اندر ٹیبلز، کیوریز، فارمز اور رپورٹس محفوظ رہتی ہیں۔',
    },
    svg: `<svg class="diagram-svg" viewBox="0 0 800 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Access 2016 Interface">
      <rect x="10" y="10" width="780" height="300" rx="8" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
      <rect x="10" y="10" width="780" height="32" rx="7" fill="#a4373a"/>
      <rect x="10" y="28" width="780" height="14" fill="#a4373a"/>
      <text x="400" y="31" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="12.5" font-weight="600" fill="#ffffff">CollegeDB.accdb - Access 2016</text>
      <rect x="10" y="42" width="780" height="24" fill="#a4373a"/>
      <text x="34" y="58" font-family="DM Sans,sans-serif" font-size="11" fill="#fecdd3">File   Home   Create   External Data   Database Tools   Design</text>

      <!-- Navigation Pane -->
      <rect x="10" y="66" width="212" height="218" fill="#fff1f2" stroke="#cbd5e1"/>
      <rect x="10" y="66" width="212" height="26" fill="#be123c"/>
      <text x="116" y="83" text-anchor="middle" font-family="Outfit,sans-serif" font-size="11.5" font-weight="700" fill="#ffffff">All Access Objects ▾</text>

      <text x="26" y="114" font-family="DM Sans,sans-serif" font-size="11.5" font-weight="700" fill="#881337">▸ Tables (Data Storage)</text>
      <text x="40" y="132" font-family="IBM Plex Mono,monospace" font-size="11" fill="#334155">tblStudents · tblCourses</text>
      <text x="26" y="160" font-family="DM Sans,sans-serif" font-size="11.5" font-weight="700" fill="#881337">▸ Queries (Filter/Search)</text>
      <text x="40" y="178" font-family="IBM Plex Mono,monospace" font-size="11" fill="#334155">qryLahoreStudents</text>
      <text x="26" y="206" font-family="DM Sans,sans-serif" font-size="11.5" font-weight="700" fill="#881337">▸ Forms (Data Entry UI)</text>
      <text x="40" y="224" font-family="IBM Plex Mono,monospace" font-size="11" fill="#334155">frmStudentAdmission</text>
      <text x="26" y="252" font-family="DM Sans,sans-serif" font-size="11.5" font-weight="700" fill="#881337">▸ Reports (Printable)</text>
      <text x="40" y="270" font-family="IBM Plex Mono,monospace" font-size="11" fill="#334155">rptMonthlyFeeSummary</text>

      <!-- Document Workspace -->
      <rect x="222" y="66" width="568" height="218" fill="#f8fafc"/>
      <rect x="242" y="84" width="128" height="24" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="306" y="100" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" font-weight="700" fill="#be123c">tblStudents ×</text>
      <rect x="242" y="108" width="528" height="156" fill="#ffffff" stroke="#94a3b8"/>
      <rect x="242" y="108" width="528" height="28" fill="#e2e8f0"/>
      <text x="292" y="126" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" font-weight="700" fill="#0f172a">🔑 RollNo</text>
      <text x="422" y="126" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" font-weight="700" fill="#0f172a">StudentName</text>
      <text x="562" y="126" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" font-weight="700" fill="#0f172a">City</text>
      <text x="692" y="126" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" font-weight="700" fill="#0f172a">FeePaid</text>
      <line x1="242" y1="164" x2="770" y2="164" stroke="#e2e8f0"/>
      <line x1="242" y1="194" x2="770" y2="194" stroke="#e2e8f0"/>
      <text x="292" y="154" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="11" fill="#334155">101</text>
      <text x="422" y="154" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#334155">Hamza Tariq</text>
      <text x="562" y="154" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#334155">Lahore</text>
      <text x="692" y="154" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#059669">☑ Yes</text>
      <text x="292" y="184" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="11" fill="#334155">102</text>
      <text x="422" y="184" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#334155">Sana Malik</text>
      <text x="562" y="184" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#334155">Multan</text>
      <text x="692" y="184" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#dc2626">☐ No</text>
      <text x="506" y="246" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" fill="#64748b">Rows = Records (tuple)  ·  Columns = Fields (attribute)</text>

      <!-- Status Bar -->
      <rect x="10" y="284" width="780" height="26" rx="4" fill="#a4373a"/>
      <text x="26" y="301" font-family="DM Sans,sans-serif" font-size="11" fill="#ffffff">Datasheet View   ·   Record 1 of 2</text>
      <text x="770" y="301" text-anchor="end" font-family="DM Sans,sans-serif" font-size="11" fill="#ffffff">Views: Datasheet | Design View</text>

      ${hsPin('1', 214, 114, '#be123c')}
      ${hsPin('2', 214, 160, '#2563eb')}
      ${hsPin('3', 214, 206, '#059669')}
      ${hsPin('4', 214, 252, '#d97706')}
      ${hsPin('5', 750, 126, '#0f172a')}
    </svg>`,
    hotspots: [
      { id: '1', label: '1', title: { en: 'Tables (Foundation)', ur: 'ٹیبلز (بنیاد)' }, description: { en: 'Store all actual data inside rows (Records) and columns (Fields). You cannot build Queries, Forms, or Reports without Tables.', ur: 'تمام اصل ڈیٹا ٹیبلز میں قطاروں (Records) اور کالموں (Fields) کی شکل میں محفوظ ہوتا ہے۔' } },
      { id: '2', label: '2', title: { en: 'Queries (Questions)', ur: 'کیوریز (تلاش / سوال)' }, description: { en: 'Ask questions to search, filter, sort, or combine specific records from one or multiple related tables.', ur: 'مخصوص شرائط (Criteria) کے مطابق ایک یا زیادہ ٹیبلز سے ڈیٹا تلاش اور فلٹر کرتی ہیں۔' } },
      { id: '3', label: '3', title: { en: 'Forms (Data Entry Screen)', ur: 'فارمز (ڈیٹا انٹری اسکرین)' }, description: { en: 'Friendly graphical screen showing one record at a time so staff can enter/edit data safely without touching raw tables.', ur: 'آسان گرافیکل اسکرین جہاں ایک وقت میں ایک ریکارڈ دکھائی دیتا ہے تاکہ غلطی کے بغیر ڈیٹا درج ہو۔' } },
      { id: '4', label: '4', title: { en: 'Reports (Printable Output)', ur: 'رپورٹس (پرنٹ شدہ خلاصہ)' }, description: { en: 'Formats data professionally with titles, groupings, page numbers, and totals for printing or PDF export.', ur: 'پرنٹ کرنے کے لیے ڈیٹا کو عنوانات، گروپنگ اور ٹوٹلز کے ساتھ خوبصورت انداز میں پیش کرتی ہیں۔' } },
      { id: '5', label: '5', title: { en: 'Datasheet View vs Design View', ur: 'ڈیٹاشیٹ ویو بمقابلہ ڈیزائن ویو' }, description: { en: 'Datasheet View lets you type/view records. Design View defines Field Names, Data Types, Field Properties, and Primary Key.', ur: 'Datasheet View میں ریکارڈ لکھے جاتے ہیں جبکہ Design View میں فیلڈ کا نام، ڈیٹا ٹائپ اور پرائمری کی سیٹ کی جاتی ہے۔' } },
    ],
  },
  {
    id: 'access-relationships',
    theme: 'access',
    title: {
      en: 'One-to-Many Relationship (PK → FK) & Referential Integrity',
      ur: 'ون ٹو مینی تعلق (PK → FK) اور ریفرینشل انٹیگریٹی',
    },
    caption: {
      en: 'One Student (Parent table, Primary Key) can have many Fee Payments (Child table, Foreign Key).',
      ur: 'ایک طالب علم (Parent Table، پرائمری کی) کے کئی فیس ریکارڈز (Child Table، فارن کی) ہو سکتے ہیں۔',
    },
    svg: `<svg class="diagram-svg" viewBox="0 0 800 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Access One to Many Relationship">
      <rect x="0" y="0" width="800" height="230" rx="10" fill="#f8fafc"/>
      <!-- Parent Table -->
      <rect x="44" y="34" width="246" height="156" rx="8" fill="#ffffff" stroke="#be123c" stroke-width="2"/>
      <rect x="44" y="34" width="246" height="34" rx="7" fill="#a4373a"/>
      <text x="167" y="56" text-anchor="middle" font-family="Outfit,sans-serif" font-size="13.5" font-weight="700" fill="#ffffff">tblStudents (One Side)</text>
      <rect x="52" y="76" width="230" height="28" rx="4" fill="#fef3c7"/>
      <text x="64" y="95" font-family="IBM Plex Mono,monospace" font-size="12" font-weight="700" fill="#92400e">🔑 RollNo  [PK - AutoNumber]</text>
      <text x="64" y="124" font-family="IBM Plex Mono,monospace" font-size="11.5" fill="#334155">   StudentName  [Short Text]</text>
      <text x="64" y="148" font-family="IBM Plex Mono,monospace" font-size="11.5" fill="#334155">   City  [Short Text]</text>
      <text x="64" y="172" font-family="IBM Plex Mono,monospace" font-size="11.5" fill="#334155">   AdmissionDate  [Date/Time]</text>

      <!-- Relationship Join Line -->
      <line x1="290" y1="90" x2="508" y2="120" stroke="#be123c" stroke-width="3"/>
      <text x="308" y="84" font-family="Outfit,sans-serif" font-size="16" font-weight="800" fill="#be123c">1</text>
      <text x="488" y="114" font-family="Outfit,sans-serif" font-size="20" font-weight="800" fill="#be123c">∞</text>
      <rect x="330" y="138" width="140" height="38" rx="6" fill="#fff1f2" stroke="#be123c"/>
      <text x="400" y="155" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" font-weight="700" fill="#881337">Referential Integrity</text>
      <text x="400" y="169" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="9.5" fill="#475569">No orphan records!</text>

      <!-- Child Table -->
      <rect x="510" y="34" width="246" height="156" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
      <rect x="510" y="34" width="246" height="34" rx="7" fill="#1e40af"/>
      <text x="633" y="56" text-anchor="middle" font-family="Outfit,sans-serif" font-size="13.5" font-weight="700" fill="#ffffff">tblFees (Many Side)</text>
      <text x="528" y="95" font-family="IBM Plex Mono,monospace" font-size="11.5" font-weight="700" fill="#1e3a8a">🔑 FeeID  [PK - AutoNumber]</text>
      <rect x="518" y="106" width="230" height="28" rx="4" fill="#dbeafe"/>
      <text x="528" y="124" font-family="IBM Plex Mono,monospace" font-size="12" font-weight="700" fill="#1d4ed8">   RollNo  [FK - Number]</text>
      <text x="528" y="150" font-family="IBM Plex Mono,monospace" font-size="11.5" fill="#334155">   Month  [Short Text]</text>
      <text x="528" y="174" font-family="IBM Plex Mono,monospace" font-size="11.5" fill="#334155">   Amount  [Currency]</text>

      <text x="400" y="212" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#475569">3 Relationship Types: One-to-One (1:1)  ·  One-to-Many (1:∞, most common)  ·  Many-to-Many (∞:∞ via Junction Table)</text>

      ${hsPin('1', 48, 86, '#d97706')}
      ${hsPin('2', 748, 120, '#2563eb')}
      ${hsPin('3', 400, 105, '#be123c')}
    </svg>`,
    hotspots: [
      { id: '1', label: '1', title: { en: 'Primary Key (PK)', ur: 'پرائمری کی (Primary Key)' }, description: { en: 'Uniquely identifies every record in a table. Cannot contain duplicates and cannot be NULL (empty). Example: RollNo, CNIC.', ur: 'ٹیبل کے ہر ریکارڈ کی منفرد شناخت کرتی ہے۔ یہ کبھی دہرائی نہیں جا سکتی اور خالی (NULL) نہیں ہو سکتی۔' } },
      { id: '2', label: '2', title: { en: 'Foreign Key (FK)', ur: 'فارن کی (Foreign Key)' }, description: { en: 'A field in the child table holding the Primary Key value of the related parent record. Can repeat in a 1-to-Many relationship.', ur: 'دوسرے (Child) ٹیبل کی وہ فیلڈ جو پہلے ٹیبل کی پرائمری کی سے جڑتی ہے۔ ون ٹو مینی تعلق میں یہ دہرائی جا سکتی ہے۔' } },
      { id: '3', label: '3', title: { en: 'Referential Integrity', ur: 'ریفرینشل انٹیگریٹی' }, description: { en: 'Prevents adding a fee record for a RollNo that does not exist in tblStudents, and stops accidentally deleting a student who still has fee records.', ur: 'غلط یا غیر موجود RollNo کے لیے فیس ریکارڈ داخل ہونے سے روکتی ہے تاکہ ڈیٹابیس کا ڈیٹا درست رہے۔' } },
    ],
  },
  {
    id: 'access-report-sections',
    theme: 'access',
    title: {
      en: 'Access Report Design Sections (Topic 5.4)',
      ur: 'ایکسیس رپورٹ ڈیزائن کے 5 اہم حصے (ٹاپک 5.4)',
    },
    caption: {
      en: 'Exact vertical band layout shown inside Report Design View — know where each band prints!',
      ur: 'رپورٹ ڈیزائن ویو میں موجود 5 حصوں کی ترتیب اور ہر حصے کے پرنٹ ہونے کی جگہ۔',
    },
    svg: `<svg class="diagram-svg" viewBox="0 0 800 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Access Report Sections">
      <rect x="30" y="16" width="740" height="218" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
      <rect x="30" y="16" width="740" height="40" rx="7" fill="#a4373a"/>
      <text x="50" y="41" font-family="Outfit,sans-serif" font-size="13" font-weight="700" fill="#ffffff">1. Report Header</text>
      <text x="748" y="41" text-anchor="end" font-family="DM Sans,sans-serif" font-size="11.5" fill="#fecdd3">Prints ONCE at very top of page 1 (Title / Logo)</text>

      <rect x="30" y="58" width="740" height="36" fill="#fef3c7" stroke="#e2e8f0"/>
      <text x="50" y="81" font-family="Outfit,sans-serif" font-size="13" font-weight="700" fill="#92400e">2. Page Header</text>
      <text x="748" y="81" text-anchor="end" font-family="DM Sans,sans-serif" font-size="11.5" fill="#78350f">Repeats at top of EVERY page (Column headings)</text>

      <rect x="30" y="96" width="740" height="58" fill="#f8fafc" stroke="#e2e8f0"/>
      <text x="50" y="122" font-family="Outfit,sans-serif" font-size="13" font-weight="700" fill="#0f172a">3. Detail Section</text>
      <text x="748" y="122" text-anchor="end" font-family="DM Sans,sans-serif" font-size="11.5" fill="#334155">Repeats once for EACH record (RollNo, Name, Fee…)</text>
      <rect x="50" y="132" width="698" height="14" rx="2" fill="#e2e8f0"/>

      <rect x="30" y="156" width="740" height="36" fill="#eff6ff" stroke="#e2e8f0"/>
      <text x="50" y="179" font-family="Outfit,sans-serif" font-size="13" font-weight="700" fill="#1e3a8a">4. Page Footer</text>
      <text x="748" y="179" text-anchor="end" font-family="DM Sans,sans-serif" font-size="11.5" fill="#1e40af">Repeats at bottom of EVERY page (Page 1 of 5, Date)</text>

      <rect x="30" y="194" width="740" height="40" rx="6" fill="#065f46"/>
      <text x="50" y="219" font-family="Outfit,sans-serif" font-size="13" font-weight="700" fill="#ffffff">5. Report Footer</text>
      <text x="748" y="219" text-anchor="end" font-family="DM Sans,sans-serif" font-size="11.5" fill="#d1fae5">Prints ONCE at very end (=Sum([Fee]) Grand Total)</text>

      ${hsPin('1', 210, 36, '#0f172a')}
      ${hsPin('2', 210, 76, '#d97706')}
      ${hsPin('3', 210, 122, '#2563eb')}
      ${hsPin('4', 210, 174, '#2563eb')}
      ${hsPin('5', 210, 214, '#059669')}
    </svg>`,
    hotspots: [
      { id: '1', label: '1', title: { en: 'Report Header', ur: 'رپورٹ ہیڈر' }, description: { en: 'Appears strictly once on page 1—ideal for college logo, report title, and date range.', ur: 'پوری رپورٹ میں صرف ایک بار پہلے صفحے پر آتا ہے—کالج لوگو اور رپورٹ کے عنوان کے لیے۔' } },
      { id: '2', label: '2', title: { en: 'Page Header', ur: 'پیج ہیڈر' }, description: { en: 'Repeats at the top of every printed page, normally holding field column labels.', ur: 'ہر صفحے کے اوپر دہرایا جاتا ہے؛ کالموں کے نام رکھنے کے لیے بہترین ہے۔' } },
      { id: '3', label: '3', title: { en: 'Detail', ur: 'ڈیٹیل سیکشن' }, description: { en: 'Main body repeated automatically for each record returned from the table or query.', ur: 'رپورٹ کا مرکزی حصہ جو ہر ریکارڈ کے لیے خودکار دہرایا جاتا ہے۔' } },
      { id: '4', label: '4', title: { en: 'Page Footer', ur: 'پیج فُٹر' }, description: { en: 'Repeats at the bottom of every page for page numbers (=Page & " of " & Pages) or print date.', ur: 'ہر صفحے کے نیچے آتا ہے؛ صفحہ نمبر یا پرنٹ کی تاریخ دکھانے کے لیے۔' } },
      { id: '5', label: '5', title: { en: 'Report Footer', ur: 'رپورٹ فُٹر' }, description: { en: 'Appears once at the very end of the entire report—ideal for grand totals (=Sum([Amount])).', ur: 'صرف آخری صفحے کے آخر میں ایک بار آتا ہے—گرانڈ ٹوٹل کے لیے استعمال ہوتا ہے۔' } },
    ],
  },
  {
    id: 'access-query-grid',
    theme: 'access',
    title: {
      en: 'Query Design Grid: AND (Same Row) vs OR (Different Rows)',
      ur: 'کیوری ڈیزائن گرڈ: AND (ایک ہی قطار) بمقابلہ OR (الگ قطاریں)',
    },
    caption: {
      en: 'The single most tested Access Query rule in PBTE exams and Practical 57.',
      ur: 'PBTE امتحانات اور پریکٹیکل 57 میں سب سے زیادہ پوچھا جانے والا کیوری اصول۔',
    },
    svg: `<svg class="diagram-svg" viewBox="0 0 800 218" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Access Query AND vs OR Criteria">
      <rect x="0" y="0" width="800" height="218" rx="10" fill="#f8fafc"/>
      <!-- AND grid -->
      <rect x="24" y="24" width="366" height="170" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>
      <rect x="24" y="24" width="366" height="32" rx="7" fill="#059669"/>
      <text x="207" y="45" text-anchor="middle" font-family="Outfit,sans-serif" font-size="13" font-weight="700" fill="#ffffff">AND Logic — SAME Criteria Row</text>
      <text x="38" y="80" font-family="DM Sans,sans-serif" font-size="11" font-weight="700" fill="#475569">Field:</text>
      <text x="130" y="80" font-family="IBM Plex Mono,monospace" font-size="11.5" font-weight="700" fill="#0f172a">City</text>
      <text x="255" y="80" font-family="IBM Plex Mono,monospace" font-size="11.5" font-weight="700" fill="#0f172a">Marks</text>
      <line x1="24" y1="90" x2="390" y2="90" stroke="#cbd5e1"/>
      <rect x="30" y="96" width="354" height="34" rx="4" fill="#ecfdf5"/>
      <text x="38" y="118" font-family="DM Sans,sans-serif" font-size="11" font-weight="700" fill="#065f46">Criteria:</text>
      <text x="130" y="118" font-family="IBM Plex Mono,monospace" font-size="11.5" font-weight="700" fill="#059669">"Lahore"</text>
      <text x="255" y="118" font-family="IBM Plex Mono,monospace" font-size="11.5" font-weight="700" fill="#059669">&gt;=60</text>
      <text x="38" y="152" font-family="DM Sans,sans-serif" font-size="11" fill="#64748b">Or:</text>
      <text x="207" y="180" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" font-weight="600" fill="#065f46">Returns ONLY Lahore students scoring 60 or more</text>

      <!-- OR grid -->
      <rect x="410" y="24" width="366" height="170" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>
      <rect x="410" y="24" width="366" height="32" rx="7" fill="#2563eb"/>
      <text x="593" y="45" text-anchor="middle" font-family="Outfit,sans-serif" font-size="13" font-weight="700" fill="#ffffff">OR Logic — DIFFERENT Rows</text>
      <text x="424" y="80" font-family="DM Sans,sans-serif" font-size="11" font-weight="700" fill="#475569">Field:</text>
      <text x="516" y="80" font-family="IBM Plex Mono,monospace" font-size="11.5" font-weight="700" fill="#0f172a">City</text>
      <text x="641" y="80" font-family="IBM Plex Mono,monospace" font-size="11.5" font-weight="700" fill="#0f172a">Marks</text>
      <line x1="410" y1="90" x2="776" y2="90" stroke="#cbd5e1"/>
      <rect x="416" y="96" width="354" height="28" rx="4" fill="#eff6ff"/>
      <text x="424" y="114" font-family="DM Sans,sans-serif" font-size="11" font-weight="700" fill="#1e3a8a">Criteria:</text>
      <text x="516" y="114" font-family="IBM Plex Mono,monospace" font-size="11.5" font-weight="700" fill="#2563eb">"Lahore"</text>
      <rect x="416" y="130" width="354" height="28" rx="4" fill="#dbeafe"/>
      <text x="424" y="148" font-family="DM Sans,sans-serif" font-size="11" font-weight="700" fill="#1e3a8a">Or:</text>
      <text x="641" y="148" font-family="IBM Plex Mono,monospace" font-size="11.5" font-weight="700" fill="#2563eb">&gt;=60</text>
      <text x="593" y="180" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="10.5" font-weight="600" fill="#1e3a8a">Returns Lahore students OR anyone scoring 60+</text>

      ${hsPin('1', 207, 114, '#059669')}
      ${hsPin('2', 593, 130, '#2563eb')}
    </svg>`,
    hotspots: [
      { id: '1', label: '1', title: { en: 'AND Criteria (Same Row)', ur: 'AND کرائٹیریا (ایک ہی قطار)' }, description: { en: 'BOTH conditions must be true at the same time. Put values side by side on the Criteria row.', ur: 'دونوں شرطوں کا ایک ساتھ پورا ہونا ضروری ہے؛ انہیں Criteria والی ایک ہی قطار میں لکھیں۔' } },
      { id: '2', label: '2', title: { en: 'OR Criteria (Separate Rows)', ur: 'OR کرائٹیریا (الگ قطاریں)' }, description: { en: 'Records appear if EITHER condition is true. Place the second condition on the "Or:" row below.', ur: 'اگر دونوں میں سے کوئی ایک شرط بھی پوری ہو تو ریکارڈ آ جائے گا؛ دوسری شرط نیچے Or والی قطار میں لکھیں۔' } },
    ],
  },
];
