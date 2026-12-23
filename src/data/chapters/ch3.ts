import type { Chapter } from '../../types/syllabus';

export const CHAPTER_3: Chapter = {
  id: 'ch3',
  number: 3,
  theme: 'excel',
  title: {
    en: 'Microsoft Excel 2016',
    ur: 'مائیکروسافٹ ایکسل 2016',
  },
  subtitle: {
    en: 'Spreadsheets, Cell Formatting, Formulas & Functions, Charts & Excel Macros (3.6.1–3.6.10)',
    ur: 'اسپریڈشیٹس، سیل فارمیٹنگ، فارمولے اور فنکشنز، چارٹس اور ایکسل میکروز (3.6.1–3.6.10)',
  },
  practicalRange: 'Practicals 21–45',
  examFocus: {
    en: 'Highest weight in practicals (25 lab exercises!). Know 1,048,576 rows / XFD cols, $, COUNT vs COUNTA, IF/SUMIF/COUNTIF, Charts, and Macros.',
    ur: 'پریکٹیکل میں سب سے زیادہ وزن (25 پریکٹیکلز)۔ 1,048,576 قطاریں، XFD کالم، $ ریفرنس، IF/SUMIF/COUNTIF، چارٹس اور میکروز لازمی یاد کریں۔',
  },
  topics: [
    {
      id: 't3-1',
      chapterId: 'ch3',
      number: '3.1',
      title: { en: 'General Features of Spreadsheets', ur: 'اسپریڈشیٹس کی عمومی خصوصیات' },
      summary: {
        en: 'Rows (1,048,576), Columns (16,384 / XFD), Cells, Worksheets, Workbooks, Formulas & Functions, Editing & Formatting, and Screen Layouts.',
        ur: 'قطاریں (1,048,576)، کالم (16,384 / XFD)، سیلز، ورک شیٹس، ورک بکس، فارمولے اور فنکشنز، ایڈیٹنگ/فارمیٹنگ اور اسکرین لے آؤٹس۔',
      },
      officialPoints: [
        'Rows (1,048,576) & Columns (16,384 / A–XFD)',
        'Cell & Active Cell Address',
        'Worksheets & Workbooks (.xlsx)',
        'Functions & Formulas',
        'Editing & Formatting',
        'Screen Layouts (Normal, Page Layout, Page Break Preview)',
      ],
      diagramIds: ['excel-window'],
      sections: [
        {
          outlineCode: '3.1',
          title: { en: 'Core Spreadsheet Concepts', ur: 'اسپریڈشیٹ کے بنیادی تصورات' },
          points: [
            { heading: { en: 'Rows & Columns', ur: 'قطاریں اور کالمز' }, body: { en: 'Rows run horizontally numbered 1 to 1,048,576. Columns run vertically lettered A to XFD (16,384 columns total).', ur: 'قطاریں افقی ہوتی ہیں (1 تا 1,048,576) اور کالم عمودی ہوتے ہیں (A تا XFD کل 16,384 کالم)۔' }, code: '1,048,576 × 16,384' },
            { heading: { en: 'Cell & Cell Address', ur: 'سیل اور سیل ایڈریس' }, body: { en: 'Intersection of a column and row. Named Column + Row (e.g., D2). Active Cell has a thick green border and its address appears in the Name Box.', ur: 'کالم اور قطار کے ملنے کی جگہ سیل ہے (جیسے D2)۔ فعال سیل پر سبز موٹا بارڈر ہوتا ہے اور اس کا پتہ Name Box میں دکھتا ہے۔' } },
            { heading: { en: 'Worksheet vs Workbook', ur: 'ورک شیٹ بمقابلہ ورک بک' }, body: { en: 'A Worksheet is one single tab/grid (Sheet1). A Workbook is the entire Excel file (.xlsx) holding one or more worksheets.', ur: 'ورک شیٹ ایک صفحہ (Sheet1) ہے جبکہ ورک بک پوری ایکسل فائل (.xlsx) ہے جس میں کئی شیٹس ہوتی ہیں۔' } },
            { heading: { en: 'Formulas, Functions & Screen Layouts', ur: 'فارمولے، فنکشنز اور ویوز' }, body: { en: 'Every formula/function begins with =. Screen Layouts: Normal (default), Page Layout (shows headers/footers & pages), and Page Break Preview (blue dashed lines showing print boundaries).', ur: 'ہر فارمولا = سے شروع ہوتا ہے۔ ویوز: Normal، Page Layout اور Page Break Preview۔' } },
          ],
        },
      ],
      keyPoints: [
        { en: 'Excel 2016 limits: 1,048,576 rows and 16,384 columns (last column: XFD).', ur: 'ایکسل 2016 کی حد: 1,048,576 قطاریں اور 16,384 کالم (آخری کالم: XFD)۔' },
        { en: 'Worksheet = single page; Workbook = whole .xlsx file.', ur: 'ورک شیٹ ایک صفحہ ہے اور ورک بک پوری .xlsx فائل۔' },
      ],
      shortQAs: [
        { id: 'sq31-1', outlineRef: '3.1', marks: 2, question: { en: 'How many rows and columns are in an Excel 2016 worksheet?', ur: 'ایکسل 2016 کی ورک شیٹ میں کتنی قطاریں اور کالم ہوتے ہیں؟' }, answer: { en: 'Excel 2016 has 1,048,576 rows (numbered 1 to 1,048,576) and 16,384 columns (lettered A through XFD).', ur: 'ایکسل 2016 میں 1,048,576 قطاریں اور 16,384 کالم (A سے XFD تک) ہوتے ہیں۔' } },
        { id: 'sq31-2', outlineRef: '3.1', marks: 3, question: { en: 'Differentiate between Worksheet and Workbook.', ur: 'ورک شیٹ اور ورک بک میں کیا فرق ہے؟' }, answer: { en: 'A Worksheet is a single spreadsheet grid page (e.g., Sheet1). A Workbook is the complete saved Excel file (.xlsx) that acts like a binder holding multiple worksheets together.', ur: 'ورک شیٹ ایک سنگل گرڈ صفحہ ہے (جیسے Sheet1) جبکہ ورک بک پوری محفوظ شدہ ایکسل فائل (.xlsx) ہے جس میں کئی ورک شیٹس ہو سکتی ہیں۔' } },
        { id: 'sq31-3', outlineRef: '3.1', marks: 2, question: { en: 'Name the three screen layouts (views) in Excel 2016.', ur: 'ایکسل 2016 کے تین اسکرین لے آؤٹس (ویوز) لکھیں۔' }, answer: { en: '(1) Normal View (default), (2) Page Layout View, and (3) Page Break Preview.', ur: '(1) Normal، (2) Page Layout اور (3) Page Break Preview۔' } },
      ],
      longQAs: [
        {
          id: 'lq31-1',
          marks: 10,
          question: { en: 'Draw a labelled diagram of the Excel 2016 window and explain the general features of spreadsheets.', ur: 'ایکسل 2016 ونڈو کا لیبل شدہ ڈایاگرام بنائیں اور اسپریڈشیٹس کی عمومی خصوصیات بیان کریں۔' },
          intro: { en: 'A spreadsheet program organizes numerical and textual data in rows and columns so formulas can automatically recalculate totals, percentages, and charts.', ur: 'اسپریڈشیٹ پروگرام ڈیٹا کو قطاروں اور کالموں میں رکھتا ہے تاکہ فارمولے خودکار حساب کتاب اور چارٹس تیار کر سکیں۔' },
          diagramId: 'excel-window',
          sections: [
            {
              heading: { en: 'Key Window Parts & Spreadsheet Features', ur: 'اہم حصے اور خصوصیات' },
              points: [
                { en: 'Name Box & Formula Bar: Displays active cell address (D2) and actual stored formula (=SUM(B2:C2)).', ur: 'نیم باکس فعال سیل کا پتہ اور فارمولا بار اصل فارمولا دکھاتا ہے۔' },
                { en: 'Grid Capacity: 1,048,576 rows × 16,384 columns (A–XFD) per worksheet inside a multi-sheet workbook.', ur: 'ہر ورک شیٹ میں 1,048,576 قطاریں اور 16,384 کالم ہوتے ہیں۔' },
                { en: 'Formulas, Functions & Fill Handle: Automatic recalculation whenever input numbers change.', ur: 'فارمولے اور فل ہینڈل نمبر بدلتے ہی نتیجہ خودکار اپ ڈیٹ کر دیتے ہیں۔' },
                { en: 'Editing, Formatting & 3 Screen Views: Normal, Page Layout, and Page Break Preview.', ur: 'ایڈیٹنگ، فارمیٹنگ اور 3 اسکرین ویوز دستیاب ہوتے ہیں۔' },
              ],
            },
          ],
          conclusion: { en: 'MS Excel 2016 transforms manual ledgers into accurate, dynamic electronic workbooks.', ur: 'MS Excel 2016 دستی حساب کتاب کو درست اور خودکار الیکٹرانک ورک بکس میں بدل دیتا ہے۔' },
          markingGuide: [
            { part: 'Introduction', marks: 1 },
            { part: 'Labelled Excel window diagram', marks: 3 },
            { part: 'Explanation of rows, cols, cell, worksheet/workbook & features', marks: 5 },
            { part: 'Conclusion', marks: 1 },
          ],
        },
      ],
      mcqs: [
        { id: 'm31-1', difficulty: 'Easy', question: { en: 'What is the last column label in Excel 2016?', ur: 'ایکسل 2016 کا آخری کالم لیبل کیا ہے؟' }, options: ['ZZ', 'IV', 'XFD', 'ABC'], correctIndex: 2, explanation: { en: 'Excel 2007+ has 16,384 columns ending at XFD. (Excel 2003 ended at IV).', ur: 'ایکسل 2016 کا آخری کالم XFD ہے (16,384 کالم)۔' } },
        { id: 'm31-2', difficulty: 'Medium', question: { en: 'Which bar shows the actual formula stored in the active cell?', ur: 'کون سی بار ایکٹو سیل کا اصل فارمولا دکھاتی ہے؟' }, options: ['Title Bar', 'Formula Bar', 'Status Bar', 'Name Box'], correctIndex: 1, explanation: { en: 'The Formula Bar displays =SUM(...), while the cell shows the calculated number.', ur: 'فارمولا بار اصل فارمولا دکھاتی ہے۔' } },
        { id: 'm31-3', difficulty: 'Easy', question: { en: 'Total number of rows in one Excel 2016 worksheet is:', ur: 'ایکسل 2016 کی ایک ورک شیٹ میں کل کتنی قطاریں ہوتی ہیں؟' }, options: ['1,048,576', '65,536', '16,384', '100,000'], correctIndex: 0, explanation: { en: '1,048,576 rows per sheet in Excel 2016.', ur: 'ایکسل 2016 میں 1,048,576 قطاریں ہوتی ہیں۔' } },
        { id: 'm31-4', difficulty: 'Easy', question: { en: 'A collection of worksheets saved in one .xlsx file is called a:', ur: 'ایک .xlsx فائل میں محفوظ متعدد ورک شیٹس کا مجموعہ کیا کہلاتا ہے؟' }, options: ['Slide Deck', 'Database', 'Document', 'Workbook'], correctIndex: 3, explanation: { en: 'An Excel file is a Workbook containing sheets.', ur: 'ایکسل کی مکمل فائل کو Workbook کہتے ہیں۔' } },
      ],
    },
    {
      id: 't3-2',
      chapterId: 'ch3',
      number: '3.2',
      title: { en: 'Working with Excel', ur: 'ایکسل کے ساتھ کام کرنا' },
      summary: {
        en: 'Creating/opening workbooks, entering and editing data, deleting vs clearing cell contents, entering dates, and Cut/Copy/Paste.',
        ur: 'ورک بک بنانا/کھولنا، ڈیٹا درج اور ایڈٹ کرنا، ڈیلیٹ بمقابلہ کلیئر، تاریخیں داخل کرنا اور کٹ/کاپی/پیسٹ۔',
      },
      officialPoints: [
        'Creating a New Workbook',
        'Opening an Existing Workbook',
        'Entering Basic Data (text left-aligned, numbers right-aligned)',
        'Editing Data (F2 / Formula Bar)',
        'Deleting vs Clearing Cell Contents',
        'Entering Dates (Ctrl+;)',
        'Cutting, Copying & Pasting Data',
      ],
      diagramIds: ['excel-window'],
      sections: [
        {
          outlineCode: '3.2',
          title: { en: 'Essential Data Entry & Editing in Excel', ur: 'ایکسل میں ڈیٹا انٹری اور ایڈیٹنگ' },
          points: [
            { heading: { en: 'Create, Open & Align Rules', ur: 'بنانا، کھولنا اور ڈیفالٹ الائنمنٹ' }, body: { en: 'Ctrl+N creates a blank workbook; Ctrl+O opens an existing one. By default, Excel aligns TEXT on the LEFT and NUMBERS/DATES on the RIGHT inside a cell.', ur: 'ڈیفالٹ طور پر ایکسل ٹیکسٹ کو بائیں (LEFT) اور نمبرز/تاریخوں کو دائیں (RIGHT) الائن کرتا ہے۔' } },
            { heading: { en: 'Edit Existing Cell (F2)', ur: 'موجودہ سیل میں ترمیم (F2)' }, body: { en: 'Typing directly overwrites the entire cell. To edit without overwriting, double-click the cell, click the Formula Bar, or press F2.', ur: 'پورا سیل مٹائے بغیر ترمیم کے لیے ڈبل کلک کریں، فارمولا بار استعمال کریں یا F2 دبائیں۔' }, code: 'F2' },
            { heading: { en: 'Clear vs Delete Cells', ur: 'Clear بمقابلہ Delete سیلز' }, body: { en: 'Pressing Delete key (or Clear Contents) empties the value inside the cell while leaving borders/colors and cell positions untouched. Clear All removes value + formatting + comments. Delete Cells physically removes the box and shifts neighboring cells Left or Up!', ur: 'Delete کی صرف سیل کی قدر خالی کرتی ہے (بارڈر/رنگ محفوظ رہتے ہیں)۔ Delete Cells کمانڈ سیل کو مکمل ہٹا کر ساتھ والے سیلز کو بائیں یا اوپر کھسکا دیتی ہے۔' } },
            { heading: { en: 'Dates & Cut/Copy/Paste', ur: 'تاریخیں اور کٹ/کاپی/پیسٹ' }, body: { en: 'Excel stores dates as serial numbers so you can subtract dates (e.g., age/days due). Press Ctrl+; to enter today’s static date. Moving ants border appears on Cut (Ctrl+X)/Copy (Ctrl+C); press Esc to cancel.', ur: 'آج کی تاریخ کے لیے Ctrl+; دبائیں۔ ایکسل تاریخوں کو سیریل نمبر سمجھ کر جمع/تفریق کر سکتا ہے۔' }, code: 'Ctrl + ;' },
          ],
        },
      ],
      keyPoints: [
        { en: 'F2 edits the active cell; Ctrl+; inserts today’s date; Ctrl+Shift+; inserts current time.', ur: 'F2 ایڈٹ کرنے، Ctrl+; تاریخ اور Ctrl+Shift+; موجودہ وقت ڈالنے کے لیے ہے۔' },
        { en: 'Delete key clears content only; Home → Delete physically shifts cells.', ur: 'Delete کی صرف ڈیٹا خالی کرتی ہے؛ Delete Cells کمانڈ سیل کو ہٹا کر دوسروں کو کھسکا دیتی ہے۔' },
      ],
      shortQAs: [
        { id: 'sq32-1', outlineRef: '3.2', marks: 3, question: { en: 'What is the difference between Clearing a cell and Deleting a cell in Excel?', ur: 'ایکسل میں سیل Clear کرنے اور Delete کرنے میں کیا فرق ہے؟' }, answer: { en: 'Clearing (Delete key or Home → Clear) removes contents/formats while keeping the empty cell in place so neighbors stay put. Deleting (Home → Delete Cells) physically removes the cell and shifts neighboring cells left or up.', ur: 'Clear صرف اندر کا ڈیٹا/فارمیٹ صاف کرتا ہے اور سیل اپنی جگہ خالی رہتا ہے۔ Delete Cells سیل کو مکمل نکال دیتا ہے اور باقی سیلز بائیں یا اوپر کھسک جاتے ہیں۔' } },
        { id: 'sq32-2', outlineRef: '3.2', marks: 2, question: { en: 'How do you edit an Excel cell without overwriting its existing data?', ur: 'پہلے سے موجود ڈیٹا مٹائے بغیر سیل کو کیسے ایڈٹ کریں؟' }, answer: { en: 'Select the cell and press F2 (or double-click the cell, or click inside the Formula Bar) to place the cursor inside the text.', ur: 'سیل منتخب کر کے F2 دبائیں (یا ڈبل کلک کریں یا فارمولا بار میں کلک کریں)۔' }, shortcut: 'F2' },
        { id: 'sq32-3', outlineRef: '3.2', marks: 2, question: { en: 'What is the default alignment of text and numbers inside an Excel cell?', ur: 'ایکسل سیل میں ٹیکسٹ اور نمبرز کی ڈیفالٹ الائنمنٹ کیا ہوتی ہے؟' }, answer: { en: 'Text is left-aligned by default; Numbers and Dates are right-aligned by default.', ur: 'ٹیکسٹ بائیں (Left) اور نمبرز و تاریخیں دائیں (Right) الائن ہوتے ہیں۔' } },
      ],
      longQAs: [
        {
          id: 'lq32-1',
          marks: 10,
          question: { en: 'Explain entering, editing, clearing, deleting, entering dates, and moving/copying data in MS Excel 2016.', ur: 'ایکسل 2016 میں ڈیٹا داخل کرنے، ایڈٹ، کلیئر، ڈیلیٹ، تاریخ درج کرنے اور کٹ/کاپی/پیسٹ کی وضاحت کریں۔' },
          intro: { en: 'Accurate data entry and careful editing prevent broken formulas and shifted columns when building spreadsheets.', ur: 'درست ڈیٹا انٹری اور احتیاط سے ایڈیٹنگ کی بدولت فارمولے خراب ہونے اور کالم بگڑنے سے بچتے ہیں۔' },
          sections: [
            {
              heading: { en: 'Data Entry & Date Handling', ur: 'ڈیٹا انٹری اور تاریخیں' },
              points: [
                { en: 'Type data and press Enter (moves down) or Tab (moves right). Numbers align right; text aligns left.', ur: 'Enter سے نیچے اور Tab سے دائیں سیل میں جاتے ہیں۔' },
                { en: 'Dates stored as serial numbers allow date math (e.g., =B2-A2 for days elapsed). Ctrl+; enters today’s date.', ur: 'تاریخوں پر حساب ممکن ہے؛ آج کی تاریخ Ctrl+; سے آتی ہے۔' },
              ],
            },
            {
              heading: { en: 'Editing, Clear vs Delete & Clipboard', ur: 'ایڈیٹنگ، کلیئر بمقابلہ ڈیلیٹ اور کلپ بورڈ' },
              points: [
                { en: 'Press F2, double-click, or use Formula Bar to edit text inside a cell.', ur: 'F2 یا فارمولا بار سے ترمیم کریں۔' },
                { en: 'Clear removes contents/formatting without shifting; Delete Cells removes cells and shifts neighbors.', ur: 'Clear صرف خالی کرتا ہے جبکہ Delete Cells سیل ہٹا کر باقیوں کو کھسکا دیتا ہے۔' },
                { en: 'Cut (Ctrl+X) moves cells; Copy (Ctrl+C) duplicates cells with Paste (Ctrl+V); Esc cancels moving dashed border.', ur: 'Cut، Copy اور Paste سے ڈیٹا منتقل یا نقل کیا جاتا ہے۔' },
              ],
            },
          ],
          conclusion: { en: 'Clean cell entry habits ensure formulas, sorting, and charts work reliably across large Excel datasets.', ur: 'صاف ڈیٹا انٹری سے فارمولے، سارٹنگ اور چارٹس بغیر غلطی کے کام کرتے ہیں۔' },
          markingGuide: [
            { part: 'Introduction & create/open', marks: 1.5 },
            { part: 'Data entry, alignment & dates', marks: 2.5 },
            { part: 'Editing (F2) & Clear vs Delete', marks: 3 },
            { part: 'Cut/Copy/Paste & conclusion', marks: 3 },
          ],
        },
      ],
      mcqs: [
        { id: 'm32-1', difficulty: 'Easy', question: { en: 'Which key puts the active Excel cell into edit mode?', ur: 'کون سی کی ایکٹو ایکسل سیل کو ایڈٹ موڈ میں لاتی ہے؟' }, options: ['F1', 'F2', 'F4', 'F8'], correctIndex: 1, explanation: { en: 'F2 edits inside the active cell without erasing existing content.', ur: 'F2 سے سیل ایڈٹ موڈ میں کھلتا ہے۔' } },
        { id: 'm32-2', difficulty: 'Medium', question: { en: 'Which shortcut inserts today’s static date in Excel?', ur: 'ایکسل میں آج کی تاریخ درج کرنے کی شارٹ کٹ کی کیا ہے؟' }, options: ['Ctrl + D', 'Alt + D', 'Ctrl + ;', 'Ctrl + :'], correctIndex: 2, explanation: { en: 'Ctrl+; inserts date; Ctrl+Shift+; inserts time.', ur: 'Ctrl+; سے آج کی تاریخ درج ہوتی ہے۔' } },
        { id: 'm32-3', difficulty: 'Easy', question: { en: 'By default, numbers entered in Excel align to the:', ur: 'ڈیفالٹ طور پر ایکسل میں نمبرز کس طرف الائن ہوتے ہیں؟' }, options: ['Right', 'Left', 'Center', 'Justify'], correctIndex: 0, explanation: { en: 'Text aligns left; numbers/dates align right.', ur: 'نمبرز دائیں طرف الائن ہوتے ہیں۔' } },
        { id: 'm32-4', difficulty: 'Medium', question: { en: 'To remove cell content ONLY without shifting neighboring cells, press:', ur: 'ساتھ والے سیلز کھسکائے بغیر صرف ڈیٹا صاف کرنے کے لیے کیا دبائیں؟' }, options: ['Home → Delete Cells', 'Ctrl + Minus', 'Right-click → Delete', 'Delete key'], correctIndex: 3, explanation: { en: 'Delete key executes Clear Contents only.', ur: 'Delete کی صرف سیل کا ڈیٹا صاف کرتی ہے۔' } },
      ],
    },
    {
      id: 't3-3',
      chapterId: 'ch3',
      number: '3.3',
      title: { en: 'Formatting Cells and Worksheets', ur: 'سیلز اور ورک شیٹس کی فارمیٹنگ' },
      summary: {
        en: 'Inserting/deleting cells, rows & columns, Merge & Center, Format Painter, Headers & Footers, renaming/adding worksheets, Zoom (10%–400%), and Fill Handle.',
        ur: 'سیلز/قطاریں/کالم شامل اور حذف کرنا، مرج اینڈ سینٹر، فارمیٹ پینٹر، ہیڈر/فُٹر، ورک شیٹ کا نام بدلنا/شامل کرنا، زوم اور فل ہینڈل۔',
      },
      officialPoints: [
        'Inserting & Deleting Cells, Rows & Columns',
        'Merging Cells (Merge & Center)',
        'Using Format Painter',
        'Headers & Footers in Worksheets',
        'Renaming & Adding Worksheets',
        'Zoom (10%–400%) & Fill Handle',
      ],
      diagramIds: ['excel-window'],
      sections: [
        {
          outlineCode: '3.3',
          title: { en: 'Styling Cells & Managing Worksheets', ur: 'سیل اسٹائلنگ اور ورک شیٹ مینجمنٹ' },
          points: [
            { heading: { en: 'Insert / Delete Rows & Columns', ur: 'قطاریں اور کالم شامل/حذف کرنا' }, body: { en: 'Right-click any row/column header → Insert or Delete. Shortcut: Ctrl++ inserts, Ctrl+- deletes.', ur: 'رو یا کالم ہیڈر پر رائیٹ کلک کر کے Insert یا Delete کریں۔ شارٹ کٹ: Ctrl++ اور Ctrl+-۔' } },
            { heading: { en: 'Merge & Center + Wrap Text', ur: 'مرج اینڈ سینٹر اور ریپ ٹیکسٹ' }, body: { en: 'Merge & Center combines selected cells into one centered banner heading (e.g., A1:E1). Wrap Text stacks long headings across multiple lines inside one cell.', ur: 'Merge & Center متعدد سیلز کو ملا کر عنوان بیچ میں رکھتا ہے اور Wrap Text لمبے متن کو ایک ہی سیل میں اگلی لائن پر موڑ دیتا ہے۔' } },
            { heading: { en: 'Format Painter & Number Formats', ur: 'فارمیٹ پینٹر اور نمبر فارمیٹس' }, body: { en: 'Copy fonts, borders, shading, AND number formats (Currency Rs., Percentage %, Date) from one cell to others.', ur: 'فونٹ، بارڈر، رنگ اور نمبر فارمیٹ (کرنسی، فیصد، تاریخ) ایک سیل سے دوسرے میں کاپی کریں۔' } },
            { heading: { en: 'Headers, Footers, Sheets & Zoom', ur: 'ہیڈر/فُٹر، شیٹس اور زوم' }, body: { en: 'Insert → Header & Footer switches to Page Layout view to print titles/page numbers. Double-click sheet tab to rename; click + to add a new sheet. Excel Zoom spans 10% to 400%.', ur: 'Insert → Header & Footer سے ہیڈر/فُٹر لگائیں۔ شیٹ ٹیب پر ڈبل کلک کر کے نام بدلیں اور + سے نئی شیٹ بنائیں۔ ایکسل زوم: 10% تا 400%۔' } },
            { heading: { en: 'Fill Handle (AutoFill)', ur: 'فل ہینڈل (آٹو فل)' }, body: { en: 'Drag the small green bottom-right square to copy formulas or extend patterns (1, 2 → 3, 4; Jan → Feb, Mar; Mon → Tue, Wed).', ur: 'سیل کے نیچے دائیں کونے کے چھوٹے مربع کو کھینچ کر فارمولے کاپی کریں یا سیریز (Jan، Feb / 1، 2، 3) خودکار بنائیں۔' } },
          ],
        },
      ],
      keyPoints: [
        { en: 'Excel Zoom ranges from 10% to 400% (Word is 10% to 500%).', ur: 'ایکسل میں زوم 10% سے 400% تک ہوتا ہے (ورڈ میں 500%)۔' },
        { en: 'Drag Fill Handle on Jan or Monday to auto-generate remaining months/days.', ur: 'Jan یا Monday پر فل ہینڈل کھینچ کر باقی مہینے/دن خودکار آ جاتے ہیں۔' },
      ],
      shortQAs: [
        { id: 'sq33-1', outlineRef: '3.3', marks: 3, question: { en: 'What is the Fill Handle in Excel? Give two uses.', ur: 'ایکسل میں فل ہینڈل کیا ہے؟ دو استعمالات لکھیں۔' }, answer: { en: 'The Fill Handle is the tiny square at the bottom-right corner of the active cell. Uses: (1) Dragging down to copy formulas across rows. (2) Auto-generating series such as 1, 2, 3, Jan–Dec, or Mon–Sun.', ur: 'فل ہینڈل ایکٹو سیل کے نیچے دائیں کونے کا چھوٹا مربع ہے۔ استعمالات: (1) فارمولے باقی قطاروں میں کاپی کرنا اور (2) سیریز (1, 2, 3 یا Jan–Dec) خودکار بنانا۔' } },
        { id: 'sq33-2', outlineRef: '3.3', marks: 2, question: { en: 'What is the difference between Merge & Center and Wrap Text?', ur: 'Merge & Center اور Wrap Text میں کیا فرق ہے؟' }, answer: { en: 'Merge & Center joins multiple cells into one wide cell for titles. Wrap Text keeps text inside a single cell by breaking long lines vertically onto multiple lines.', ur: 'Merge & Center کئی سیلز کو جوڑ کر ایک بناتا ہے جبکہ Wrap Text لمبی تحریر کو اسی ایک سیل میں کئی لائنوں پر دکھاتا ہے۔' } },
        { id: 'sq33-3', outlineRef: '3.3', marks: 2, question: { en: 'How do you rename and add a new worksheet in Excel 2016?', ur: 'ایکسل 2016 میں ورک شیٹ کا نام کیسے بدلتے اور نئی شیٹ کیسے شامل کرتے ہیں؟' }, answer: { en: 'Double-click the sheet tab name (or right-click → Rename) to rename it. Click the plus (+) button beside the sheet tabs (or Shift+F11) to add a new worksheet.', ur: 'نام بدلنے کے لیے شیٹ ٹیب پر ڈبل کلک کریں؛ نئی شیٹ شامل کرنے کے لیے + بٹن (یا Shift+F11) دبائیں۔' }, shortcut: 'Shift + F11' },
      ],
      longQAs: [
        {
          id: 'lq33-1',
          marks: 10,
          question: { en: 'Describe cell and worksheet formatting tools in MS Excel 2016 with practical examples.', ur: 'عملی مثالوں کے ساتھ ایکسل 2016 میں سیل اور ورک شیٹ فارمیٹنگ ٹولز بیان کریں۔' },
          intro: { en: 'Raw spreadsheet tables are hard to read and print. Cell and worksheet formatting makes financial reports and marksheets clear, accurate, and print-ready.', ur: 'سادہ اسپریڈشیٹس پڑھنے میں مشکل ہوتی ہیں؛ فارمیٹنگ کے ذریعے انہیں صاف، درست اور پرنٹ کے قابل بنایا جاتا ہے۔' },
          sections: [
            {
              heading: { en: 'Cell Structure & Styling', ur: 'سیل ساخت اور اسٹائلنگ' },
              points: [
                { en: 'Insert/Delete rows & columns (Ctrl++ / Ctrl+-); Merge & Center for report banners; Wrap Text for narrow headers.', ur: 'قطاریں/کالم شامل اور حذف کرنا، مرج اینڈ سینٹر اور ریپ ٹیکسٹ۔' },
                { en: 'Format Painter copies fonts, borders, fill colors, and number formats (Currency, %, Date).', ur: 'فارمیٹ پینٹر سے تمام اسٹائل اور نمبر فارمیٹس کاپی ہوتے ہیں۔' },
                { en: 'Fill Handle generates sequential lists and copies formulas instantly.', ur: 'فل ہینڈل سے سیریز اور فارمولے فوری تیار ہوتے ہیں۔' },
              ],
            },
            {
              heading: { en: 'Worksheet Controls', ur: 'ورک شیٹ کنٹرولز' },
              points: [
                { en: 'Rename sheets meaningfully (e.g., Jan_Fees), add sheets (+ / Shift+F11), insert Headers & Footers for printing, and adjust Zoom (10%–400%).', ur: 'شیٹس کو بامعنی نام دینا، نئی شیٹ شامل کرنا، ہیڈر/فُٹر لگانا اور زوم (10% تا 400%)۔' },
              ],
            },
          ],
          conclusion: { en: 'Clean formatting prevents misreading numbers and prepares spreadsheets for professional PDF or paper distribution.', ur: 'معیاری فارمیٹنگ نمبرز کی غلط تشریح روکتی ہے اور رپورٹ کو پیشہ ورانہ بناتی ہے۔' },
          markingGuide: [
            { part: 'Introduction', marks: 1 },
            { part: 'Insert/Delete, Merge, Wrap, Painter', marks: 4 },
            { part: 'Fill Handle + Worksheet management', marks: 4 },
            { part: 'Conclusion', marks: 1 },
          ],
        },
      ],
      mcqs: [
        { id: 'm33-1', difficulty: 'Easy', question: { en: 'What is the maximum Zoom percentage in Excel 2016?', ur: 'ایکسل 2016 میں زیادہ سے زیادہ زوم کتنا ہے؟' }, options: ['200%', '400%', '500%', '300%'], correctIndex: 1, explanation: { en: 'Excel Zoom ranges 10%–400% (Word is 10%–500%).', ur: 'ایکسل میں زیادہ سے زیادہ زوم 400% ہے۔' } },
        { id: 'm33-2', difficulty: 'Medium', question: { en: 'Which shortcut inserts a new worksheet in Excel 2016?', ur: 'ایکسل 2016 میں نئی ورک شیٹ شامل کرنے کی شارٹ کٹ کی کیا ہے؟' }, options: ['Shift + F11', 'Ctrl + N', 'Alt + F8', 'Ctrl + F11'], correctIndex: 0, explanation: { en: 'Shift+F11 inserts a new worksheet tab inside the current workbook.', ur: 'Shift+F11 سے نئی ورک شیٹ شامل ہوتی ہے۔' } },
        { id: 'm33-3', difficulty: 'Easy', question: { en: 'Dragging the bottom-right corner square of a cell holding "Jan" creates Feb, Mar, Apr using:', ur: '"Jan" والے سیل کے نیچے دائیں کونے کو کھینچ کر Feb، Mar بنانا کیا کہلاتا ہے؟' }, options: ['Format Painter', 'Merge Cells', 'Fill Handle', 'AutoSum'], correctIndex: 2, explanation: { en: 'Fill Handle extends built-in lists and copies formulas.', ur: 'فل ہینڈل سیریز کو خودکار آگے بڑھاتا ہے۔' } },
        { id: 'm33-4', difficulty: 'Medium', question: { en: 'Long text inside one cell stacks onto multiple lines when you turn on:', ur: 'ایک ہی سیل میں لمبا متن کئی لائنوں پر کس آپشن سے آتا ہے؟' }, options: ['Shrink to Fit', 'Sort A–Z', 'Flash Fill', 'Wrap Text'], correctIndex: 3, explanation: { en: 'Wrap Text expands row height automatically so all lines stay visible.', ur: 'Wrap Text متن کو اسی سیل میں نیچے موڑ دیتا ہے۔' } },
      ],
    },
    {
      id: 't3-4',
      chapterId: 'ch3',
      number: '3.4',
      title: { en: 'Using Formulas and Functions', ur: 'فارمولے اور فنکشنز کا استعمال' },
      summary: {
        en: 'Operators, precedence, cell references (Relative/Absolute/Mixed), and ALL official PBTE functions: SUM, AVERAGE, MIN, MAX, COUNT, COUNTA, COUNTBLANK, IF, AND, OR, SUMIF, COUNTIF, LEFT, RIGHT, MID, TRIM, UPPER, LOWER, CONCATENATE.',
        ur: 'آپریٹرز، ترتیب، سیل ریفرنسز (ریلیٹیو/ایبسولوٹ/مکسڈ) اور تمام آفیشل PBTE فنکشنز: SUM، AVERAGE، MIN، MAX، COUNT، COUNTA، COUNTBLANK، IF، AND، OR، SUMIF، COUNTIF اور ٹیکسٹ فنکشنز۔',
      },
      officialPoints: [
        'Operators & Order of Precedence (PEMDAS)',
        'Relative (A1), Absolute ($A$1) & Mixed ($A1 / A$1)',
        'SUM, AVERAGE, MIN, MAX',
        'COUNT, COUNTA, COUNTBLANK',
        'IF, AND, OR',
        'SUMIF, COUNTIF',
        'LEFT, RIGHT, MID, TRIM, UPPER, LOWER, CONCATENATE',
      ],
      diagramIds: ['excel-refs'],
      sections: [
        {
          outlineCode: '3.4',
          title: { en: 'Operators, Order & Reference Types', ur: 'آپریٹرز، ترتیب اور ریفرنس کی اقسام' },
          points: [
            { heading: { en: 'Arithmetic Operators & Precedence', ur: 'حسابی آپریٹرز اور ترجیح' }, body: { en: 'Every formula starts with =. Order: Brackets ( ) → Exponent ^ → Multiply * & Divide / → Add + & Subtract −. So =2+3*4 gives 14 (NOT 20).', ur: 'ہر فارمولا = سے شروع ہوتا ہے۔ ترجیح: بریکٹ () ← قوت ^ ← ضرب/تقسیم * / ← جمع/تفریق + −۔ اس لیے =2+3*4 کا جواب 14 ہے (20 نہیں)۔' }, code: '= (2+3)*4  →  20' },
            { heading: { en: 'Relative, Absolute & Mixed (Press F4)', ur: 'ریلیٹیو، ایبسولوٹ اور مکسڈ ریفرنس (F4)' }, body: { en: 'Relative (A1) shifts on copy. Absolute ($A$1) stays completely locked (ideal for GST/Tax rate or fixed Total Marks). Mixed ($A1 or A$1) locks only column or only row.', ur: 'A1 کاپی کرنے پر بدلتا ہے، $A$1 مکمل لاک رہتا ہے (جیسے فکس ٹیکس ریٹ) اور $A1 یا A$1 آدھا لاک ہوتا ہے۔ $ لگانے کی کی F4 ہے۔' }, code: 'F4: A1 → $A$1 → A$1 → $A1' },
          ],
        },
        {
          outlineCode: '3.4',
          title: { en: 'Complete Official PBTE Functions Table (Memorize!)', ur: 'تمام آفیشل PBTE فنکشنز (لازمی یاد کریں!)' },
          points: [
            { heading: { en: 'Math & Statistical', ur: 'حسابی اور شماریاتی' }, body: { en: 'SUM(A1:A5) adds numbers; AVERAGE(A1:A5) finds mean; MIN finds smallest; MAX finds largest.', ur: 'SUM جمع، AVERAGE اوسط، MIN سب سے کم اور MAX سب سے زیادہ قدر نکالتا ہے۔' }, code: '=SUM(B2:B6)  =AVERAGE(B2:B6)' },
            { heading: { en: 'Counting Functions (Key Exam Trap!)', ur: 'گننے والے فنکشنز (اہم فرق!)' }, body: { en: 'COUNT counts ONLY numeric cells. COUNTA counts ALL non-empty cells (text + numbers). COUNTBLANK counts ONLY empty cells.', ur: 'COUNT صرف نمبرز گنتا ہے، COUNTA تمام بھرے ہوئے سیلز (ٹیکسٹ+نمبر) گنتا ہے اور COUNTBLANK صرف خالی سیلز گنتا ہے۔' }, code: '=COUNT(A1:A10)  =COUNTA(A1:A10)' },
            { heading: { en: 'Logical Functions', ur: 'منطقی فنکشنز (IF, AND, OR)' }, body: { en: 'IF tests one condition and returns True/False output. AND returns TRUE only if ALL conditions pass. OR returns TRUE if ANY ONE passes.', ur: 'IF شرط جانچ کر دو میں سے ایک جواب دیتا ہے۔ AND تب TRUE ہوتا ہے جب سب شرائط پوری ہوں؛ OR تب جب کوئی ایک پوری ہو۔' }, code: '=IF(D2>=40,"Pass","Fail")' },
            { heading: { en: 'Conditional Summary Functions', ur: 'شرط کے ساتھ جمع اور گنتی' }, body: { en: 'SUMIF(range, criteria, [sum_range]) adds only matching rows. COUNTIF(range, criteria) counts only matching cells.', ur: 'SUMIF صرف شرط پوری کرنے والی اقدار جمع کرتا ہے اور COUNTIF شرط پوری کرنے والے سیلز گنتا ہے۔' }, code: '=SUMIF(A2:A10,"Pen",B2:B10)  =COUNTIF(C2:C10,"Pass")' },
            { heading: { en: 'Text Functions', ur: 'ٹیکسٹ فنکشنز' }, body: { en: 'LEFT("PBTE",2)→PB | RIGHT("PBTE",2)→TE | MID("Lahore",2,3)→aho | TRIM removes extra spaces | UPPER/LOWER change case | CONCATENATE joins strings.', ur: 'LEFT شروع سے، RIGHT آخر سے، MID درمیان سے حروف نکالتا ہے؛ TRIM اضافی اسپیس ہٹاتا ہے؛ UPPER/LOWER کیس بدلتا ہے؛ CONCATENATE دو لفظ جوڑتا ہے۔' }, code: '=CONCATENATE(A2," ",B2)' },
          ],
          example: {
            title: { en: 'PBTE Marksheet Grade Formula', ur: 'مارک شیٹ گریڈ فارمولا' },
            body: { en: 'Calculate grade automatically from percentage stored in cell E2:', ur: 'سیل E2 کی فیصد سے خودکار گریڈ نکالنے کا فارمولا:' },
            formula: '=IF(E2>=80,"A+",IF(E2>=70,"A",IF(E2>=60,"B",IF(E2>=40,"Pass","Fail"))))',
          },
        },
      ],
      tables: [
        {
          title: { en: 'Quick Formula Cheat Table', ur: 'فارمولوں کا فوری ریفرنس ٹیبل' },
          headers: ['Function', 'Syntax Example', 'Purpose'],
          rows: [
            ['SUM', '=SUM(B2:B10)', 'Adds all numeric values in range'],
            ['AVERAGE', '=AVERAGE(B2:B10)', 'Calculates arithmetic mean'],
            ['MIN / MAX', '=MIN(B2:B10) / =MAX(B2:B10)', 'Lowest / highest number'],
            ['COUNT', '=COUNT(A1:A10)', 'Counts numbers ONLY'],
            ['COUNTA', '=COUNTA(A1:A10)', 'Counts non-empty cells (text+numbers)'],
            ['COUNTBLANK', '=COUNTBLANK(A1:A10)', 'Counts empty cells ONLY'],
            ['IF', '=IF(E2>=40,"Pass","Fail")', 'Decision based on condition'],
            ['AND / OR', '=AND(B2>=40,C2>=40)', 'All true / any one true'],
            ['SUMIF', '=SUMIF(A2:A10,"Pen",B2:B10)', 'Sum matching criterion'],
            ['COUNTIF', '=COUNTIF(A2:A10,"Lahore")', 'Count matching criterion'],
            ['LEFT / RIGHT / MID', '=MID("Pakistan",2,3)', 'Extract substring ("aki")'],
            ['TRIM / UPPER / LOWER', '=TRIM(A2)', 'Remove extra spaces / change case'],
            ['CONCATENATE', '=CONCATENATE(A2," ",B2)', 'Join text from multiple cells'],
          ],
        },
      ],
      keyPoints: [
        { en: 'Every formula in Excel MUST begin with = sign.', ur: 'ایکسل میں ہر فارمولا = کی علامت سے شروع ہوتا ہے۔' },
        { en: 'Press F4 while editing a cell reference to toggle $ locks.', ur: 'فارمولا لکھتے وقت $ لگانے کے لیے F4 دبائیں۔' },
        { en: 'Remember COUNT (numbers only) vs COUNTA (all filled) vs COUNTBLANK (empty).', ur: 'COUNT (صرف نمبرز)، COUNTA (تمام بھرے) اور COUNTBLANK (خالی) کا فرق ضرور یاد رکھیں۔' },
      ],
      shortQAs: [
        { id: 'sq34-1', outlineRef: '3.4', marks: 3, question: { en: 'Differentiate between COUNT, COUNTA, and COUNTBLANK.', ur: 'COUNT، COUNTA اور COUNTBLANK میں فرق لکھیں۔' }, answer: { en: 'COUNT(range) counts only cells containing numbers. COUNTA(range) counts all non-empty cells (numbers, text, dates). COUNTBLANK(range) counts strictly empty cells.', ur: 'COUNT صرف نمبر والے سیلز، COUNTA تمام بھرے ہوئے سیلز اور COUNTBLANK صرف خالی سیلز گنتا ہے۔' } },
        { id: 'sq34-2', outlineRef: '3.4', marks: 3, question: { en: 'Explain Relative, Absolute, and Mixed cell references with examples.', ur: 'ریلیٹیو، ایبسولوٹ اور مکسڈ سیل ریفرنسز مثالوں کے ساتھ بیان کریں۔' }, answer: { en: 'Relative (A1): both column & row change when copied. Absolute ($A$1): neither changes when copied (used for fixed tax/total). Mixed ($A1 or A$1): locks only column OR only row. Press F4 to toggle.', ur: 'Relative (A1) کاپی ہونے پر بدلتا ہے، Absolute ($A$1) مکمل فکس رہتا ہے، اور Mixed ($A1 یا A$1) صرف کالم یا صرف رو کو لاک کرتا ہے۔' }, shortcut: 'F4' },
        { id: 'sq34-3', outlineRef: '3.4', marks: 3, question: { en: 'Write examples of SUMIF and COUNTIF.', ur: 'SUMIF اور COUNTIF کی مثالیں لکھیں۔' }, answer: { en: '=SUMIF(A2:A10,"Pen",B2:B10) adds prices in B2:B10 only where A2:A10 equals "Pen". =COUNTIF(C2:C10,"Pass") counts how many students passed.', ur: '=SUMIF(A2:A10,"Pen",B2:B10) صرف Pen کی قیمتیں جمع کرتا ہے اور =COUNTIF(C2:C10,"Pass") پاس طلبہ گنتا ہے۔' } },
        { id: 'sq34-4', outlineRef: '3.4', marks: 2, question: { en: 'What will =2+3*4 and =LEFT("PBTE",2) return?', ur: '=2+3*4 اور =LEFT("PBTE",2) کا جواب کیا ہو گا؟' }, answer: { en: '=2+3*4 returns 14 (multiplication happens before addition). =LEFT("PBTE",2) returns "PB".', ur: '=2+3*4 کا جواب 14 ہے اور =LEFT("PBTE",2) کا جواب "PB" ہے۔' } },
      ],
      longQAs: [
        {
          id: 'lq34-1',
          marks: 10,
          question: { en: 'Explain cell referencing types and describe any eight built-in Excel functions with syntax and examples.', ur: 'سیل ریفرنس کی اقسام اور کوئی سے آٹھ بلٹ اِن ایکسل فنکشنز مثالوں اور سنٹیکس کے ساتھ بیان کریں۔' },
          intro: { en: 'Formulas and built-in functions make Excel 2016 a powerful calculation engine capable of instantly updating thousands of rows whenever source data changes.', ur: 'فارمولے اور بلٹ اِن فنکشنز ایکسل 2016 کو ایک طاقتور حسابی ٹول بناتے ہیں جو ڈیٹا بدلتے ہی فوراً جواب اپ ڈیٹ کر دیتا ہے۔' },
          diagramId: 'excel-refs',
          sections: [
            {
              heading: { en: '1. Three Types of Cell References', ur: '1. سیل ریفرنس کی تین اقسام' },
              points: [
                { en: 'Relative (A1): Updates automatically on copy.', ur: 'ریلیٹیو (A1): کاپی کرنے پر خودکار بدلتا ہے۔' },
                { en: 'Absolute ($A$1): Locked with $ signs (press F4). Ideal for tax rates or fixed grand totals.', ur: 'ایبسولوٹ ($A$1): مکمل لاک رہتا ہے۔' },
                { en: 'Mixed ($A1 / A$1): Locks only column OR only row.', ur: 'مکسڈ ($A1 / A$1): صرف کالم یا صرف رو لاک کرتا ہے۔' },
              ],
            },
            {
              heading: { en: '2. Eight Essential Functions (With Syntax)', ur: '2. آٹھ اہم فنکشنز (سنٹیکس سمیت)' },
              points: [
                { en: 'SUM =SUM(B2:B6) | AVERAGE =AVERAGE(B2:B6) | MIN =MIN(B2:B6) | MAX =MAX(B2:B6).', ur: 'SUM، AVERAGE، MIN اور MAX۔' },
                { en: 'COUNT vs COUNTA vs COUNTBLANK for counting numeric, non-empty, or blank cells.', ur: 'COUNT، COUNTA اور COUNTBLANK۔' },
                { en: 'IF =IF(E2>=40,"Pass","Fail") | AND / OR for multi-condition testing.', ur: 'IF، AND اور OR۔' },
                { en: 'SUMIF / COUNTIF for conditional totals and counts.', ur: 'SUMIF اور COUNTIF۔' },
                { en: 'Text helpers: LEFT, RIGHT, MID, TRIM, UPPER, LOWER, CONCATENATE.', ur: 'ٹیکسٹ فنکشنز: LEFT، RIGHT، MID، TRIM، UPPER، LOWER اور CONCATENATE۔' },
              ],
            },
          ],
          conclusion: { en: 'Combining absolute references with logical and conditional functions solves almost any office marksheet, payroll, or inventory problem.', ur: 'ایبسولوٹ ریفرنس اور منطقی فنکشنز کے امتزاج سے مارک شیٹس اور تنخواہوں کے پیچیدہ مسائل سیکنڈوں میں حل ہو جاتے ہیں۔' },
          markingGuide: [
            { part: 'Introduction + precedence note', marks: 1 },
            { part: '3 reference types + diagram', marks: 3 },
            { part: '8 functions with syntax & examples', marks: 5 },
            { part: 'Conclusion', marks: 1 },
          ],
        },
      ],
      mcqs: [
        { id: 'm34-1', difficulty: 'Easy', question: { en: 'Which function counts ALL non-empty cells including text and numbers?', ur: 'کون سا فنکشن ٹیکسٹ اور نمبرز سمیت تمام بھرے ہوئے سیلز گنتا ہے؟' }, options: ['COUNT', 'COUNTBLANK', 'COUNTA', 'SUM'], correctIndex: 2, explanation: { en: 'COUNTA counts all non-empty cells; COUNT counts numbers only.', ur: 'COUNTA تمام بھرے ہوئے سیلز گنتا ہے۔' } },
        { id: 'm34-2', difficulty: 'Medium', question: { en: 'Which key toggles $ signs on a cell reference in the Formula Bar?', ur: 'فارمولا بار میں $ سائن لگانے کے لیے کون سی کی دبائی جاتی ہے؟' }, options: ['F4', 'F2', 'F7', 'F12'], correctIndex: 0, explanation: { en: 'F4 cycles A1 → $A$1 → A$1 → $A1.', ur: 'F4 دبانے سے ریفرنس لاک یا ان لاک ہوتا ہے۔' } },
        { id: 'm34-3', difficulty: 'Medium', question: { en: 'What result does =2+3*4 return in Excel?', ur: 'ایکسل میں =2+3*4 کا جواب کیا آئے گا؟' }, options: ['20', '14', '24', '9'], correctIndex: 1, explanation: { en: 'Multiplication executes before addition: 3*4 = 12, then +2 = 14.', ur: 'پہلے ضرب ہوتی ہے (12) پھر جمع (14)۔' } },
        { id: 'm34-4', difficulty: 'Hard', question: { en: 'Which function removes extra leading, trailing, and double spaces from text?', ur: 'کون سا فنکشن اضافی اسپیسز ختم کر دیتا ہے؟' }, options: ['MID', 'UPPER', 'CONCATENATE', 'TRIM'], correctIndex: 3, explanation: { en: 'TRIM cleans messy imported names leaving single spaces between words.', ur: 'TRIM فالتو خالی جگہیں صاف کرتا ہے۔' } },
      ],
    },
    {
      id: 't3-5',
      chapterId: 'ch3',
      number: '3.5',
      title: { en: 'Creating Charts', ur: 'چارٹس بنانا' },
      summary: {
        en: 'Creating charts, chart types (Column, Bar, Line, Pie), Quick Styles, formatting data series & legend, changing chart type, and Switch Row/Column.',
        ur: 'چارٹ بنانا، چارٹ کی اقسام (کالم، بار، لائن، پائی)، کوئیک اسٹائلز، ڈیٹا سیریز اور لیجنڈ فارمیٹنگ، چارٹ ٹائپ بدلنا اور سوئچ رو/کالم۔',
      },
      officialPoints: [
        'Creating a Chart (Insert → Charts or F11)',
        'Chart Types (Column, Bar, Line, Pie)',
        'Quick Styles',
        'Formatting Data Series',
        'Formatting Legend',
        'Change Chart Type & Switch Row/Column',
      ],
      diagramIds: ['excel-chart'],
      sections: [
        {
          outlineCode: '3.5',
          title: { en: 'Visualizing Data with Charts in Excel 2016', ur: 'ایکسل 2016 میں چارٹس کے ذریعے ڈیٹا کی پیشکش' },
          points: [
            { heading: { en: 'Creating a Chart & Quick Shortcut', ur: 'چارٹ بنانا' }, body: { en: 'Select your data table including headings → Insert tab → pick a chart type. Press Alt+F1 for an embedded chart on the same sheet, or F11 for a chart on a brand-new Chart Sheet!', ur: 'ہیڈنگز سمیت ڈیٹا منتخب کریں ← Insert ← چارٹ چنیں۔ اسی شیٹ پر چارٹ کے لیے Alt+F1 اور الگ چارٹ شیٹ کے لیے F11 دبائیں۔' }, code: 'Alt+F1 / F11' },
            { heading: { en: 'Common Chart Types', ur: 'چارٹ کی عام اقسام' }, body: { en: 'Column/Bar: compares values across categories. Line: shows trends over time (months/years). Pie: shows parts of a 100% whole (single series only!).', ur: 'Column/Bar موازنے کے لیے، Line وقت کے ساتھ رجحان دکھانے کے لیے اور Pie کل 100% میں سے حصہ دکھانے کے لیے (صرف ایک سیریز)۔' } },
            { heading: { en: 'Styles, Legend & Switch Row/Column', ur: 'اسٹائلز، لیجنڈ اور سوئچ رو/کالم' }, body: { en: 'Chart Tools → Design gives Quick Styles, Change Chart Type, and Switch Row/Column (flips X-axis categories with Legend series). Format Data Series lets you change bar colors, gaps, or labels.', ur: 'Design ٹیب سے کوئیک اسٹائلز، چارٹ ٹائپ اور Switch Row/Column بدلا جاتا ہے۔' } },
          ],
        },
      ],
      keyPoints: [
        { en: 'Line chart = trends over time; Pie chart = percentage share of ONE series; Column/Bar = comparisons.', ur: 'Line رجحان، Pie کل میں حصہ (ایک سیریز) اور Column/Bar موازنے کے لیے ہیں۔' },
        { en: 'F11 creates a full-page Chart Sheet; Alt+F1 inserts an embedded chart.', ur: 'F11 الگ چارٹ شیٹ اور Alt+F1 اسی شیٹ پر چارٹ بناتا ہے۔' },
      ],
      shortQAs: [
        { id: 'sq35-1', outlineRef: '3.5', marks: 3, question: { en: 'When should you use a Column chart, a Line chart, and a Pie chart?', ur: 'Column، Line اور Pie چارٹ کب استعمال کرنے چاہئیں؟' }, answer: { en: 'Column/Bar chart compares discrete categories (e.g., student marks). Line chart tracks trends over time (e.g., monthly sales). Pie chart shows proportions of a 100% whole using ONE data series (e.g., budget share).', ur: 'Column موازنے کے لیے، Line وقت کے ساتھ تبدیلی دیکھنے کے لیے اور Pie کل 100% کے حصے دکھانے کے لیے استعمال ہوتا ہے۔' } },
        { id: 'sq35-2', outlineRef: '3.5', marks: 2, question: { en: 'What does "Switch Row/Column" do on an Excel chart?', ur: 'ایکسل چارٹ میں Switch Row/Column کیا کرتا ہے؟' }, answer: { en: 'It swaps the data plotted on the horizontal Category (X) axis with the Legend data series without changing the source table.', ur: 'یہ اصل ٹیبل بدلے بغیر X محور اور لیجنڈ کی ڈیٹا سیریز کو آپس میں تبدیل کر دیتا ہے۔' } },
        { id: 'sq35-3', outlineRef: '3.5', marks: 2, question: { en: 'What is a Legend in a chart?', ur: 'چارٹ میں لیجنڈ (Legend) کیا ہوتا ہے؟' }, answer: { en: 'A Legend is the color-coded key explaining which bar, line, or slice represents each data series.', ur: 'لیجنڈ رنگوں کی نشاندہی کرنے والا باکس ہے جو بتاتا ہے کہ کون سا رنگ کس ڈیٹا سیریز کو ظاہر کر رہا ہے۔' } },
      ],
      longQAs: [
        {
          id: 'lq35-1',
          marks: 10,
          question: { en: 'Draw a labelled diagram of an Excel chart and explain chart types and customization options.', ur: 'ایکسل چارٹ کا لیبل شدہ ڈایاگرام بنائیں اور چارٹ کی اقسام و کسٹمائزیشن بیان کریں۔' },
          intro: { en: 'Charts translate raw numbers into clear visual patterns that managers and examiners can understand instantly.', ur: 'چارٹس خام اعداد کو بصری شکل میں بدل دیتے ہیں تاکہ نتائج ایک نظر میں سمجھ آ جائیں۔' },
          diagramId: 'excel-chart',
          sections: [
            {
              heading: { en: 'Chart Parts & Types', ur: 'چارٹ کے حصے اور اقسام' },
              points: [
                { en: 'Parts: Chart Title, Plot Area, Gridlines, Value (Y) Axis, Category (X) Axis, Data Series, and Legend.', ur: 'حصے: ٹائٹل، پلاٹ ایریا، گرڈ لائنز، Y محور، X محور، ڈیٹا سیریز اور لیجنڈ۔' },
                { en: 'Types: Column/Bar (comparison), Line (trend over time), Pie (percentage share of whole).', ur: 'اقسام: کالم/بار، لائن اور پائی۔' },
                { en: 'Customization: Quick Styles, Change Chart Type, Format Data Series, Legend placement, and Switch Row/Column under Chart Tools → Design.', ur: 'کسٹمائزیشن: کوئیک اسٹائلز، ٹائپ تبدیلی، لیجنڈ اور Switch Row/Column۔' },
              ],
            },
          ],
          conclusion: { en: 'Choosing the right chart type ensures trends and comparisons communicate accurately in both Excel and PowerPoint.', ur: 'درست چارٹ کا انتخاب ڈیٹا کے موازنے کو مؤثر اور واضح بناتا ہے۔' },
          markingGuide: [
            { part: 'Introduction', marks: 1 },
            { part: 'Labelled chart anatomy diagram', marks: 3.5 },
            { part: 'Types + customization options', marks: 4.5 },
            { part: 'Conclusion', marks: 1 },
          ],
        },
      ],
      mcqs: [
        { id: 'm35-1', difficulty: 'Easy', question: { en: 'Which chart type is best for showing monthly sales trends over a year?', ur: 'سال بھر کے ماہانہ سیلز رجحان دکھانے کے لیے کون سا چارٹ بہترین ہے؟' }, options: ['Line chart', 'Pie chart', 'Scatter only', 'Map'], correctIndex: 0, explanation: { en: 'Line charts clearly depict change/trends over continuous time.', ur: 'وقت کے ساتھ تبدیلی دیکھنے کے لیے Line چارٹ بہترین ہے۔' } },
        { id: 'm35-2', difficulty: 'Medium', question: { en: 'Which key creates a chart on a separate new Chart Sheet from selected Excel data?', ur: 'منتخب ڈیٹا سے الگ چارٹ شیٹ بنانے کے لیے کون سی کی دبائی جاتی ہے؟' }, options: ['F4', 'F7', 'F11', 'F12'], correctIndex: 2, explanation: { en: 'F11 creates a Chart Sheet; Alt+F1 embeds a chart on the same sheet.', ur: 'F11 سے نئی چارٹ شیٹ بنتی ہے۔' } },
        { id: 'm35-3', difficulty: 'Easy', question: { en: 'The color key identifying each data series in a chart is called the:', ur: 'چارٹ میں رنگوں کے ذریعے ڈیٹا سیریز کی شناخت کیا کہلاتی ہے؟' }, options: ['Plot Area', 'Legend', 'Axis Title', 'Gridline'], correctIndex: 1, explanation: { en: 'Legend maps colors/patterns to series names.', ur: 'لیجنڈ رنگوں اور سیریز کا تعلق دکھاتا ہے۔' } },
        { id: 'm35-4', difficulty: 'Medium', question: { en: 'A Pie chart is designed to plot:', ur: 'پائی چارٹ کتنی ڈیٹا سیریز دکھانے کے لیے بنایا جاتا ہے؟' }, options: ['Ten series', 'Negative values only', 'Three axes', 'One data series as parts of 100%'], correctIndex: 3, explanation: { en: 'Pie charts represent percentage slices of a single total series.', ur: 'پائی چارٹ ایک سیریز کے 100% حصے دکھاتا ہے۔' } },
      ],
    },
    {
      id: 't3-6',
      chapterId: 'ch3',
      number: '3.6',
      title: { en: 'Excel Macros (3.6.1 – 3.6.10)', ur: 'ایکسل میکروز (3.6.1 – 3.6.10)' },
      summary: {
        en: 'Complete coverage of all 10 official PBTE Macro sub-topics: Definition, Developer Tab, Recording Steps, Absolute vs Relative, Running, List/Font/Date Macros, Form Control Button, and .xlsm saving.',
        ur: 'PBTE کے تمام 10 آفیشل میکرو پوائنٹس: تعریف، Developer ٹیب، ریکارڈنگ، Absolute بمقابلہ Relative، چلانا، لسٹ/فونٹ/ڈیٹ میکرو، بٹن منسلک کرنا اور .xlsm محفوظ کرنا۔',
      },
      officialPoints: [
        '3.6.1 Definition of Macro',
        '3.6.2 Adding Developer Tab',
        '3.6.3 Recording a Simple Macro',
        '3.6.4 Absolute Cell References in Macros',
        '3.6.5 Relative Cell References in Macros',
        '3.6.6 Running a Macro',
        '3.6.7 Macro to Add a List of Items (cities, countries, fruits)',
        '3.6.8 Macro to Change Font & Font Size of Whole Worksheet',
        '3.6.9 Macro to Change Date Format',
        '3.6.10 Assigning a Macro to a Form Control Button',
      ],
      diagramIds: ['excel-macro-flow'],
      sections: [
        {
          outlineCode: '3.6.1–3.6.3',
          title: { en: 'Definition, Developer Tab & Recording', ur: 'تعریف، ڈویلپر ٹیب اور ریکارڈنگ' },
          points: [
            { heading: { en: '3.6.1 What is a Macro?', ur: 'میکرو کیا ہے؟' }, body: { en: 'A Macro is a recorded sequence of Excel actions/commands (saved as VBA code behind the scenes) that can be replayed with one click or shortcut to automate repetitive work.', ur: 'میکرو ایکسل کے بار بار کیے جانے والے کاموں کی ریکارڈنگ ہے (جو اندرونی طور پر VBA کوڈ میں محفوظ ہوتی ہے) اور ایک کلک یا شارٹ کٹ سے دوبارہ چلتی ہے۔' } },
            { heading: { en: '3.6.2 Adding the Developer Tab', ur: 'Developer ٹیب ظاہر کرنا' }, body: { en: 'Hidden by default! Go to File → Options → Customize Ribbon → check "Developer" on the right list → click OK.', ur: 'ڈیفالٹ طور پر چھپا ہوتا ہے۔ File ← Options ← Customize Ribbon ← Developer پر ٹک لگا کر OK کریں۔' } },
            { heading: { en: '3.6.3 Recording Steps & Naming Rule', ur: 'ریکارڈنگ کے مراحل اور نام رکھنے کا اصول' }, body: { en: 'Developer → Record Macro → enter name (must start with a letter, NO spaces — use underscore like List_Cities) → optional Shortcut (use Ctrl+Shift+letter) → perform actions → click Stop Recording!', ur: 'Developer ← Record Macro ← نام لکھیں (اسپیس منع ہے، جیسے List_Cities) ← کام انجام دیں ← Stop Recording لازمی دبائیں۔' } },
          ],
        },
        {
          outlineCode: '3.6.4–3.6.6',
          title: { en: 'Absolute vs Relative & Running Macros', ur: 'ایبسولوٹ بمقابلہ ریلیٹیو اور میکرو چلانا' },
          points: [
            { heading: { en: '3.6.4 Absolute Reference Macro', ur: 'ایبسولوٹ ریفرنس میکرو' }, body: { en: 'Default mode. Always replays on the EXACT same cell addresses where it was recorded (e.g., always writes heading in A1).', ur: 'ڈیفالٹ موڈ؛ ہمیشہ انہی مخصوص سیلز (مثلاً A1) پر کام دہراتا ہے۔' } },
            { heading: { en: '3.6.5 Relative Reference Macro', ur: 'ریلیٹیو ریفرنس میکرو' }, body: { en: 'Turn on Developer → Use Relative References before recording. Replays starting from whichever active cell is currently selected!', ur: 'Use Relative References آن کرنے پر میکرو موجودہ ایکٹو سیل سے کام شروع کر دیتا ہے۔' } },
            { heading: { en: '3.6.6 Running a Macro', ur: 'میکرو چلانے کے طریقے' }, body: { en: 'Run via (1) Developer → Macros (Alt+F8) → Run, (2) Assigned keyboard shortcut, or (3) Clicking an assigned Form Control Button.', ur: '(1) Alt+F8 سے Run دبائیں، (2) شارٹ کٹ کی سے، یا (3) بٹن پر کلک کر کے۔' }, code: 'Alt + F8' },
          ],
        },
        {
          outlineCode: '3.6.7–3.6.10',
          title: { en: 'Practical Macros, Button & .xlsm Saving', ur: 'عملی میکروز، بٹن اور .xlsm سیونگ' },
          points: [
            { heading: { en: '3.6.7 List Macro', ur: 'لسٹ میکرو (3.6.7)' }, body: { en: 'Records typing items such as cities (Lahore, Multan, Karachi, Islamabad), countries, or fruits into cells so you can reuse the list instantly.', ur: 'شہروں، ملکوں یا پھلوں کی فہرست ایک بار ریکارڈ کر کے بار بار خودکار لکھوانا۔' } },
            { heading: { en: '3.6.8 Worksheet Font Macro', ur: 'پوری ورک شیٹ کا فونٹ میکرو (3.6.8)' }, body: { en: 'Record → click Select All triangle (top-left of A1 / Ctrl+A twice) → set Font (e.g., Times New Roman) & Size (12) → Stop Recording.', ur: 'پوری شیٹ منتخب کر کے فونٹ اور سائز تبدیل کرنے کا عمل ریکارڈ کریں۔' } },
            { heading: { en: '3.6.9 Date Format Macro', ur: 'ڈیٹ فارمیٹ میکرو (3.6.9)' }, body: { en: 'Record → open Number Format (Ctrl+1) → Date → choose dd-mmm-yyyy (e.g., 23-Dec-2026) → OK → Stop Recording.', ur: 'Ctrl+1 سے تاریخ کا فارمیٹ (مثلاً dd-mmm-yyyy) بدلنے کا عمل ریکارڈ کریں۔' } },
            { heading: { en: '3.6.10 Assigning Macro to a Button', ur: 'بٹن سے میکرو منسلک کرنا (3.6.10)' }, body: { en: 'Developer → Insert → Form Controls → Button → draw rectangle on sheet → pick your Macro from Assign Macro popup → edit button label (e.g., "Format Sheet").', ur: 'Developer ← Insert ← Form Controls ← Button بنا کر Assign Macro ونڈو سے مطلوبہ میکرو منتخب کریں۔' } },
            { heading: { en: 'Saving Macro Workbooks (.xlsm)', ur: 'میکرو فائل .xlsm میں محفوظ کریں' }, body: { en: 'ALWAYS save using Save As → Excel Macro-Enabled Workbook (*.xlsm). Saving as normal .xlsx permanently deletes all macros!', ur: 'ہمیشہ Save As میں Excel Macro-Enabled Workbook (*.xlsm) چنیں ورنہ عام .xlsx میں تمام میکروز ختم ہو جائیں گے۔' }, code: '.xlsm' },
          ],
        },
      ],
      keyPoints: [
        { en: 'Macro workbooks MUST be saved as .xlsm (NOT .xlsx).', ur: 'میکرو ورک بکس لازمی .xlsm فارمیٹ میں محفوظ ہوتی ہیں۔' },
        { en: 'Macro names must start with a letter and contain NO spaces.', ur: 'میکرو کا نام حرف سے شروع ہو اور اس میں اسپیس نہ ہو۔' },
        { en: 'Alt+F8 opens the Macros dialog box to view, run, or delete macros.', ur: 'Alt+F8 سے میکروز کی فہرست کھلتی ہے۔' },
      ],
      shortQAs: [
        { id: 'sq36-1', outlineRef: '3.6.1', marks: 3, question: { en: 'What is an Excel Macro and which file extension saves it?', ur: 'ایکسل میکرو کیا ہے اور کس فائل ایکسٹینشن میں محفوظ ہوتا ہے؟' }, answer: { en: 'A Macro is a recorded set of actions/commands in Excel (stored internally as VBA code) that automates repetitive tasks with one click or shortcut. It must be saved in a Macro-Enabled Workbook (.xlsm); normal .xlsx deletes macros.', ur: 'میکرو بار بار ہونے والے کاموں کی ریکارڈنگ ہے جو VBA کوڈ میں محفوظ ہو کر ایک کلک سے دوبارہ چلتی ہے۔ اسے .xlsm ایکسٹینشن میں محفوظ کیا جاتا ہے؛ عام .xlsx میکروز حذف کر دیتی ہے۔' }, shortcut: '.xlsm' },
        { id: 'sq36-2', outlineRef: '3.6.2', marks: 2, question: { en: 'How do you display the Developer tab in Excel 2016?', ur: 'ایکسل 2016 میں Developer ٹیب کیسے ظاہر کیا جاتا ہے؟' }, answer: { en: 'Go to File → Options → Customize Ribbon, check the box beside "Developer" in the right panel, and click OK.', ur: 'File ← Options ← Customize Ribbon میں جا کر دائیں طرف Developer کے چیک باکس پر ٹک لگا کر OK کریں۔' } },
        { id: 'sq36-3', outlineRef: '3.6.4', marks: 3, question: { en: 'Differentiate between Absolute and Relative macro recording.', ur: 'ایبسولوٹ اور ریلیٹیو میکرو ریکارڈنگ میں فرق بیان کریں۔' }, answer: { en: 'Absolute mode always repeats actions in the exact same fixed cells (e.g., always A1:A4). Relative mode (enabled via "Use Relative References") runs actions relative to whichever cell is currently selected.', ur: 'Absolute موڈ ہمیشہ انہی فکس سیلز پر چلتا ہے، جبکہ Relative موڈ موجودہ ایکٹو سیل سے حساب لگا کر وہاں کام دہراتا ہے۔' } },
        { id: 'sq36-4', outlineRef: '3.6.10', marks: 2, question: { en: 'Name two rules for naming an Excel macro.', ur: 'میکرو کا نام رکھنے کے دو اصول لکھیں۔' }, answer: { en: '(1) The name must begin with a letter. (2) Spaces are NOT allowed (use underscores like Format_Dates instead).', ur: '(1) نام حرف سے شروع ہونا چاہیے۔ (2) نام میں اسپیس منع ہے (انڈراسکور استعمال کریں)۔' } },
      ],
      longQAs: [
        {
          id: 'lq36-1',
          marks: 10,
          question: { en: 'Explain Excel Macros: adding the Developer tab, recording with absolute vs relative references, creating a list/font/date macro, assigning a button, and saving safely.', ur: 'ایکسل میکروز کی مکمل وضاحت کریں: Developer ٹیب، ایبسولوٹ بمقابلہ ریلیٹیو ریکارڈنگ، لسٹ/فونٹ/ڈیٹ میکرو، بٹن منسلک کرنا اور .xlsm سیونگ۔' },
          intro: { en: 'Excel Macros eliminate repetitive formatting and data-entry work by recording steps once and replaying them accurately on demand.', ur: 'ایکسل میکروز بار بار کے فارمیٹنگ اور انٹری کاموں کو ایک بار ریکارڈ کر کے بار بار خودکار انجام دیتے ہیں۔' },
          diagramId: 'excel-macro-flow',
          sections: [
            {
              heading: { en: 'Setup & Recording (3.6.1–3.6.5)', ur: 'سیٹ اپ اور ریکارڈنگ' },
              points: [
                { en: 'Enable Developer tab via File → Options → Customize Ribbon.', ur: 'File → Options → Customize Ribbon سے Developer آن کریں۔' },
                { en: 'Click Record Macro, provide a valid name (no spaces), select Absolute (fixed cells) or Relative (active cell) mode, perform actions, and click Stop Recording.', ur: 'Record Macro دبا کر نام، ریفرنس موڈ منتخب کریں، کام کریں اور Stop Recording دبائیں۔' },
              ],
            },
            {
              heading: { en: 'Practical Macros, Button & Saving (3.6.6–3.6.10)', ur: 'عملی میکروز، بٹن اور محفوظ کرنا' },
              points: [
                { en: '3.6.7 List macro (cities/fruits), 3.6.8 Worksheet Font/Size macro, 3.6.9 Date format macro (dd-mmm-yyyy).', ur: 'لسٹ، فونٹ/سائز اور ڈیٹ فارمیٹ کے میکروز ریکارڈ کرنا۔' },
                { en: '3.6.10 Developer → Insert → Form Controls → Button → link macro in Assign Macro dialog. Save workbook as .xlsm so macros persist.', ur: 'Form Controls سے بٹن بنا کر میکرو جوڑیں اور فائل .xlsm میں محفوظ کریں۔' },
              ],
            },
          ],
          conclusion: { en: 'Saving as .xlsm and avoiding untrusted macro files keeps Excel automation both powerful and secure.', ur: 'فائل کو .xlsm میں محفوظ کرنے اور غیر مصدقہ فائلوں سے احتیاط کے ذریعے میکرو آٹومیشن محفوظ رہتی ہے۔' },
          markingGuide: [
            { part: 'Definition & Developer tab', marks: 2 },
            { part: 'Recording + Absolute vs Relative', marks: 2.5 },
            { part: 'Workflow diagram', marks: 1.5 },
            { part: 'List/Font/Date macros + Button + .xlsm', marks: 3 },
            { part: 'Conclusion', marks: 1 },
          ],
        },
      ],
      mcqs: [
        { id: 'm36-1', difficulty: 'Easy', question: { en: 'Which extension MUST be used to save an Excel workbook containing macros?', ur: 'میکروز والی ایکسل ورک بک کس ایکسٹینشن سے محفوظ کرنا ضروری ہے؟' }, options: ['.xlsx', '.xlsb', '.xlsm', '.docx'], correctIndex: 2, explanation: { en: '.xlsm stands for Excel Macro-Enabled Workbook.', ur: '.xlsm میکرو والی ورک بک کی لازمی ایکسٹینشن ہے۔' } },
        { id: 'm36-2', difficulty: 'Medium', question: { en: 'Which shortcut opens the Macros dialog box to run or delete recorded macros?', ur: 'میکروز ڈائیلاگ باکس کھولنے کی شارٹ کٹ کی کیا ہے؟' }, options: ['Alt + F8', 'Ctrl + M', 'F11', 'Shift + F8'], correctIndex: 0, explanation: { en: 'Alt+F8 opens the Macro runner dialog box.', ur: 'Alt+F8 سے میکروز کی لسٹ کھلتی ہے۔' } },
        { id: 'm36-3', difficulty: 'Easy', question: { en: 'Which of the following is a VALID Excel macro name?', ur: 'درج ذیل میں سے کون سا ایکسل میکرو کا درست نام ہے؟' }, options: ['Format Dates', '123Macro', 'Format-Dates', 'Format_Dates'], correctIndex: 3, explanation: { en: 'No spaces, cannot start with a digit, no hyphens—underscores are allowed.', ur: 'نام حرف سے شروع ہو اور اسپیس کی جگہ انڈراسکور ہو۔' } },
        { id: 'm36-4', difficulty: 'Medium', question: { en: 'Which Ribbon tab contains Record Macro and Form Control Button?', ur: 'Record Macro اور Form Control Button کس ٹیب میں ہوتے ہیں؟' }, options: ['Layout', 'Developer', 'Formulas', 'Review'], correctIndex: 1, explanation: { en: 'Enable the Developer tab under File → Options → Customize Ribbon.', ur: 'یہ آپشنز Developer ٹیب میں ملتے ہیں۔' } },
      ],
    },
  ],
};
