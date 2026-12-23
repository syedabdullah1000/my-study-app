import type { Chapter } from '../../types/syllabus';

export const CHAPTER_2: Chapter = {
  id: 'ch2',
  number: 2,
  theme: 'word',
  title: {
    en: 'Microsoft Word 2016',
    ur: 'مائیکروسافٹ ورڈ 2016',
  },
  subtitle: {
    en: 'Word Processor Features, Editing, Text/Paragraph/Page Formatting, Tables & Urdu Typing',
    ur: 'ورڈ پروسیسر کی خصوصیات، ایڈیٹنگ، ٹیکسٹ/پیراگراف/پیج فارمیٹنگ، ٹیبلز اور اردو ٹائپنگ',
  },
  practicalRange: 'Practicals 3–20',
  examFocus: {
    en: 'Indents, Page vs Section Breaks, Format Painter vs Clear Formatting, Tables (Merge/Split), and Urdu RTL setup are top exam topics.',
    ur: 'انڈینٹس، پیج اور سیکشن بریک، فارمیٹ پینٹر، ٹیبلز (مرج/اسپلٹ) اور اردو RTL سیٹ اپ امتحان کے اہم ترین سوالات ہیں۔',
  },
  topics: [
    {
      id: 't2-1',
      chapterId: 'ch2',
      number: '2.1',
      title: {
        en: 'General Features of Word Processors',
        ur: 'ورڈ پروسیسرز کی عمومی خصوصیات',
      },
      summary: {
        en: 'Core capabilities of MS Word: editing, formatting, page layout & printing, spelling/grammar, headers/footers, pictures/tables, and screen layouts.',
        ur: 'ایم ایس ورڈ کی بنیادی خصوصیات: ایڈیٹنگ، فارمیٹنگ، پیج لے آؤٹ اور پرنٹنگ، اسپیلنگ/گرامر، ہیڈر/فُٹر، تصاویر/ٹیبلز اور اسکرین لے آؤٹس۔',
      },
      officialPoints: [
        'Editing',
        'Formatting',
        'Page Layout & Printing',
        'Spelling & Grammar',
        'Header & Footer',
        'Picture / Table Insertion & Formatting',
        'Screen Layouts (Views)',
      ],
      diagramIds: ['word-window'],
      sections: [
        {
          outlineCode: '2.1',
          title: { en: 'Essential Word Processor Features', ur: 'ورڈ پروسیسر کی اہم خصوصیات' },
          points: [
            { heading: { en: 'Editing', ur: 'ایڈیٹنگ (تدوین)' }, body: { en: 'Insert, delete, select, move, copy, undo, redo, find, and replace text effortlessly before printing.', ur: 'پرنٹ کرنے سے پہلے ٹیکسٹ شامل کرنا، مٹانا، منتخب کرنا، کاپی/موُو کرنا، تلاش اور تبدیل کرنا۔' } },
            { heading: { en: 'Formatting', ur: 'فارمیٹنگ (سجاوٹ)' }, body: { en: 'Change fonts, sizes, colors, alignment, line spacing, bullets, borders, and shading for professional appearance.', ur: 'تحریر کو خوبصورت بنانے کے لیے فونٹ، سائز، رنگ، الائنمنٹ، لائن اسپیسنگ، بلٹس اور بارڈرز تبدیل کرنا۔' } },
            { heading: { en: 'Page Layout & Printing', ur: 'پیج لے آؤٹ اور پرنٹنگ' }, body: { en: 'Adjust margins, paper size (A4/Legal), orientation (Portrait/Landscape), columns, breaks, and preview exact printed pages.', ur: 'مارجنز، پیج سائز (A4/Legal)، اوریئنٹیشن، کالمز، بریکس سیٹ کرنا اور پرنٹ سے پہلے صفحہ چیک کرنا۔' } },
            { heading: { en: 'Spelling & Grammar', ur: 'اسپیلنگ اور گرامر چیک' }, body: { en: 'Red wavy lines flag spelling mistakes; blue double/wavy lines flag grammar issues. Press F7 to launch the full Editor pane.', ur: 'سرخ لکیر املا کی غلطی اور نیلی لکیر گرامر کی غلطی دکھاتی ہے۔ مکمل چیکنگ کے لیے F7 دبائیں۔' }, code: 'F7' },
            { heading: { en: 'Header & Footer', ur: 'ہیڈر اور فُٹر' }, body: { en: 'Top (Header) and bottom (Footer) margins holding repeating info such as book title, college name, date, and page numbers.', ur: 'صفحے کے اوپر (Header) اور نیچے (Footer) وہ حصہ جہاں کتاب کا نام، تاریخ یا صفحہ نمبر ہر صفحے پر دہرایا جاتا ہے۔' } },
            { heading: { en: 'Pictures & Tables', ur: 'تصاویر اور ٹیبلز' }, body: { en: 'Insert logos, photos, shapes, and structured row-column tables with Text Wrapping, Borders, AutoFit, and Styles.', ur: 'دستاویز میں لوگو، تصاویر، شیپس اور قطار-کالم پر مشتمل ٹیبلز شامل اور فارمیٹ کرنا۔' } },
            { heading: { en: 'Screen Layouts (Document Views)', ur: 'اسکرین لے آؤٹس (ویوز)' }, body: { en: 'Read Mode (distraction-free reading), Print Layout (default—shows exact printed look), Web Layout (browser view), Outline, and Draft.', ur: 'Read Mode (پڑھنے کے لیے)، Print Layout (ڈیفالٹ پرنٹ جیسا)، Web Layout، Outline اور Draft۔' } },
          ],
        },
      ],
      keyPoints: [
        { en: 'Red underline = Spelling error; Blue underline = Grammar error (F7 checks both).', ur: 'سرخ لکیر = اسپیلنگ کی غلطی، نیلی لکیر = گرامر کی غلطی (شارٹ کٹ F7)۔' },
        { en: 'Print Layout is the default view showing margins, headers, and footers.', ur: 'Print Layout ڈیفالٹ ویو ہے جو پرنٹ ہونے والا اصل صفحہ دکھاتا ہے۔' },
      ],
      shortQAs: [
        { id: 'sq21-1', outlineRef: '2.1', marks: 2, question: { en: 'Differentiate between Spelling error and Grammar error indicators in Word.', ur: 'ورڈ میں اسپیلنگ اور گرامر کی غلطی کی نشاندہی میں کیا فرق ہے؟' }, answer: { en: 'Word marks misspelled words with a red wavy underline and grammar/context mistakes with a blue underline. Press F7 to review and fix both.', ur: 'املا کی غلطی کے نیچے سرخ لہردار لکیر اور گرامر کی غلطی کے نیچے نیلی لکیر آتی ہے۔ دونوں کو درست کرنے کی شارٹ کٹ کی F7 ہے۔' }, shortcut: 'F7' },
        { id: 'sq21-2', outlineRef: '2.1', marks: 3, question: { en: 'What is the purpose of Header and Footer?', ur: 'ہیڈر اور فُٹر کا مقصد کیا ہے؟' }, answer: { en: 'A Header appears in the top margin and a Footer in the bottom margin of every page. They automatically repeat details like document title, organization name, date, and page numbers.', ur: 'ہیڈر صفحے کے اوپر اور فُٹر نیچے کے مارجن میں ہوتا ہے۔ ان میں درج معلومات (جیسے عنوان، تاریخ، صفحہ نمبر) ہر صفحے پر خودکار دہرائی جاتی ہیں۔' } },
        { id: 'sq21-3', outlineRef: '2.1', marks: 3, question: { en: 'Name any three screen layouts (views) in MS Word 2016.', ur: 'ایم ایس ورڈ 2016 کے کوئی سے تین اسکرین لے آؤٹس (ویوز) لکھیں۔' }, answer: { en: '(1) Print Layout (default—shows exact printed look with margins). (2) Read Mode (fullscreen comfortable reading). (3) Web Layout (displays document like a web page).', ur: '(1) Print Layout (ڈیفالٹ)، (2) Read Mode (پڑھنے کے لیے آرام دہ ویو)، اور (3) Web Layout (ویب پیج کی طرح)۔' } },
      ],
      longQAs: [
        {
          id: 'lq21-1',
          marks: 10,
          question: { en: 'Explain the general features of a word processor with examples from Microsoft Word 2016.', ur: 'مائیکروسافٹ ورڈ 2016 کی مثالوں کے ساتھ ورڈ پروسیسر کی عمومی خصوصیات بیان کریں۔' },
          intro: { en: 'A word processor is an application program designed to compose, edit, format, save, and print text documents far more efficiently than a typewriter.', ur: 'ورڈ پروسیسر وہ ایپلیکیشن سافٹ ویئر ہے جو ٹائپ رائٹر کے مقابلے میں دستاویزات کو کہیں زیادہ تیز، خوبصورت اور غلطیوں کے بغیر تیار اور پرنٹ کرتا ہے۔' },
          sections: [
            {
              heading: { en: 'Core Features', ur: 'اہم خصوصیات' },
              points: [
                { en: 'Editing: Cut, copy, paste, undo/redo, and Find & Replace revise text without retyping whole pages.', ur: 'ایڈیٹنگ: کٹ، کاپی، پیسٹ، اَن ڈو اور فائنڈ/ریپلیس سے پورا صفحہ دوبارہ لکھنے کی ضرورت نہیں رہتی۔' },
                { en: 'Formatting: Fonts, colors, bold/italic, styles, alignment, and bullets produce crisp office layouts.', ur: 'فارمیٹنگ: فونٹ، سائز، رنگ، اسٹائلز اور بلٹس سے دستاویز معیاری نظر آتی ہے۔' },
                { en: 'Page Layout & Printing: Controls A4/Legal sizes, margins, Portrait/Landscape, columns, and Print Preview.', ur: 'پیج لے آؤٹ اور پرنٹنگ: سائز، مارجن، اوریئنٹیشن اور پرنٹ پریویو کی سہولت۔' },
                { en: 'Spelling & Grammar (F7): Automated red/blue underlines catch typing errors immediately.', ur: 'اسپیلنگ اور گرامر (F7): سرخ اور نیلی لکیروں سے غلطیوں کی فوری نشاندہی۔' },
                { en: 'Headers, Footers, Pictures & Tables: Add repeating titles/page numbers, logos, and structured data grids.', ur: 'ہیڈر/فُٹر، تصاویر اور ٹیبلز: ہر صفحے پر عنوان/صفحہ نمبر، لوگو اور جدول شامل کرنے کی سہولت۔' },
                { en: 'Multiple Screen Views: Switch between Print Layout, Read Mode, Web Layout, Outline, and Draft.', ur: 'مختلف اسکرین ویوز: ضرورت کے مطابق ویو بدلنے کی آزادی۔' },
              ],
            },
          ],
          conclusion: { en: 'These built-in features make MS Word 2016 indispensable for schools, banks, government departments, and businesses.', ur: 'یہ تمام خصوصیات MS Word 2016 کو تعلیمی اداروں، بینکوں اور سرکاری دفاتر کے لیے ناگزیر بناتی ہیں۔' },
          markingGuide: [
            { part: 'Introduction', marks: 1 },
            { part: 'Explanation of 6–7 features', marks: 7 },
            { part: 'Examples / shortcuts (F7, etc.)', marks: 1 },
            { part: 'Conclusion', marks: 1 },
          ],
        },
      ],
      mcqs: [
        { id: 'm21-1', difficulty: 'Easy', question: { en: 'Which function key opens Spelling & Grammar check in Word 2016?', ur: 'ورڈ 2016 میں اسپیلنگ اور گرامر چیک کس کی سے کھلتا ہے؟' }, options: ['F5', 'F7', 'F12', 'F1'], correctIndex: 1, explanation: { en: 'F7 launches Spelling & Grammar checking across MS Office.', ur: 'F7 تمام آفس پروگرامز میں اسپیلنگ چیک شروع کرتا ہے۔' } },
        { id: 'm21-2', difficulty: 'Easy', question: { en: 'Information repeated in the bottom margin of every page is called a:', ur: 'ہر صفحے کے نچلے مارجن میں دہرائی جانے والی تحریر کیا کہلاتی ہے؟' }, options: ['Header', 'Footnote', 'Footer', 'Caption'], correctIndex: 2, explanation: { en: 'Footer sits at the bottom margin; Header sits at the top margin.', ur: 'فُٹر صفحے کے نیچے اور ہیڈر اوپر ہوتا ہے۔' } },
        { id: 'm21-3', difficulty: 'Medium', question: { en: 'Which Word view shows exactly how margins, headers, and images will print?', ur: 'کون سا ویو پرنٹ ہونے والے اصل صفحے کی شکل دکھاتا ہے؟' }, options: ['Print Layout', 'Web Layout', 'Draft', 'Outline'], correctIndex: 0, explanation: { en: 'Print Layout is the default WYSIWYG view in Word 2016.', ur: 'Print Layout ڈیفالٹ ویو ہے جو اصل پرنٹ کا عکس دکھاتا ہے۔' } },
        { id: 'm21-4', difficulty: 'Easy', question: { en: 'A red wavy line under a word in Word indicates:', ur: 'لفظ کے نیچے سرخ لہردار لکیر کیا ظاہر کرتی ہے؟' }, options: ['Hyperlink', 'Bold formatting', 'Page break', 'Spelling error'], correctIndex: 3, explanation: { en: 'Red = spelling mistake; Blue = grammar/usage issue.', ur: 'سرخ لکیر املا کی غلطی ظاہر کرتی ہے۔' } },
      ],
    },
    {
      id: 't2-2',
      chapterId: 'ch2',
      number: '2.2',
      title: { en: 'Basic Editing', ur: 'بنیادی ایڈیٹنگ' },
      summary: {
        en: 'Creating, saving, saving in different formats (PDF/RTF/TXT), templates, opening, Print Preview & printing, Zoom, Find & Replace, AutoCorrect, and Cut/Copy/Paste.',
        ur: 'نیا ڈاکومنٹ بنانا، محفوظ کرنا، مختلف فارمیٹس (PDF/RTF/TXT) میں محفوظ کرنا، ٹیمپلیٹس، اوپن، پرنٹ پریویو، زوم، فائنڈ اینڈ ریپلیس اور کٹ/کاپی/پیسٹ۔',
      },
      officialPoints: [
        'Creating a New Document',
        'Saving for the First Time (Save vs Save As)',
        'Saving in Different File Formats (.pdf, .rtf, .txt, .doc)',
        'Creating a Document Using a Template',
        'Opening an Existing Document',
        'Using Print Preview & Printing',
        'Using Zoom (10%–500%)',
        'Finding & Replacing Text (Ctrl+F / Ctrl+H)',
        'AutoCorrect & Cut/Copy/Paste',
      ],
      diagramIds: ['ribbon-hierarchy'],
      sections: [
        {
          outlineCode: '2.2',
          title: { en: 'File Handling & Essential Editing Operations', ur: 'فائل ہینڈلنگ اور ضروری ایڈیٹنگ' },
          points: [
            { heading: { en: 'New & Open Documents', ur: 'نیا اور پرانا ڈاکومنٹ' }, body: { en: 'Ctrl+N opens a blank document. File → New lets you pick built-in Templates (CV, letter, certificate) for fast design. Ctrl+O opens an existing saved file.', ur: 'Ctrl+N سے نیا خالی صفحہ، File → New سے تیار ٹیمپلیٹس اور Ctrl+O سے پرانی فائل کھلتی ہے۔' }, code: 'Ctrl+N / Ctrl+O' },
            { heading: { en: 'Save vs Save As & Other Formats', ur: 'Save بمقابلہ Save As اور دیگر فارمیٹس' }, body: { en: 'First save prompts location and name either way. Afterward, Save (Ctrl+S) updates the current file silently, while Save As (F12) saves a duplicate copy with a new name, folder, or format (.pdf, .doc, .rtf, .txt).', ur: 'پہلی بار دونوں نام اور جگہ پوچھتے ہیں۔ بعد میں Save اسی فائل کو اپ ڈیٹ کرتا ہے جبکہ Save As (F12) نئے نام یا فارمیٹ (PDF، RTF، TXT، DOC) میں نئی کاپی بناتا ہے۔' }, code: 'Ctrl+S / F12' },
            { heading: { en: 'Print Preview & Zoom', ur: 'پرنٹ پریویو اور زوم' }, body: { en: 'Ctrl+P opens Backstage Print View showing an exact preview beside printer/copies/page-range settings. Zoom (10%–500% in Word) changes only on-screen view size—never printed font size!', ur: 'Ctrl+P پرنٹ پریویو کھولتا ہے۔ Zoom (10% سے 500%) صرف اسکرین کا نظارہ بڑا یا چھوٹا کرتا ہے، پرنٹ سائز نہیں بدلتا۔' }, code: 'Ctrl+P' },
            { heading: { en: 'Find, Replace & AutoCorrect', ur: 'فائنڈ، ریپلیس اور آٹو کریکٹ' }, body: { en: 'Find (Ctrl+F) opens the Navigation Pane to locate words. Replace (Ctrl+H) substitutes words individually or all at once via Replace All. AutoCorrect fixes common typos (e.g., "teh" → "the") automatically.', ur: 'Find (Ctrl+F) الفاظ تلاش کرتا ہے اور Replace (Ctrl+H) ان کی جگہ نیا لفظ لکھتا ہے۔ AutoCorrect عام املا کی غلطیاں خود ٹھیک کر دیتا ہے۔' }, code: 'Ctrl+F / Ctrl+H' },
            { heading: { en: 'Selecting & Cut / Copy / Paste', ur: 'سلیکشن اور کٹ / کاپی / پیسٹ' }, body: { en: 'Double-click = select word; Triple-click = select paragraph; Ctrl+A = select all. Cut (Ctrl+X) moves text via Clipboard; Copy (Ctrl+C) duplicates it; Paste (Ctrl+V) inserts it.', ur: 'ڈبل کلک سے لفظ، ٹرپل کلک سے پیراگراف اور Ctrl+A سے سب کچھ منتخب ہوتا ہے۔ Cut (Ctrl+X) جگہ بدلتا ہے، Copy (Ctrl+C) نقل بناتا ہے، Paste (Ctrl+V) چسپاں کرتا ہے۔' } },
          ],
        },
      ],
      keyPoints: [
        { en: 'Zoom ranges from 10% to 500% in Word and does NOT change printed size.', ur: 'ورڈ میں زوم 10% سے 500% تک ہوتا ہے اور پرنٹ سائز پر اثر نہیں ڈالتا۔' },
        { en: 'F12 opens Save As directly to export PDF or save a copy.', ur: 'F12 براہِ راست Save As ونڈو کھولتا ہے۔' },
        { en: 'Ctrl+H opens Find and Replace; Ctrl+F opens the Find Navigation Pane.', ur: 'Ctrl+H فائنڈ اینڈ ریپلیس اور Ctrl+F صرف فائنڈ کھولتا ہے۔' },
      ],
      shortQAs: [
        { id: 'sq22-1', outlineRef: '2.2', marks: 3, question: { en: 'What is the difference between Save and Save As?', ur: 'Save اور Save As میں کیا فرق ہے؟' }, answer: { en: 'Save (Ctrl+S) updates changes in the already saved file without asking for a name again. Save As (F12) lets you save a separate copy with a new file name, folder location, or file format (such as PDF).', ur: 'Save (Ctrl+S) موجودہ فائل میں تبدیلیاں محفوظ کرتا ہے۔ Save As (F12) نئے نام، نئی جگہ یا مختلف فارمیٹ (جیسے PDF) میں الگ کاپی بنانے کے لیے استعمال ہوتا ہے۔' }, shortcut: 'Ctrl+S / F12' },
        { id: 'sq22-2', outlineRef: '2.2', marks: 2, question: { en: 'Does changing Zoom affect the printed output of a document?', ur: 'کیا زوم تبدیل کرنے سے دستاویز کے پرنٹ پر اثر پڑتا ہے؟' }, answer: { en: 'No. Zoom (10% to 500% in Word) only magnifies or shrinks how the page looks on the monitor screen. Printed text size stays controlled strictly by Font Size.', ur: 'نہیں۔ زوم (10% سے 500%) صرف اسکرین پر صفحے کو بڑا یا چھوٹا دکھاتا ہے؛ پرنٹ کا سائز ہمیشہ فونٹ سائز سے طے ہوتا ہے۔' } },
        { id: 'sq22-3', outlineRef: '2.2', marks: 3, question: { en: 'What is a Template? Why do offices use it?', ur: 'ٹیمپلیٹ کیا ہے؟ دفاتر اسے کیوں استعمال کرتے ہیں؟' }, answer: { en: 'A template is a pre-designed starter file (.dotx) with ready layout, fonts, and placeholders (e.g., resume, invoice, letter). It saves time and keeps company branding consistent.', ur: 'ٹیمپلیٹ پہلے سے تیار شدہ ڈیزائن فائل (.dotx) ہوتی ہے جیسے سی وی یا خط کا نمونہ۔ یہ وقت بچاتی ہے اور دفتری کاغذات میں یکسانیت رکھتی ہے۔' } },
        { id: 'sq22-4', outlineRef: '2.2', marks: 2, question: { en: 'Write the shortcut keys for Find, Replace, Cut, and Copy.', ur: 'فائنڈ، ریپلیس، کٹ اور کاپی کی شارٹ کٹ کیز لکھیں۔' }, answer: { en: 'Find: Ctrl+F | Replace: Ctrl+H | Cut: Ctrl+X | Copy: Ctrl+C (Paste: Ctrl+V).', ur: 'Find: Ctrl+F | Replace: Ctrl+H | Cut: Ctrl+X | Copy: Ctrl+C (Paste: Ctrl+V)۔' } },
      ],
      longQAs: [
        {
          id: 'lq22-1',
          marks: 10,
          question: { en: 'Explain saving in different formats, using templates, Find & Replace, and Cut/Copy/Paste in Word 2016.', ur: 'ورڈ 2016 میں مختلف فارمیٹس میں محفوظ کرنا، ٹیمپلیٹس، فائنڈ اینڈ ریپلیس اور کٹ/کاپی/پیسٹ کی وضاحت کریں۔' },
          intro: { en: 'Mastering basic editing operations allows users to create, modify, repurpose, and share Word documents accurately with minimal repetitive typing.', ur: 'بنیادی ایڈیٹنگ کمانڈز کی مہارت سے صارف دستاویزات کو کم وقت اور زیادہ درستگی کے ساتھ تیار، تبدیل اور شیئر کر سکتا ہے۔' },
          sections: [
            {
              heading: { en: '1. Saving in Different File Formats', ur: '1. مختلف فارمیٹس میں محفوظ کرنا' },
              points: [
                { en: 'Default .docx keeps full formatting for Word 2007–2019/365.', ur: 'ڈیفالٹ .docx تمام فارمیٹنگ محفوظ رکھتا ہے۔' },
                { en: 'PDF (.pdf) locks layout so it looks identical on any phone or computer without needing Word.', ur: 'PDF (.pdf) لے آؤٹ لاک کر دیتا ہے اور ہر ڈیوائس پر ایک جیسا کھلتا ہے۔' },
                { en: 'Plain Text (.txt) strips formatting for lightweight notepad use; .rtf shares basic formatting across editors; .doc keeps older Word 97–2003 compatibility.', ur: '.txt سادہ متن، .rtf بنیادی فارمیٹنگ اور .doc پرانے ورڈ کے لیے ہے۔' },
              ],
            },
            {
              heading: { en: '2. Templates & Find/Replace', ur: '2. ٹیمپلیٹس اور فائنڈ/ریپلیس' },
              points: [
                { en: 'Access templates via File → New. Replacing placeholders builds polished CVs, certificates, and reports quickly.', ur: 'File → New سے ٹیمپلیٹس لے کر صرف اپنی معلومات درج کر دی جاتی ہیں۔' },
                { en: 'Find (Ctrl+F) locates text; Replace (Ctrl+H) swaps outdated words (e.g., 2025 → 2026) everywhere using Replace All.', ur: 'Ctrl+F سے لفظ ڈھونڈا جاتا ہے اور Ctrl+H کے Replace All سے ایک کلک پر سب جگہ تبدیل ہو جاتا ہے۔' },
              ],
            },
            {
              heading: { en: '3. Cut, Copy & Paste (Clipboard)', ur: '3. کٹ، کاپی اور پیسٹ' },
              points: [
                { en: 'Cut (Ctrl+X) removes original text and places it on the Clipboard to move elsewhere. Copy (Ctrl+C) keeps the original intact. Paste (Ctrl+V) inserts the Clipboard item at the cursor.', ur: 'Cut اصل جگہ سے ہٹا کر منتقل کرتا ہے، Copy نقل بناتا ہے اور Paste کرسر پر چسپاں کرتا ہے۔' },
              ],
            },
          ],
          conclusion: { en: 'Together, these everyday editing tools form the core workflow of document creation in MS Word 2016.', ur: 'یہ بنیادی ٹولز MS Word 2016 میں روزمرہ کام کی ریڑھ کی ہڈی ہیں۔' },
          markingGuide: [
            { part: 'Introduction', marks: 1 },
            { part: 'Different file formats (.docx/.pdf/.rtf/.txt/.doc)', marks: 3 },
            { part: 'Templates', marks: 2 },
            { part: 'Find & Replace + Cut/Copy/Paste', marks: 3 },
            { part: 'Conclusion', marks: 1 },
          ],
        },
      ],
      mcqs: [
        { id: 'm22-1', difficulty: 'Easy', question: { en: 'Which shortcut opens Find and Replace directly to the Replace tab?', ur: 'کون سی کی براہِ راست Replace ٹیب کھولتی ہے؟' }, options: ['Ctrl + F', 'Ctrl + H', 'Ctrl + R', 'Ctrl + P'], correctIndex: 1, explanation: { en: 'Ctrl+H opens Replace; Ctrl+F opens Find.', ur: 'Ctrl+H ریپلیس اور Ctrl+F فائنڈ کھولتا ہے۔' } },
        { id: 'm22-2', difficulty: 'Medium', question: { en: 'What is the maximum Zoom percentage in Microsoft Word 2016?', ur: 'ورڈ 2016 میں زیادہ سے زیادہ زوم کتنا ہے؟' }, options: ['200%', '400%', '500%', '1000%'], correctIndex: 2, explanation: { en: 'Word Zoom spans 10% to 500%. (Excel is 10% to 400%).', ur: 'ورڈ میں زوم 10% سے 500% تک ہوتا ہے (ایکسل میں 400%)۔' } },
        { id: 'm22-3', difficulty: 'Easy', question: { en: 'Which file format locks page layout for sharing so it opens identically everywhere?', ur: 'کون سا فارمیٹ صفحے کا لے آؤٹ لاک کر کے ہر ڈیوائس پر ایک جیسا دکھاتا ہے؟' }, options: ['PDF (.pdf)', 'TXT (.txt)', 'DOC (.doc)', 'XLS (.xls)'], correctIndex: 0, explanation: { en: 'PDF preserves exact fonts, images, and layout across devices.', ur: 'PDF ہر موبائل اور کمپیوٹر پر ایک جیسا دکھائی دیتا ہے۔' } },
        { id: 'm22-4', difficulty: 'Medium', question: { en: 'To open the Save As dialog box instantly with one function key, press:', ur: 'Save As ڈائیلاگ باکس کھولنے کے لیے کون سی فنکشن کی دبائی جاتی ہے؟' }, options: ['F1', 'F5', 'F7', 'F12'], correctIndex: 3, explanation: { en: 'F12 opens Save As across Word, Excel, and PowerPoint.', ur: 'F12 سے Save As کھلتا ہے۔' } },
      ],
    },
    {
      id: 't2-3',
      chapterId: 'ch2',
      number: '2.3',
      title: { en: 'Text Formatting', ur: 'ٹیکسٹ فارمیٹنگ' },
      summary: {
        en: 'Font group, fonts & sizes, character attributes (Subscript/Superscript), character spacing, Format Painter, Styles, WordArt, and Clear Formatting.',
        ur: 'فونٹ گروپ، فونٹ سائز، سب اسکرپٹ/سپر اسکرپٹ، کریکٹر اسپیسنگ، فارمیٹ پینٹر، اسٹائلز، ورڈ آرٹ اور کلیئر فارمیٹنگ۔',
      },
      officialPoints: [
        'Using the Font Group',
        'Fonts & Font Sizes (Calibri 11 default)',
        'Character Attributes (B, I, U, Strikethrough, x₂, x², Highlight, Color)',
        'Character Spacing (Expanded / Condensed)',
        'Format Painter (Ctrl+Shift+C / V)',
        'Applying Built-in Styles',
        'Creating & Modifying WordArt',
        'Clear All Formatting Button',
      ],
      diagramIds: ['ribbon-hierarchy'],
      sections: [
        {
          outlineCode: '2.3',
          title: { en: 'Font Group & Text Styling Tools', ur: 'فونٹ گروپ اور ٹیکسٹ اسٹائلنگ ٹولز' },
          points: [
            { heading: { en: 'Font Family & Size', ur: 'فونٹ اور سائز' }, body: { en: 'Word 2016 defaults to Calibri 11 pt. Increase/decrease size quickly using Ctrl+] and Ctrl+[ (or Ctrl+Shift+> / <).', ur: 'Word 2016 کا ڈیفالٹ فونٹ Calibri 11 pt ہے۔ سائز تیزی سے بدلنے کے لیے Ctrl+] یا Ctrl+[ استعمال کریں۔' } },
            { heading: { en: 'Character Attributes', ur: 'کریکٹر خصوصیات' }, body: { en: 'Bold (Ctrl+B), Italic (Ctrl+I), Underline (Ctrl+U), Strikethrough (ab), Subscript H₂O (Ctrl+=), Superscript x² (Ctrl+Shift++), Text Highlight, Font Color, and Change Case (Shift+F3).', ur: 'Bold، Italic، Underline، Strikethrough، Subscript (H₂O جیسے نیچے والا نمبر)، Superscript (x² جیسے اوپر والا نمبر)، ہائی لائٹ اور کیس چینج (Shift+F3)۔' } },
            { heading: { en: 'Character Spacing', ur: 'کریکٹر اسپیسنگ' }, body: { en: 'Open Font Dialog Box Launcher (Ctrl+D) → Advanced tab → Spacing: Normal, Expanded (wider gaps between letters), or Condensed (tighter letters).', ur: 'Ctrl+D سے Font ڈائیلاگ کھول کر Advanced ٹیب میں حروف کے درمیان فاصلہ Expanded (زیادہ) یا Condensed (کم) کر سکتے ہیں۔' } },
            { heading: { en: 'Format Painter', ur: 'فارمیٹ پینٹر' }, body: { en: 'Copies ONLY formatting (font, size, color, bold)—not the text itself! Single-click applies once; DOUBLE-click keeps brush active to paint multiple places until you press Esc.', ur: 'یہ صرف فارمیٹنگ (فونٹ، رنگ، بولڈ) کاپی کرتا ہے، الفاظ نہیں! سنگل کلک ایک بار، ڈبل کلک کئی بار لگانے کے لیے (بند کرنے کے لیے Esc)۔' }, code: 'Ctrl+Shift+C / V' },
            { heading: { en: 'Styles & WordArt', ur: 'اسٹائلز اور ورڈ آرٹ' }, body: { en: 'Styles (Heading 1, Title, Normal) apply uniform multi-setting looks and power automatic Tables of Contents. WordArt (Insert tab) adds decorative shadowed/glowing/curved headings for covers and posters.', ur: 'Styles یکساں ہیڈنگز بناتے ہیں جبکہ WordArt (Insert ٹیب) پوسٹرز اور ٹائٹل پیج کے لیے آرائشی ہیڈنگز بناتا ہے۔' } },
            { heading: { en: 'Clear All Formatting', ur: 'کلیئر آل فارمیٹنگ' }, body: { en: 'The A with eraser icon (Ctrl+Spacebar) strips bold, color, font size, and effects—returning text cleanly to default Normal style without deleting a single word.', ur: 'A کے ساتھ ربر والا بٹن تمام بولڈ، رنگ، سائز اور اثرات ہٹا کر سادہ ڈیفالٹ ٹیکسٹ واپس لے آتا ہے (الفاظ محفوظ رہتے ہیں)۔' } },
          ],
        },
      ],
      keyPoints: [
        { en: 'Double-click Format Painter to apply copied formatting repeatedly; press Esc to stop.', ur: 'فارمیٹ پینٹر پر ڈبل کلک کر کے کئی جگہ فارمیٹنگ لگائیں اور Esc سے بند کریں۔' },
        { en: 'Subscript = H₂O (Ctrl+=); Superscript = x² (Ctrl+Shift++).', ur: 'سب اسکرپٹ = H₂O (Ctrl+=) اور سپر اسکرپٹ = x² (Ctrl+Shift++)۔' },
        { en: 'Character Spacing lives inside Font Dialog Box (Ctrl+D) → Advanced tab.', ur: 'کریکٹر اسپیسنگ Font ڈائیلاگ (Ctrl+D) کے Advanced ٹیب میں ہوتی ہے۔' },
      ],
      shortQAs: [
        { id: 'sq23-1', outlineRef: '2.3', marks: 3, question: { en: 'What is Format Painter? How do you apply it to multiple headings?', ur: 'فارمیٹ پینٹر کیا ہے؟ اسے کئی ہیڈنگز پر کیسے لگائیں؟' }, answer: { en: 'Format Painter copies only formatting (font, size, color, bold) from selected text and applies it elsewhere. Double-click the Format Painter button so it stays active for multiple headings, then press Esc when finished.', ur: 'فارمیٹ پینٹر منتخب ٹیکسٹ کا صرف ڈیزائن/فارمیٹ کاپی کرتا ہے۔ اسے کئی ہیڈنگز پر لگانے کے لیے ڈبل کلک کریں اور مکمل ہونے پر Esc دبا دیں۔' }, shortcut: 'Ctrl+Shift+C / V' },
        { id: 'sq23-2', outlineRef: '2.3', marks: 2, question: { en: 'Differentiate between Subscript and Superscript with examples.', ur: 'سب اسکرپٹ اور سپر اسکرپٹ میں مثالوں سے فرق بتائیں۔' }, answer: { en: 'Subscript lowers text slightly below the baseline (e.g., H₂O, CO₂; shortcut Ctrl+=). Superscript raises text slightly above the baseline (e.g., x², 10th; shortcut Ctrl+Shift++).', ur: 'سب اسکرپٹ حرف کو لائن سے نیچے کرتا ہے (مثلاً H₂O) اور سپر اسکرپٹ اوپر کرتا ہے (مثلاً x² یا 1st)۔' } },
        { id: 'sq23-3', outlineRef: '2.3', marks: 2, question: { en: 'What does Clear All Formatting do?', ur: 'کلیئر آل فارمیٹنگ بٹن کیا کام کرتا ہے؟' }, answer: { en: 'It removes all manual font, size, color, bold, italic, and style formatting from selected text and restores the default Normal style—keeping the actual words untouched.', ur: 'یہ منتخب تحریر کے تمام رنگ، بولڈ، سائز اور اثرات ہٹا کر اسے ڈیفالٹ حالت میں لے آتا ہے مگر تحریر کے الفاظ نہیں مٹتے۔' } },
        { id: 'sq23-4', outlineRef: '2.3', marks: 2, question: { en: 'Where is Character Spacing changed in Word 2016?', ur: 'ورڈ 2016 میں کریکٹر اسپیسنگ کہاں سے تبدیل کی جاتی ہے؟' }, answer: { en: 'Open the Font dialog box (Home → Font launcher or Ctrl+D), select the Advanced tab, and set Spacing to Expanded or Condensed.', ur: 'Font ڈائیلاگ باکس (Ctrl+D) کھول کر Advanced ٹیب میں جائیں اور Spacing کو Expanded یا Condensed منتخب کریں۔' }, shortcut: 'Ctrl + D' },
      ],
      longQAs: [
        {
          id: 'lq23-1',
          marks: 10,
          question: { en: 'Describe the text formatting features available in MS Word 2016 including Font group, Format Painter, Styles, WordArt, and Clear Formatting.', ur: 'ایم ایس ورڈ 2016 میں ٹیکسٹ فارمیٹنگ کی خصوصیات بشمول فونٹ گروپ، فارمیٹ پینٹر، اسٹائلز، ورڈ آرٹ اور کلیئر فارمیٹنگ بیان کریں۔' },
          intro: { en: 'Text formatting controls the visual appearance of individual characters and words to emphasize key information and make documents readable and attractive.', ur: 'ٹیکسٹ فارمیٹنگ الفاظ اور حروف کی ظاہری شکل بہتر بنا کر دستاویز کو پرکشش اور پڑھنے میں آسان بناتی ہے۔' },
          sections: [
            {
              heading: { en: '1. Font Group & Attributes', ur: '1. فونٹ گروپ اور خصوصیات' },
              points: [
                { en: 'Font family & size (Calibri 11 default), Bold (Ctrl+B), Italic (Ctrl+I), Underline (Ctrl+U), Strikethrough, Subscript (H₂O), Superscript (x²), Highlight, and Color.', ur: 'فونٹ، سائز، بولڈ، اٹالک، انڈر لائن، اسٹرائیک تھرو، سب/سپر اسکرپٹ، ہائی لائٹ اور رنگ۔' },
                { en: 'Change Case (Shift+F3) switches between UPPERCASE, lowercase, and Capitalize Each Word.', ur: 'Change Case (Shift+F3) سے بڑے اور چھوٹے حروف بدلے جاتے ہیں۔' },
              ],
            },
            {
              heading: { en: '2. Character Spacing (Advanced Font Tab)', ur: '2. کریکٹر اسپیسنگ' },
              points: [
                { en: 'Expanded spacing widens gaps between letters (good for poster titles); Condensed tightens gaps slightly to fit text.', ur: 'Expanded حروف کے درمیان جگہ بڑھاتا ہے جبکہ Condensed کم کرتا ہے۔' },
              ],
            },
            {
              heading: { en: '3. Format Painter, Styles, WordArt & Clear Formatting', ur: '3. فارمیٹ پینٹر، اسٹائلز، ورڈ آرٹ اور کلیئر فارمیٹنگ' },
              points: [
                { en: 'Format Painter copies styling cleanly across headings (double-click for repeated painting).', ur: 'فارمیٹ پینٹر سے یکساں اسٹائل دیگر جگہوں پر لگایا جاتا ہے۔' },
                { en: 'Styles ensure uniform titles/headings throughout long reports.', ur: 'اسٹائلز سے پوری رپورٹ کی ہیڈنگز ایک جیسی رہتی ہیں۔' },
                { en: 'WordArt produces decorative stylized headings; Clear All Formatting resets messed-up pasted text back to Normal instantly.', ur: 'ورڈ آرٹ آرائشی عنوانات بناتا ہے جبکہ کلیئر فارمیٹنگ غیر ضروری اسٹائل فوراً صاف کر دیتا ہے۔' },
              ],
            },
          ],
          conclusion: { en: 'Smart use of text formatting creates polished business documents while saving hours of manual editing.', ur: 'ٹیکسٹ فارمیٹنگ کے درست استعمال سے دستاویزات پیشہ ورانہ اور خوبصورت بنتی ہیں۔' },
          markingGuide: [
            { part: 'Introduction', marks: 1 },
            { part: 'Font group & attributes + shortcuts', marks: 3 },
            { part: 'Character Spacing', marks: 1.5 },
            { part: 'Format Painter, Styles, WordArt, Clear Formatting', marks: 3.5 },
            { part: 'Conclusion', marks: 1 },
          ],
        },
      ],
      mcqs: [
        { id: 'm23-1', difficulty: 'Easy', question: { en: 'Which chemical formula uses Subscript formatting?', ur: 'کون سا کیمیائی فارمولا سب اسکرپٹ کی مثال ہے؟' }, options: ['x²', 'E=mc²', '10th', 'H₂O'], correctIndex: 3, explanation: { en: 'The "2" in H₂O sits below the baseline (Subscript).', ur: 'H₂O میں 2 لائن سے نیچے ہے جو سب اسکرپٹ ہے۔' } },
        { id: 'm23-2', difficulty: 'Medium', question: { en: 'What stops Format Painter after double-clicking it?', ur: 'ڈبل کلک شدہ فارمیٹ پینٹر کو کس کی سے بند کرتے ہیں؟' }, options: ['Esc', 'Enter', 'Tab', 'Delete'], correctIndex: 0, explanation: { en: 'Press Esc (or click Format Painter again) to turn off continuous painting.', ur: 'فارمیٹ پینٹر بند کرنے کے لیے Esc دبائیں۔' } },
        { id: 'm23-3', difficulty: 'Medium', question: { en: 'Which shortcut cycles text case (UPPER / lower / Capitalize)?', ur: 'ٹیکسٹ کیس بدلنے کی شارٹ کٹ کی کون سی ہے؟' }, options: ['Ctrl + D', 'Shift + F3', 'Ctrl + Shift + L', 'Alt + F3'], correctIndex: 1, explanation: { en: 'Shift+F3 cycles selected text through three capitalization cases.', ur: 'Shift+F3 سے بڑے/چھوٹے حروف بدلتے ہیں۔' } },
        { id: 'm23-4', difficulty: 'Easy', question: { en: 'WordArt is located on which Ribbon tab in Word 2016?', ur: 'ورڈ 2016 میں WordArt کس ٹیب میں ہوتا ہے؟' }, options: ['Layout', 'Review', 'Insert', 'View'], correctIndex: 2, explanation: { en: 'Go to Insert → Text group → WordArt.', ur: 'WordArt، Insert ٹیب کے Text گروپ میں ہوتا ہے۔' } },
      ],
    },
    {
      id: 't2-4',
      chapterId: 'ch2',
      number: '2.4',
      title: { en: 'Paragraph Formatting', ur: 'پیراگراف فارمیٹنگ' },
      summary: {
        en: 'Alignment, four types of indents (Left, Right, First Line, Hanging), line spacing, paragraph spacing, bulleted/numbered lists, and multi-level sub-lists.',
        ur: 'الائنمنٹ، چار قسم کے انڈینٹس (لیفٹ، رائٹ، فرسٹ لائن، ہینگنگ)، لائن اسپیسنگ، پیراگراف اسپیسنگ، بلٹس/نمبرنگ اور سب لسٹس۔',
      },
      officialPoints: [
        'Paragraph Alignment (Left, Center, Right, Justify)',
        'Left & Right Indent',
        'First Line Indent',
        'Hanging Indent',
        'Line Spacing (1.0, 1.15, 1.5, 2.0)',
        'Paragraph Spacing (Before / After)',
        'Bulleted, Numbered & Multi-Level Sub-Lists',
      ],
      diagramIds: ['word-indents'],
      sections: [
        {
          outlineCode: '2.4',
          title: { en: 'Alignment, Indents, Spacing & Lists', ur: 'الائنمنٹ، انڈینٹس، اسپیسنگ اور لسٹس' },
          points: [
            { heading: { en: 'Alignment (4 Options)', ur: 'الائنمنٹ کی 4 اقسام' }, body: { en: 'Left (Ctrl+L) for standard English; Center (Ctrl+E) for titles; Right (Ctrl+R) for dates/signatures; Justify (Ctrl+J) aligns both left and right edges straight like a book.', ur: 'Left (بائیں)، Center (درمیان)، Right (دائیں) اور Justify (دونوں کنارے برابر جیسے کتابوں میں)۔' }, code: 'Ctrl+L / E / R / J' },
            { heading: { en: 'Four Paragraph Indents', ur: 'چار پیراگراف انڈینٹس' }, body: { en: 'Left Indent shifts entire paragraph right; Right Indent pulls right edge inward; First Line Indent indents only line 1; Hanging Indent keeps line 1 left and pushes lines 2+ inward (Ctrl+T).', ur: 'Left تمام لائنیں اندر، Right دائیں کنارے سے اندر، First Line صرف پہلی لائن اندر اور Hanging پہلی لائن باہر رکھ کر باقی اندر کرتا ہے۔' } },
            { heading: { en: 'Line vs Paragraph Spacing', ur: 'لائن بمقابلہ پیراگراف اسپیسنگ' }, body: { en: 'Line spacing controls vertical gap BETWEEN lines inside a paragraph (Single Ctrl+1, 1.5 lines Ctrl+5, Double Ctrl+2). Paragraph spacing adds Before/After gap between separate paragraphs without pressing extra Enter keys.', ur: 'Line Spacing ایک ہی پیراگراف کی لائنوں کا درمیانی فاصلہ ہے جبکہ Paragraph Spacing دو الگ پیراگرافوں کے درمیان فاصلہ (Before/After) ہے۔' } },
            { heading: { en: 'Bulleted, Numbered & Sub-Lists', ur: 'بلٹس، نمبرنگ اور سب لسٹس' }, body: { en: 'Use bullets for unordered points and numbers for ordered steps. Press Tab to create a nested sub-list level; press Shift+Tab to promote back up one level.', ur: 'بغیر ترتیب والے نکات کے لیے بلٹس اور ترتیب وار مراحل کے لیے نمبرنگ لگائیں۔ سب لسٹ بنانے کے لیے Tab اور واپس اوپر آنے کے لیے Shift+Tab دبائیں۔' } },
          ],
        },
      ],
      keyPoints: [
        { en: 'Justify (Ctrl+J) straightens BOTH left and right paragraph margins.', ur: 'Justify (Ctrl+J) پیراگراف کے دونوں کنارے سیدھے کر دیتا ہے۔' },
        { en: 'Line Spacing shortcuts: Ctrl+1 (Single), Ctrl+5 (1.5), Ctrl+2 (Double).', ur: 'لائن اسپیسنگ: Ctrl+1 (سنگل)، Ctrl+5 (1.5)، Ctrl+2 (ڈبل)۔' },
        { en: 'Tab indents a list item into a sub-list; Shift+Tab pulls it back.', ur: 'لسٹ میں Tab سے سب لسٹ بنتی ہے اور Shift+Tab سے واپس آتی ہے۔' },
      ],
      shortQAs: [
        { id: 'sq24-1', outlineRef: '2.4', marks: 3, question: { en: 'Differentiate between First Line Indent and Hanging Indent.', ur: 'فرسٹ لائن انڈینٹ اور ہینگنگ انڈینٹ میں کیا فرق ہے؟' }, answer: { en: 'First Line Indent shifts only the first line of a paragraph inward (used in essays/letters). Hanging Indent keeps the first line at the left margin while moving the second and subsequent lines inward (used in references and bibliographies).', ur: 'فرسٹ لائن انڈینٹ صرف پہلی لائن کو اندر دھکیلتا ہے (مضامین کے لیے) جبکہ ہینگنگ انڈینٹ پہلی لائن باہر رکھ کر باقی لائنوں کو اندر کرتا ہے (حوالہ جات کے لیے)۔' }, shortcut: 'Ctrl + T (Hanging)' },
        { id: 'sq24-2', outlineRef: '2.4', marks: 2, question: { en: 'Write the keyboard shortcuts for Single, 1.5, and Double line spacing.', ur: 'سنگل، 1.5 اور ڈبل لائن اسپیسنگ کی شارٹ کٹ کیز لکھیں۔' }, answer: { en: 'Single (1.0): Ctrl+1 | 1.5 Lines: Ctrl+5 | Double (2.0): Ctrl+2.', ur: 'سنگل: Ctrl+1 | 1.5 لائنز: Ctrl+5 | ڈبل: Ctrl+2۔' } },
        { id: 'sq24-3', outlineRef: '2.4', marks: 2, question: { en: 'How do you create a sub-list inside a numbered list?', ur: 'نمبر والی لسٹ کے اندر سب لسٹ کیسے بنائی جاتی ہے؟' }, answer: { en: 'Press Enter to start the next item, then press the Tab key to indent it into a sub-level (e.g., 1.1 or a.). Press Shift+Tab to move back out.', ur: 'اگلی لائن پر آ کر Tab دبائیں تو وہ سب لسٹ بن جائے گی؛ واپس باہر آنے کے لیے Shift+Tab دبائیں۔' } },
      ],
      longQAs: [
        {
          id: 'lq24-1',
          marks: 10,
          question: { en: 'Explain Paragraph Formatting in MS Word 2016 covering alignment, indents, spacing, and lists with a labelled indent diagram.', ur: 'الائنمنٹ، انڈینٹس، اسپیسنگ اور لسٹس کی وضاحت کرتے ہوئے لیبل شدہ ڈایاگرام کے ساتھ پیراگراف فارمیٹنگ بیان کریں۔' },
          intro: { en: 'In Word, a paragraph is any block of text ending with Enter. Paragraph formatting controls how lines align, indent, space apart, and list inside the page margins.', ur: 'ورڈ میں Enter دبانے تک کا تمام متن ایک پیراگراف کہلاتا ہے۔ پیراگراف فارمیٹنگ لائنوں کی سمت، انڈینٹ، فاصلے اور فہرست سازی کو کنٹرول کرتی ہے۔' },
          diagramId: 'word-indents',
          sections: [
            {
              heading: { en: '1. Alignment & Indentation', ur: '1. الائنمنٹ اور انڈینٹس' },
              points: [
                { en: 'Alignment: Left (Ctrl+L), Center (Ctrl+E), Right (Ctrl+R), Justify (Ctrl+J).', ur: 'الائنمنٹ: بائیں، درمیان، دائیں اور جسٹیفائی۔' },
                { en: 'Indents: Left Indent, Right Indent, First Line Indent, and Hanging Indent (Ctrl+T).', ur: 'چار انڈینٹس: لیفٹ، رائٹ، فرسٹ لائن اور ہینگنگ انڈینٹ۔' },
              ],
            },
            {
              heading: { en: '2. Line Spacing & Paragraph Spacing', ur: '2. لائن اور پیراگراف اسپیسنگ' },
              points: [
                { en: 'Line spacing adjusts gaps inside a paragraph (Ctrl+1, Ctrl+5, Ctrl+2). Paragraph spacing adds clean Before/After gaps between paragraphs.', ur: 'لائن اسپیسنگ اندرونی لائنوں کا فاصلہ اور پیراگراف اسپیسنگ دو پیراگرافوں کے درمیان فاصلہ ہے۔' },
              ],
            },
            {
              heading: { en: '3. Bulleted, Numbered & Multi-Level Lists', ur: '3. بلٹس، نمبرنگ اور ملٹی لیول لسٹس' },
              points: [
                { en: 'Bullets organize unordered points; Numbers organize steps; Tab / Shift+Tab builds nested sub-lists cleanly.', ur: 'بلٹس عام نکات، نمبرز ترتیب وار مراحل اور Tab سے سب لسٹس بنتی ہیں۔' },
              ],
            },
          ],
          conclusion: { en: 'Clean paragraph formatting gives reports and exams a structured, book-like layout without using messy manual spaces.', ur: 'معیاری پیراگراف فارمیٹنگ بغیر اضافی اسپیس دبائے دستاویز کو کتاب جیسی ترتیب دیتی ہے۔' },
          markingGuide: [
            { part: 'Introduction & 4 alignments', marks: 2 },
            { part: '4 indents + ruler diagram', marks: 4 },
            { part: 'Line vs paragraph spacing', marks: 2 },
            { part: 'Lists & conclusion', marks: 2 },
          ],
        },
      ],
      mcqs: [
        { id: 'm24-1', difficulty: 'Easy', question: { en: 'Which shortcut aligns a paragraph evenly against both left and right margins?', ur: 'کون سی شارٹ کٹ کی پیراگراف کے دونوں کنارے برابر کرتی ہے؟' }, options: ['Ctrl + L', 'Ctrl + E', 'Ctrl + J', 'Ctrl + R'], correctIndex: 2, explanation: { en: 'Ctrl+J applies Justify alignment.', ur: 'Ctrl+J سے Justify الائنمنٹ لگتی ہے۔' } },
        { id: 'm24-2', difficulty: 'Medium', question: { en: 'Ctrl+5 in Word sets line spacing to:', ur: 'ورڈ میں Ctrl+5 سے لائن اسپیسنگ کیا سیٹ ہوتی ہے؟' }, options: ['Single (1.0)', '1.5 lines', 'Double (2.0)', 'Triple (3.0)'], correctIndex: 1, explanation: { en: 'Ctrl+1 = Single, Ctrl+5 = 1.5 lines, Ctrl+2 = Double.', ur: 'Ctrl+5 سے 1.5 لائن اسپیسنگ لگتی ہے۔' } },
        { id: 'm24-3', difficulty: 'Medium', question: { en: 'In which indent does line 1 stay left while line 2 onwards moves inward?', ur: 'کس انڈینٹ میں پہلی لائن باہر اور باقی لائنیں اندر ہوتی ہیں؟' }, options: ['Hanging Indent', 'First Line Indent', 'Right Indent', 'Center Indent'], correctIndex: 0, explanation: { en: 'Hanging Indent hangs line 1 further left than lines 2+.', ur: 'ہینگنگ انڈینٹ پہلی لائن کو بائیں کنارے پر رکھتا ہے۔' } },
        { id: 'm24-4', difficulty: 'Easy', question: { en: 'Inside a list, pressing Tab creates a:', ur: 'لسٹ کے اندر Tab دبانے سے کیا بنتا ہے؟' }, options: ['Page Break', 'New table', 'Footer', 'Sub-list level'], correctIndex: 3, explanation: { en: 'Tab indents the item down one level; Shift+Tab promotes it back.', ur: 'Tab سے ذیلی لسٹ (Sub-list) بنتی ہے۔' } },
      ],
    },
    {
      id: 't2-5',
      chapterId: 'ch2',
      number: '2.5',
      title: { en: 'Page Formatting and Printing', ur: 'پیج فارمیٹنگ اور پرنٹنگ' },
      summary: {
        en: 'Layout tab controls: Margins, Orientation, Paper Size, Columns, Page Break vs Section Break, Printer selection, and Print settings.',
        ur: 'Layout ٹیب کے آپشنز: مارجنز، اوریئنٹیشن، پیپر سائز، کالمز، پیج بریک بمقابلہ سیکشن بریک، پرنٹر کا انتخاب اور پرنٹ سیٹنگز۔',
      },
      officialPoints: [
        'The Layout Tab',
        'Margins (Top, Bottom, Left, Right)',
        'Orientation (Portrait & Landscape)',
        'Paper Size (A4, Letter, Legal)',
        'Newspaper Columns',
        'Page Breaks & Section Breaks',
        'Printer Selection & Print Settings (Copies, Range, Both Sides)',
      ],
      diagramIds: ['word-page-layout'],
      sections: [
        {
          outlineCode: '2.5',
          title: { en: 'Layout Tab & Printing Controls', ur: 'لے آؤٹ ٹیب اور پرنٹنگ کنٹرولز' },
          points: [
            { heading: { en: 'Margins', ur: 'مارجنز' }, body: { en: 'Blank border space around printed text (Top, Bottom, Left, Right). Normal preset = 1 inch on all four sides. Mirror margins are used for double-sided books.', ur: 'کاغذ کے کناروں اور تحریر کے درمیان خالی جگہ۔ Normal مارجن چاروں طرف 1 انچ ہوتا ہے۔' } },
            { heading: { en: 'Orientation & Paper Size', ur: 'اوریئنٹیشن اور پیپر سائز' }, body: { en: 'Portrait (vertical, default for letters) vs Landscape (horizontal, ideal for wide tables/certificates). Common sizes: A4 (8.27×11.69"), Letter (8.5×11"), Legal (8.5×14").', ur: 'Portrait کھڑا اور Landscape آڑا صفحہ ہوتا ہے۔ عام سائز: A4، Letter اور Legal۔' } },
            { heading: { en: 'Columns', ur: 'کالمز' }, body: { en: 'Splits text vertically into Two, Three, Left, or Right newspaper-style columns with optional dividing line between them.', ur: 'متن کو اخبار کی طرح دو یا زیادہ عمودی کالموں میں تقسیم کرتا ہے۔' } },
            { heading: { en: 'Page Break vs Section Break', ur: 'پیج بریک بمقابلہ سیکشن بریک' }, body: { en: 'Page Break (Ctrl+Enter) simply moves content to a new page with the same layout. Section Break (Next Page / Continuous) creates an independent section so one page can be Portrait and the next Landscape, or have different headers/footers.', ur: 'Page Break صرف اگلا صفحہ شروع کرتا ہے۔ Section Break الگ سیکشن بنا کر ایک ہی فائل میں مختلف اوریئنٹیشن، مارجن یا ہیڈر لگانے کی سہولت دیتا ہے۔' }, code: 'Ctrl + Enter' },
            { heading: { en: 'Printer & Print Settings (Ctrl+P)', ur: 'پرنٹر اور پرنٹ سیٹنگز' }, body: { en: 'Choose target printer (or Microsoft Print to PDF), number of Copies, Collated vs Uncollated, Pages (e.g., 1-3, 5), Print One Sided vs Both Sides, and Pages Per Sheet.', ur: 'پرنٹر منتخب کریں، کاپیوں کی تعداد، صفحات کی حد (مثلاً 1-3, 5)، سنگل یا ڈبل سائیڈ پرنٹ سیٹ کریں۔' } },
          ],
        },
      ],
      keyPoints: [
        { en: 'Normal Margin = 1 inch all sides; A4 size = 8.27 × 11.69 inches.', ur: 'نارمل مارجن 1 انچ اور A4 پیپر 8.27×11.69 انچ ہوتا ہے۔' },
        { en: 'Use Section Break (NOT Page Break) to mix Portrait and Landscape inside one Word file.', ur: 'ایک ہی فائل میں Portrait اور Landscape ملانے کے لیے Section Break لگاتے ہیں۔' },
      ],
      shortQAs: [
        { id: 'sq25-1', outlineRef: '2.5', marks: 3, question: { en: 'What is the difference between Page Break and Section Break?', ur: 'پیج بریک اور سیکشن بریک میں کیا فرق ہے؟' }, answer: { en: 'A Page Break (Ctrl+Enter) simply forces text onto a fresh page while sharing the same layout, margins, and headers. A Section Break divides the document into independent parts so each section can use its own orientation, margins, columns, or header/footer.', ur: 'پیج بریک (Ctrl+Enter) صرف اگلا صفحہ شروع کرتا ہے جبکہ سیکشن بریک دستاویز کو الگ حصوں میں تقسیم کرتا ہے تاکہ مختلف صفحات پر الگ اوریئنٹیشن، مارجن یا ہیڈر لگ سکے۔' }, shortcut: 'Ctrl + Enter' },
        { id: 'sq25-2', outlineRef: '2.5', marks: 2, question: { en: 'Explain Portrait and Landscape page orientations.', ur: 'Portrait اور Landscape اوریئنٹیشن کی وضاحت کریں۔' }, answer: { en: 'Portrait prints vertically (taller than wide—letters, applications). Landscape prints horizontally (wider than tall—wide tables, charts, certificates).', ur: 'Portrait کھڑا صفحہ ہے (خطوط کے لیے) اور Landscape آڑا صفحہ ہے (چوڑے ٹیبلز اور سرٹیفیکیٹس کے لیے)۔' } },
        { id: 'sq25-3', outlineRef: '2.5', marks: 2, question: { en: 'What does "Collate" mean in Print Settings?', ur: 'پرنٹ سیٹنگز میں Collate کا کیا مطلب ہے؟' }, answer: { en: 'When printing 3 copies of a 4-page document, Collated prints full sets in order (1-2-3-4, 1-2-3-4, 1-2-3-4). Uncollated prints grouped pages (1-1-1, 2-2-2...).', ur: 'Collated سے پورے مکمل سیٹ ترتیب سے پرنٹ ہوتے ہیں (1-2-3-4، 1-2-3-4)۔ Uncollated سے ایک صفحے کی تمام کاپیاں اکٹھی نکلتی ہیں۔' } },
      ],
      longQAs: [
        {
          id: 'lq25-1',
          marks: 10,
          question: { en: 'Explain Page Formatting and Printing options in MS Word 2016 with a diagram.', ur: 'ڈایاگرام کے ساتھ ایم ایس ورڈ 2016 میں پیج فارمیٹنگ اور پرنٹنگ آپشنز بیان کریں۔' },
          intro: { en: 'Before printing any official report or letter, page formatting under the Layout tab ensures text fits cleanly on physical paper without awkward splits or cut-off tables.', ur: 'پرنٹ کرنے سے پہلے Layout ٹیب میں پیج فارمیٹنگ اس بات کو یقینی بناتی ہے کہ تحریر کاغذ پر خوبصورت اور درست طریقے سے آئے۔' },
          diagramId: 'word-page-layout',
          sections: [
            {
              heading: { en: '1. Page Setup Options', ur: '1. پیج سیٹ اپ آپشنز' },
              points: [
                { en: 'Margins (Normal = 1", Narrow = 0.5", Custom).', ur: 'مارجنز (نارمل 1 انچ، نیرو 0.5 انچ یا کسٹم)۔' },
                { en: 'Orientation: Portrait vs Landscape; Paper Size: A4, Letter, Legal.', ur: 'اوریئنٹیشن (Portrait/Landscape) اور پیپر سائز (A4/Letter/Legal)۔' },
                { en: 'Columns for newsletters/brochures; Page Breaks (Ctrl+Enter) and Section Breaks for independent layouts.', ur: 'اخبار طرز کالمز، پیج بریک اور سیکشن بریک۔' },
              ],
            },
            {
              heading: { en: '2. Printing Options (Backstage Ctrl+P)', ur: '2. پرنٹنگ آپشنز (Ctrl+P)' },
              points: [
                { en: 'Select printer or PDF export, specify Copies, choose Custom Page Range (e.g., 1-3, 6), set One/Both Sides, Collated, and inspect live Print Preview before printing.', ur: 'پرنٹر انتخاب، کاپیاں، پیج رینج، ڈبل سائیڈ، Collate اور پرنٹ پریویو چیک کرنا۔' },
              ],
            },
          ],
          conclusion: { en: 'Checking Print Preview and page setup saves wasted paper and delivers crisp official documents.', ur: 'پرنٹ پریویو چیک کرنے سے کاغذ ضائع نہیں ہوتا اور معیاری پرنٹ نکلتا ہے۔' },
          markingGuide: [
            { part: 'Introduction', marks: 1 },
            { part: 'Margins, Orientation, Size, Columns', marks: 3 },
            { part: 'Page vs Section Break + diagram', marks: 3 },
            { part: 'Print settings & conclusion', marks: 3 },
          ],
        },
      ],
      mcqs: [
        { id: 'm25-1', difficulty: 'Easy', question: { en: 'Which shortcut inserts a Page Break immediately?', ur: 'فوری پیج بریک ڈالنے کی شارٹ کٹ کی کون سی ہے؟' }, options: ['Ctrl + Enter', 'Shift + Enter', 'Alt + Enter', 'Ctrl + Space'], correctIndex: 0, explanation: { en: 'Ctrl+Enter starts a new page immediately.', ur: 'Ctrl+Enter فوراً نیا صفحہ شروع کرتا ہے۔' } },
        { id: 'm25-2', difficulty: 'Medium', question: { en: 'To make only page 3 Landscape while pages 1–2 stay Portrait, insert a:', ur: 'اگر صفحہ 1–2 Portrait اور صفحہ 3 Landscape رکھنا ہو تو کیا ڈالیں گے؟' }, options: ['Page Break', 'Line Break', 'Column Break', 'Section Break (Next Page)'], correctIndex: 3, explanation: { en: 'Section Break isolates page setup settings per section.', ur: 'مختلف اوریئنٹیشن کے لیے Section Break ضروری ہے۔' } },
        { id: 'm25-3', difficulty: 'Easy', question: { en: 'What is the width × height of A4 paper?', ur: 'A4 پیپر کی چوڑائی اور لمبائی کتنی ہوتی ہے؟' }, options: ['8.5 × 11 inches', '8.27 × 11.69 inches', '8.5 × 14 inches', '11 × 17 inches'], correctIndex: 1, explanation: { en: 'A4 = 8.27×11.69"; Letter = 8.5×11"; Legal = 8.5×14".', ur: 'A4 کا سائز 8.27×11.69 انچ ہے۔' } },
        { id: 'm25-4', difficulty: 'Easy', question: { en: 'Margins and Orientation are found under which Ribbon tab in Word 2016?', ur: 'ورڈ 2016 میں Margins اور Orientation کس ٹیب میں ہیں؟' }, options: ['Home', 'Insert', 'Layout', 'Review'], correctIndex: 2, explanation: { en: 'Word 2016 renamed Page Layout to the Layout tab.', ur: 'ورڈ 2016 میں یہ آپشنز Layout ٹیب میں ہوتے ہیں۔' } },
      ],
    },
    {
      id: 't2-6',
      chapterId: 'ch2',
      number: '2.6',
      title: { en: 'Creating Tables', ur: 'ٹیبلز بنانا' },
      summary: {
        en: 'Inserting tables via grid or dialog box, Table Tools contextual tabs, AutoFit, resizing rows/columns, merging cells, and splitting cells.',
        ur: 'گرڈ یا ڈائیلاگ باکس سے ٹیبل بنانا، ٹیبل ٹولز ٹیبز، آٹو فٹ، سائز تبدیل کرنا، سیلز کو ملانا (Merge) اور تقسیم کرنا (Split)۔',
      },
      officialPoints: [
        'Inserting a Table (Grid & Insert Table Dialog)',
        'Table Tools (Design & Layout contextual tabs)',
        'AutoFit Options (Contents, Window, Fixed)',
        'Resizing Rows and Columns',
        'Merging Cells & Splitting Cells',
      ],
      diagramIds: ['word-table-ops'],
      sections: [
        {
          outlineCode: '2.6',
          title: { en: 'Working with Tables in Word 2016', ur: 'ورڈ 2016 میں ٹیبلز کے ساتھ کام' },
          points: [
            { heading: { en: 'What is a Table & How to Insert', ur: 'ٹیبل کیا ہے اور کیسے بنائیں' }, body: { en: 'A table organizes data into horizontal Rows and vertical Columns; their intersection is called a Cell. Insert via Insert → Table (quick grid up to 10×8, or Insert Table Dialog for exact rows/columns).', ur: 'ٹیبل ڈیٹا کو قطاروں (Rows) اور کالموں (Columns) میں رکھتا ہے۔ قطار اور کالم کے ملنے کی جگہ Cell کہلاتی ہے۔ Insert → Table سے بنائیں۔' } },
            { heading: { en: 'Navigating Cells', ur: 'سیلز میں حرکت' }, body: { en: 'Press Tab to jump right, Shift+Tab to jump left. Pressing Tab inside the VERY LAST cell automatically inserts a brand-new row!', ur: 'آگے جانے کے لیے Tab اور پیچھے آنے کے لیے Shift+Tab دبائیں۔ آخری سیل میں Tab دبانے سے نئی قطار خودکار بن جاتی ہے۔' } },
            { heading: { en: 'Table Tools & AutoFit', ur: 'ٹیبل ٹولز اور آٹو فٹ' }, body: { en: 'Clicking inside a table shows contextual Design (styles, shading, borders) and Layout tabs. AutoFit Contents hugs text width; AutoFit Window stretches to page margins; Fixed Column Width keeps widths locked.', ur: 'ٹیبل پر کلک کرتے ہی Design اور Layout ٹیبز آ جاتے ہیں۔ AutoFit Contents، Window اور Fixed Column Width چوڑائی منظم کرتے ہیں۔' } },
            { heading: { en: 'Merge Cells & Split Cells', ur: 'مرج سیلز اور اسپلٹ سیلز' }, body: { en: 'Merge Cells combines two or more selected cells into one large heading cell. Split Cells divides one selected cell into multiple rows/columns. Distribute Rows/Columns evenly equalizes sizes.', ur: 'Merge Cells متعدد سیلز کو ملا کر ایک بناتا ہے اور Split Cells ایک سیل کو کئی حصوں میں تقسیم کرتا ہے۔' } },
          ],
        },
      ],
      keyPoints: [
        { en: 'Pressing Tab inside the last cell adds a new row automatically.', ur: 'آخری سیل میں Tab دبانے سے نئی قطار خود بخود جڑ جاتی ہے۔' },
        { en: 'Merge = combine many cells → 1; Split = divide 1 cell → many.', ur: 'Merge کئی سیلز کو 1 بناتا ہے؛ Split ایک سیل کو کئی حصوں میں بانٹتا ہے۔' },
      ],
      shortQAs: [
        { id: 'sq26-1', outlineRef: '2.6', marks: 3, question: { en: 'Differentiate between Merge Cells and Split Cells.', ur: 'Merge Cells اور Split Cells میں کیا فرق ہے؟' }, answer: { en: 'Merge Cells combines two or more selected cells into a single cell (useful for spanning titles across columns). Split Cells divides a single cell into two or more smaller rows or columns.', ur: 'Merge Cells دو یا زیادہ سیلز کو ملا کر ایک بڑا سیل بناتا ہے، جبکہ Split Cells ایک سیل کو متعدد چھوٹی قطاروں یا کالموں میں تقسیم کرتا ہے۔' } },
        { id: 'sq26-2', outlineRef: '2.6', marks: 2, question: { en: 'How do you quickly add a new row at the bottom of a Word table?', ur: 'ورڈ ٹیبل کے آخر میں فوراً نئی قطار کیسے شامل کی جاتی ہے؟' }, answer: { en: 'Click inside the bottom-right (very last) cell of the table and press the Tab key once.', ur: 'ٹیبل کے سب سے آخری (نیچے دائیں) سیل میں کلک کر کے Tab کی دبائیں۔' }, shortcut: 'Tab' },
        { id: 'sq26-3', outlineRef: '2.6', marks: 2, question: { en: 'Name the three AutoFit options for Word tables.', ur: 'ورڈ ٹیبل کے تین AutoFit آپشنز کے نام لکھیں۔' }, answer: { en: '(1) AutoFit Contents, (2) AutoFit Window, and (3) Fixed Column Width.', ur: '(1) AutoFit Contents، (2) AutoFit Window اور (3) Fixed Column Width۔' } },
      ],
      longQAs: [
        {
          id: 'lq26-1',
          marks: 10,
          question: { en: 'Explain how to create, format, resize, merge, and split tables in Microsoft Word 2016 with a diagram.', ur: 'ڈایاگرام کے ساتھ ورڈ 2016 میں ٹیبل بنانے، فارمیٹ کرنے، سائز بدلنے، مرج اور اسپلٹ کرنے کا طریقہ لکھیں۔' },
          intro: { en: 'Tables organize structured information such as timetables, marksheets, invoices, and directories cleanly into rows, columns, and cells.', ur: 'ٹیبلز ٹائم ٹیبل، مارک شیٹ اور بل جیسی معلومات کو صاف اور منظم انداز میں قطاروں اور کالموں میں پیش کرتے ہیں۔' },
          diagramId: 'word-table-ops',
          sections: [
            {
              heading: { en: 'Creating & Formatting Steps', ur: 'بنانے اور فارمیٹ کرنے کے مراحل' },
              points: [
                { en: 'Insert → Table → drag grid or open Insert Table dialog to specify exact columns/rows.', ur: 'Insert → Table سے گرڈ یا ڈائیلاگ کے ذریعے ٹیبل شامل کریں۔' },
                { en: 'Use Table Tools → Design for Table Styles, Shading, and Borders.', ur: 'Table Tools → Design سے اسٹائلز اور بارڈرز لگائیں۔' },
                { en: 'Use Table Tools → Layout for AutoFit (Contents/Window/Fixed), Distribute Rows/Columns, Merge Cells, Split Cells, and Text Alignment inside cells.', ur: 'Table Tools → Layout سے AutoFit، سائز، مرج، اسپلٹ اور سیل الائنمنٹ سیٹ کریں۔' },
              ],
            },
          ],
          conclusion: { en: 'Well-structured tables make complex data easy to scan, compare, and print.', ur: 'منظم ٹیبلز پیچیدہ ڈیٹا کا موازنہ اور پرنٹنگ آسان بنا دیتے ہیں۔' },
          markingGuide: [
            { part: 'Introduction & table parts', marks: 1.5 },
            { part: 'Inserting & navigating', marks: 2 },
            { part: 'AutoFit & resizing', marks: 2 },
            { part: 'Merge & Split + diagram', marks: 3.5 },
            { part: 'Conclusion', marks: 1 },
          ],
        },
      ],
      mcqs: [
        { id: 'm26-1', difficulty: 'Easy', question: { en: 'The intersection of a row and a column in a table is called a:', ur: 'ٹیبل میں قطار اور کالم کے ملنے کی جگہ کیا کہلاتی ہے؟' }, options: ['Field', 'Cell', 'Gridline', 'Margin'], correctIndex: 1, explanation: { en: 'Every box formed by a row meeting a column is a Cell.', ur: 'قطار اور کالم کے تقاطع سے سیل بنتا ہے۔' } },
        { id: 'm26-2', difficulty: 'Easy', question: { en: 'Which action combines 3 selected header cells into 1 wide title cell?', ur: '3 منتخب ہیڈر سیلز کو ملا کر 1 بڑا سیل بنانے کے لیے کون سا آپشن استعمال ہوتا ہے؟' }, options: ['Split Cells', 'AutoFit', 'Merge Cells', 'Distribute Columns'], correctIndex: 2, explanation: { en: 'Merge Cells joins multiple selected cells into one.', ur: 'Merge Cells متعدد سیلز کو ایک بنا دیتا ہے۔' } },
        { id: 'm26-3', difficulty: 'Medium', question: { en: 'Which key moves backward to the previous cell inside a Word table?', ur: 'ورڈ ٹیبل میں پچھلے سیل پر واپس جانے کی شارٹ کٹ کی کیا ہے؟' }, options: ['Shift + Tab', 'Ctrl + Tab', 'Alt + Left', 'Tab'], correctIndex: 0, explanation: { en: 'Tab moves forward; Shift+Tab moves backward.', ur: 'Shift+Tab پچھلے سیل پر واپس لے جاتا ہے۔' } },
        { id: 'm26-4', difficulty: 'Medium', question: { en: 'Which two contextual tabs appear when you click inside a Word table?', ur: 'ورڈ ٹیبل پر کلک کرنے پر کون سے دو ٹیبز ظاہر ہوتے ہیں؟' }, options: ['Home & Insert', 'Design & Layout', 'Format & Data', 'Review & View'], correctIndex: 1, explanation: { en: 'Word 2016 shows Table Tools: Design and Layout.', ur: 'ٹیبل کے لیے Design اور Layout کے اضافی ٹیبز آتے ہیں۔' } },
      ],
    },
    {
      id: 't2-7',
      chapterId: 'ch2',
      number: '2.7',
      title: { en: 'Urdu Language Setting and Typing', ur: 'اردو لینگویج سیٹنگ اور ٹائپنگ' },
      summary: {
        en: 'Configuring Urdu in Windows 10/11 (built-in) and older Windows (Pak-Urdu Installer), Phonetic keyboard switching, Nastaleeq fonts, and Right-to-Left (RTL) text direction.',
        ur: 'ونڈوز 10/11 میں بلٹ اِن اردو اور پرانی ونڈوز میں پاک اردو انسٹالر کا طریقہ، فونیٹک کی بورڈ سوئچنگ، نستعلیق فونٹس اور دائیں سے بائیں (RTL) لکھائی۔',
      },
      officialPoints: [
        'Built-in Urdu setup in Windows 10/11',
        'Switching Keyboard Languages (Win+Space / Alt+Shift)',
        'Right-to-Left (RTL) Text Direction vs Right Align',
        'Urdu setup in Older Windows (Pak-Urdu Installer)',
        'Phonetic Keyboard Layout & Urdu Fonts',
      ],
      diagramIds: ['urdu-rtl-flow'],
      sections: [
        {
          outlineCode: '2.7',
          title: { en: 'Setting Up & Typing Urdu in MS Word 2016', ur: 'ورڈ 2016 میں اردو سیٹ اپ اور ٹائپنگ' },
          points: [
            { heading: { en: 'Windows 10 / 11 Built-In Method', ur: 'ونڈوز 10 / 11 میں بلٹ اِن طریقہ' }, body: { en: 'Open Settings → Time & Language → Language → Add a language → search "Urdu (Pakistan)" → Install. Enable the Phonetic keyboard layout if desired.', ur: 'Settings ← Time & Language ← Language ← Add a language ← "Urdu (Pakistan)" منتخب کر کے انسٹال کریں۔' } },
            { heading: { en: 'Older Windows (XP / 7 / 8) — Pak-Urdu Installer', ur: 'پرانی ونڈوز کے لیے پاک اردو انسٹالر' }, body: { en: 'Older Windows versions lack easy phonetic Urdu out of the box. Install Pak-Urdu Installer once and restart: it adds the phonetic keyboard plus Jameel Noori Nastaleeq font automatically.', ur: 'ونڈوز 7/8 یا XP میں Pak-Urdu Installer انسٹال کریں؛ یہ فونیٹک کی بورڈ اور جمیل نوری نستعلیق فونٹ دونوں خودکار انسٹال کر دیتا ہے۔' } },
            { heading: { en: 'Switching Between English & Urdu', ur: 'انگریزی اور اردو میں تبدیلی' }, body: { en: 'Press Windows + Spacebar (or Alt + Shift) to switch between ENG and UR on the taskbar language bar.', ur: 'کی بورڈ کو انگریزی اور اردو میں بدلنے کے لیے Win + Space یا Alt + Shift دبائیں۔' }, code: 'Win+Space / Alt+Shift' },
            { heading: { en: 'Right-to-Left (RTL) Text Direction', ur: 'دائیں سے بائیں (RTL) سمت' }, body: { en: 'Always click the Right-to-Left Text Direction button (¶←) in Home → Paragraph group when typing Urdu. RTL differs from Right Align: it keeps Urdu full stop (۔), numbers, and mixed English words in accurate reading order!', ur: 'اردو لکھتے وقت Home → Paragraph گروپ میں Right-to-Left Text Direction (¶←) بٹن ضرور دبائیں۔ یہ عام Right Align سے مختلف ہے کیونکہ یہ انگریزی الفاظ اور ختمہ (۔) درست جگہ رکھتا ہے۔' } },
            { heading: { en: 'Recommended Urdu Fonts', ur: 'معیاری اردو فونٹس' }, body: { en: 'Jameel Noori Nastaleeq (classic Pakistani newspaper look), Alvi Nastaleeq, Noto Nastaliq Urdu, or built-in Urdu Typesetting.', ur: 'جمیل نوری نستعلیق (معیاری پاکستانی طرز)، علوی نستعلیق، Noto Nastaliq Urdu یا Urdu Typesetting۔' } },
          ],
        },
      ],
      keyPoints: [
        { en: 'Win+Space or Alt+Shift switches keyboard language instantly.', ur: 'Win+Space یا Alt+Shift سے زبان فوری بدل جاتی ہے۔' },
        { en: 'RTL direction ≠ Right Align: always enable RTL for bilingual Urdu+English lines.', ur: 'RTL ڈائریکشن اور Right Align ایک چیز نہیں؛ اردو کے لیے RTL لازمی لگائیں۔' },
        { en: 'Phonetic layout maps Urdu letters by sound (A=ا, B=ب, P=پ, T=ت, K=ک).', ur: 'فونیٹک کی بورڈ آواز کے مطابق کام کرتا ہے (A=ا، B=ب، P=پ، T=ت)۔' },
      ],
      shortQAs: [
        { id: 'sq27-1', outlineRef: '2.7', marks: 3, question: { en: 'Write the steps to add Urdu in Windows 10/11 and switch languages.', ur: 'ونڈوز 10/11 میں اردو شامل کرنے اور زبان بدلنے کا طریقہ لکھیں۔' }, answer: { en: 'Go to Settings → Time & Language → Language → Add a language → select Urdu (Pakistan) and install. Switch anytime between English and Urdu using Win+Space or Alt+Shift.', ur: 'Settings ← Time & Language ← Language ← Add a language میں جا کر Urdu (Pakistan) انسٹال کریں۔ زبان بدلنے کے لیے Win+Space یا Alt+Shift دبائیں۔' }, shortcut: 'Win+Space / Alt+Shift' },
        { id: 'sq27-2', outlineRef: '2.7', marks: 3, question: { en: 'What is the difference between Right Align and Right-to-Left (RTL) text direction?', ur: 'Right Align اور Right-to-Left (RTL) سمت میں کیا فرق ہے؟' }, answer: { en: 'Right Align only pushes lines visually to the right margin while leaving punctuation/mixed English in LTR order. RTL changes the logical typing direction so Urdu text, numbers, brackets, and full stops (۔) flow naturally from right to left.', ur: 'Right Align صرف تحریر کو دائیں کنارے لگاتا ہے مگر انگریزی الفاظ اور ختمہ کی ترتیب بگاڑ دیتا ہے۔ RTL ٹائپنگ کی اصل سمت دائیں سے بائیں کرتا ہے تاکہ اردو، اعداد اور ختمہ (۔) بالکل درست آئیں۔' } },
        { id: 'sq27-3', outlineRef: '2.7', marks: 2, question: { en: 'What is Pak-Urdu Installer used for?', ur: 'پاک اردو انسٹالر کس لیے استعمال ہوتا ہے؟' }, answer: { en: 'It is a helper utility used primarily on older Windows versions (like Windows 7/8/XP) to install a Phonetic Urdu keyboard and Jameel Noori Nastaleeq font easily.', ur: 'پرانی ونڈوز (7/8/XP) میں آسانی سے فونیٹک اردو کی بورڈ اور جمیل نوری نستعلیق فونٹ انسٹال کرنے کے لیے استعمال ہوتا ہے۔' } },
      ],
      longQAs: [
        {
          id: 'lq27-1',
          marks: 10,
          question: { en: 'Explain how to configure Urdu language settings and type bilingual Urdu-English documents in MS Word 2016.', ur: 'ایم ایس ورڈ 2016 میں اردو لینگویج سیٹنگ کرنے اور اردو-انگریزی دو لسانی دستاویزات ٹائپ کرنے کا مکمل طریقہ لکھیں۔' },
          intro: { en: 'In Pakistan, official applications, notices, and exam papers frequently require clean Unicode Urdu inside MS Word 2016 alongside English headings and numbers.', ur: 'پاکستان میں سرکاری درخواستوں، نوٹسز اور تعلیمی کاغذات میں MS Word 2016 کے اندر انگریزی کے ساتھ صاف یونیکوڈ اردو ٹائپ کرنا ایک بنیادی ہنر ہے۔' },
          diagramId: 'urdu-rtl-flow',
          sections: [
            {
              heading: { en: '1. Installing Urdu (Modern vs Older Windows)', ur: '1. اردو انسٹال کرنے کے دو طریقے' },
              points: [
                { en: 'Windows 10/11: Settings → Time & Language → Language → Add Urdu (Pakistan) → Phonetic keyboard.', ur: 'ونڈوز 10/11: سیٹنگز کے ذریعے بلٹ اِن اردو پیک اور فونیٹک کی بورڈ شامل کریں۔' },
                { en: 'Older Windows (7/XP): Download & run Pak-Urdu Installer and restart the PC.', ur: 'پرانی ونڈوز: Pak-Urdu Installer چلا کر کمپیوٹر ری اسٹارٹ کریں۔' },
              ],
            },
            {
              heading: { en: '2. Switching, RTL Direction & Font Styling', ur: '2. سوئچنگ، RTL سمت اور فونٹ' },
              points: [
                { en: 'Press Win+Space or Alt+Shift to toggle ENG ⇄ UR.', ur: 'Win+Space یا Alt+Shift سے زبان بدلیں۔' },
                { en: 'Click Right-to-Left Text Direction (¶←) on Home → Paragraph group so punctuation (۔) and mixed English words stay ordered properly.', ur: 'Home → Paragraph سے RTL بٹن دبائیں تاکہ ختمہ اور انگریزی الفاظ صحیح جگہ رہیں۔' },
                { en: 'Choose Jameel Noori Nastaleeq or Urdu Typesetting with generous line spacing (1.5 or 1.8) for clean legibility.', ur: 'صاف پڑھائی کے لیے جمیل نوری نستعلیق اور مناسب لائن اسپیسنگ رکھیں۔' },
              ],
            },
          ],
          conclusion: { en: 'Proper Urdu setup eliminates the need for separate legacy typing tools and lets students create neat, searchable Unicode documents right inside Word 2016.', ur: 'درست اردو سیٹ اپ کے بعد کسی علیحدہ سافٹ ویئر کی ضرورت نہیں رہتی اور ورڈ 2016 میں ہی خوبصورت یونیکوڈ اردو دستاویزات بن جاتی ہیں۔' },
          markingGuide: [
            { part: 'Introduction', marks: 1 },
            { part: 'Windows 10/11 + Pak-Urdu Installer steps', marks: 3 },
            { part: 'Language switching + RTL vs Right Align', marks: 3 },
            { part: 'Fonts & diagram', marks: 2 },
            { part: 'Conclusion', marks: 1 },
          ],
        },
      ],
      mcqs: [
        { id: 'm27-1', difficulty: 'Easy', question: { en: 'Which shortcut quickly switches between English and Urdu keyboards in Windows 10/11?', ur: 'ونڈوز 10/11 میں انگریزی اور اردو کی بورڈ کے درمیان سوئچ کرنے کی کی کیا ہے؟' }, options: ['Win + Space', 'Ctrl + U', 'Ctrl + Space', 'Shift + Enter'], correctIndex: 0, explanation: { en: 'Win+Space (or Alt+Shift) toggles installed keyboard languages.', ur: 'Win+Space یا Alt+Shift سے زبان تبدیل ہوتی ہے۔' } },
        { id: 'm27-2', difficulty: 'Medium', question: { en: 'Urdu text flows naturally in which direction?', ur: 'اردو تحریر قدرتی طور پر کس سمت چلتی ہے؟' }, options: ['Left-to-Right (LTR)', 'Top-to-Bottom', 'Right-to-Left (RTL)', 'Center-to-Left'], correctIndex: 2, explanation: { en: 'Urdu and Arabic scripts use Right-to-Left (RTL) direction.', ur: 'اردو دائیں سے بائیں (RTL) لکھی جاتی ہے۔' } },
        { id: 'm27-3', difficulty: 'Easy', question: { en: 'In a Phonetic Urdu keyboard, the key "A" typically types:', ur: 'فونیٹک اردو کی بورڈ میں "A" کی سے عموماً کیا ٹائپ ہوتا ہے؟' }, options: ['ب', 'ا', 'پ', 'ت'], correctIndex: 1, explanation: { en: 'Phonetic keyboards map by sound: A=ا, B=ب, P=پ, T=ت.', ur: 'آواز کی بنیاد پر A سے الف (ا) ٹائپ ہوتا ہے۔' } },
        { id: 'm27-4', difficulty: 'Medium', question: { en: 'Which utility is commonly used on older Windows (e.g., Windows 7) to enable phonetic Urdu typing?', ur: 'پرانی ونڈوز (جیسے ونڈوز 7) پر اردو ٹائپنگ کے لیے عموماً کیا انسٹال کیا جاتا ہے؟' }, options: ['WinRAR', 'VLC Player', 'Acrobat Reader', 'Pak-Urdu Installer'], correctIndex: 3, explanation: { en: 'Pak-Urdu Installer installs phonetic layout and Nastaleeq fonts easily.', ur: 'Pak-Urdu Installer فونیٹک کی بورڈ اور فونٹس شامل کرتا ہے۔' } },
      ],
    },
  ],
};
