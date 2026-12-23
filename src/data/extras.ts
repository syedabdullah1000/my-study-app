import type { Flashcard, ShortcutItem } from '../types/syllabus';

export const FLASHCARDS: Flashcard[] = [
  // Ch 1
  { id: 'fc-1', chapterId: 'ch1', app: 'general', front: { en: 'What is Open Source Software?', ur: 'اوپن سورس سافٹ ویئر کیا ہے؟' }, back: { en: 'Software whose source code is available under a licence allowing users to study, change, and share it (e.g., LibreOffice, Linux).', ur: 'ایسا سافٹ ویئر جس کا سورس کوڈ پڑھنے، بدلنے اور شیئر کرنے کی اجازت کے ساتھ دستیاب ہو (مثلاً LibreOffice، Linux)۔' } },
  { id: 'fc-2', chapterId: 'ch1', app: 'general', front: { en: 'What is Proprietary Software?', ur: 'پروپرائٹری سافٹ ویئر کیا ہے؟' }, back: { en: 'Closed-source software owned by a company/person; used under licence with restricted copying/editing (MS Office, Windows).', ur: 'کمپنی یا فرد کی ملکیت والا خفیہ کوڈ سافٹ ویئر جو لائسنس کی شرائط پر چلتا ہے (MS Office، Windows)۔' } },
  { id: 'fc-3', chapterId: 'ch1', app: 'general', front: { en: '4 MS Office 2016 File Extensions', ur: 'آفس 2016 کی 4 فائل ایکسٹینشنز' }, back: { en: 'Word: .docx · Excel: .xlsx (.xlsm) · PowerPoint: .pptx · Access: .accdb', ur: 'ورڈ: .docx · ایکسل: .xlsx (.xlsm) · پاورپوائنٹ: .pptx · ایکسیس: .accdb' }, code: '.docx .xlsx .pptx .accdb' },
  { id: 'fc-4', chapterId: 'ch1', app: 'general', front: { en: '3 Default Quick Access Toolbar buttons', ur: 'QAT کے 3 ڈیفالٹ بٹنز' }, back: { en: 'Save (Ctrl+S), Undo (Ctrl+Z), and Redo/Repeat (Ctrl+Y).', ur: 'Save، Undo اور Redo/Repeat۔' }, code: 'Ctrl+S · Ctrl+Z · Ctrl+Y' },
  { id: 'fc-5', chapterId: 'ch1', app: 'general', front: { en: 'Ribbon Hierarchy Order', ur: 'ربن کی ترتیب' }, back: { en: 'Tab → Group → Command (+ optional Dialog Box Launcher). Toggle Ribbon with Ctrl+F1.', ur: 'ٹیب ← گروپ ← کمانڈ (+ لانچر)۔ ربن چھپانے کی کی Ctrl+F1۔' }, code: 'Ctrl + F1' },
  // Ch 2 Word
  { id: 'fc-6', chapterId: 'ch2', app: 'word', front: { en: 'Word 2016 Zoom Range', ur: 'ورڈ 2016 زوم کی حد' }, back: { en: '10% to 500%. Zoom NEVER affects printed font size.', ur: '10% سے 500% تک۔ زوم پرنٹ سائز کو نہیں بدلتا۔' }, code: '10% – 500%' },
  { id: 'fc-7', chapterId: 'ch2', app: 'word', front: { en: 'Format Painter (Repeat Mode)', ur: 'فارمیٹ پینٹر بار بار لگانا' }, back: { en: 'Double-click Format Painter to paint multiple places; press Esc to stop.', ur: 'ڈبل کلک سے کئی بار لگائیں اور Esc سے بند کریں۔' }, code: 'Double-click → Esc' },
  { id: 'fc-8', chapterId: 'ch2', app: 'word', front: { en: 'First Line vs Hanging Indent', ur: 'فرسٹ لائن بمقابلہ ہینگنگ انڈینٹ' }, back: { en: 'First Line moves line 1 inward. Hanging keeps line 1 left and moves lines 2+ inward (Ctrl+T).', ur: 'First Line پہلی لائن اندر؛ Hanging پہلی باہر اور باقی لائنیں اندر کرتا ہے۔' }, code: 'Ctrl + T' },
  { id: 'fc-9', chapterId: 'ch2', app: 'word', front: { en: 'Line Spacing Shortcuts', ur: 'لائن اسپیسنگ شارٹ کٹس' }, back: { en: 'Single (1.0): Ctrl+1 · 1.5 Lines: Ctrl+5 · Double (2.0): Ctrl+2.', ur: 'سنگل: Ctrl+1 · 1.5 لائن: Ctrl+5 · ڈبل: Ctrl+2۔' }, code: 'Ctrl+1 / 5 / 2' },
  { id: 'fc-10', chapterId: 'ch2', app: 'word', front: { en: 'Page Break vs Section Break', ur: 'پیج بریک بمقابلہ سیکشن بریک' }, back: { en: 'Page Break (Ctrl+Enter) jumps to next page only. Section Break allows mixed Portrait/Landscape or different headers.', ur: 'Page Break صرف اگلا صفحہ؛ Section Break مختلف اوریئنٹیشن اور ہیڈر کی اجازت دیتا ہے۔' }, code: 'Ctrl + Enter' },
  { id: 'fc-11', chapterId: 'ch2', app: 'word', front: { en: 'Add Row at End of Word Table', ur: 'ورڈ ٹیبل میں نئی قطار' }, back: { en: 'Press Tab inside the bottom-right (last) cell.', ur: 'سب سے آخری سیل میں Tab دبائیں۔' }, code: 'Tab' },
  { id: 'fc-12', chapterId: 'ch2', app: 'word', front: { en: 'Switch English ⇄ Urdu Keyboard', ur: 'انگریزی اور اردو کی بورڈ تبدیلی' }, back: { en: 'Windows + Spacebar (or Alt + Shift). Always turn on RTL direction (¶←) for Urdu!', ur: 'Win + Space یا Alt + Shift۔ اردو کے لیے RTL بٹن ضرور آن کریں۔' }, code: 'Win + Space' },
  // Ch 3 Excel
  { id: 'fc-13', chapterId: 'ch3', app: 'excel', front: { en: 'Excel 2016 Rows & Columns', ur: 'ایکسل 2016 قطاریں اور کالم' }, back: { en: '1,048,576 rows and 16,384 columns (last column label: XFD).', ur: '1,048,576 قطاریں اور 16,384 کالم (آخری کالم: XFD)۔' }, code: '1,048,576 × XFD' },
  { id: 'fc-14', chapterId: 'ch3', app: 'excel', front: { en: 'Clear vs Delete Cells', ur: 'کلیئر بمقابلہ ڈیلیٹ سیلز' }, back: { en: 'Delete key clears contents only. Home → Delete Cells removes box and shifts neighbors.', ur: 'Delete کی صرف ڈیٹا خالی کرتی ہے؛ Delete Cells باقی سیلز کھسکا دیتا ہے۔' } },
  { id: 'fc-15', chapterId: 'ch3', app: 'excel', front: { en: 'Relative, Absolute & Mixed', ur: 'ریلیٹیو، ایبسولوٹ اور مکسڈ' }, back: { en: 'A1 (changes) · $A$1 (fully locked) · $A1 / A$1 (locks col or row). Press F4 to cycle.', ur: 'A1 (بدلتا ہے) · $A$1 (مکمل لاک) · $A1/A$1 (آدھا لاک)۔ کی: F4۔' }, code: 'F4' },
  { id: 'fc-16', chapterId: 'ch3', app: 'excel', front: { en: 'COUNT vs COUNTA vs COUNTBLANK', ur: 'COUNT بمقابلہ COUNTA بمقابلہ COUNTBLANK' }, back: { en: 'COUNT = numbers only · COUNTA = all non-empty cells · COUNTBLANK = empty cells only.', ur: 'COUNT صرف نمبر · COUNTA تمام بھرے سیلز · COUNTBLANK صرف خالی سیلز۔' } },
  { id: 'fc-17', chapterId: 'ch3', app: 'excel', front: { en: 'Excel Zoom & New Chart Sheet Key', ur: 'ایکسل زوم اور چارٹ شیٹ کی' }, back: { en: 'Excel Zoom = 10%–400%. Press F11 for new Chart Sheet; Alt+F1 for embedded chart.', ur: 'زوم: 10%–400%۔ الگ چارٹ شیٹ: F11، اسی شیٹ پر: Alt+F1۔' }, code: 'F11 / Alt+F1' },
  { id: 'fc-18', chapterId: 'ch3', app: 'excel', front: { en: 'Macro Workbook Extension & Runner', ur: 'میکرو فائل ایکسٹینشن اور شارٹ کٹ' }, back: { en: 'MUST save as .xlsm (normal .xlsx deletes macros!). Run via Alt+F8.', ur: 'لازمی .xlsm میں محفوظ کریں۔ فہرست کھولنے کی کی: Alt+F8۔' }, code: '.xlsm · Alt+F8' },
  // Ch 4 PowerPoint
  { id: 'fc-19', chapterId: 'ch4', app: 'ppt', front: { en: 'Ctrl+M vs Ctrl+N vs Ctrl+D (PPT)', ur: 'Ctrl+M، Ctrl+N اور Ctrl+D کا فرق' }, back: { en: 'Ctrl+M = New Slide · Ctrl+N = New Presentation · Ctrl+D = Duplicate Slide.', ur: 'Ctrl+M نئی سلائیڈ · Ctrl+N نئی فائل · Ctrl+D ڈپلیکیٹ سلائیڈ۔' }, code: 'Ctrl+M / N / D' },
  { id: 'fc-20', chapterId: 'ch4', app: 'ppt', front: { en: 'Transition vs Animation', ur: 'ٹرانزیشن بمقابلہ اینیمیشن' }, back: { en: 'Transition = switch between whole slides. Animation = effect on objects inside a slide.', ur: 'ٹرانزیشن سلائیڈز کے درمیان اور اینیمیشن سلائیڈ کے اندر آبجیکٹس پر لگتی ہے۔' } },
  { id: 'fc-21', chapterId: 'ch4', app: 'ppt', front: { en: '4 Animation Categories', ur: 'اینیمیشن کی 4 اقسام' }, back: { en: 'Entrance (Green), Emphasis (Yellow), Exit (Red), and Motion Paths.', ur: 'Entrance (سبز)، Emphasis (پیلا)، Exit (سرخ) اور Motion Paths۔' } },
  { id: 'fc-22', chapterId: 'ch4', app: 'ppt', front: { en: 'Start Slide Show Shortcuts', ur: 'سلائیڈ شو شارٹ کٹ کیز' }, back: { en: 'F5 = From Slide 1 · Shift+F5 = Current Slide · Alt+F5 = Presenter View.', ur: 'F5 پہلی سلائیڈ · Shift+F5 موجودہ · Alt+F5 پریزنٹر ویو۔' }, code: 'F5 / Shift+F5' },
  // Ch 5 Access
  { id: 'fc-23', chapterId: 'ch5', app: 'access', front: { en: '4 Core Access Objects', ur: 'ایکسیس کے 4 بنیادی آبجیکٹس' }, back: { en: 'Tables (store), Queries (search/filter), Forms (data entry UI), Reports (print summaries).', ur: 'Tables، Queries، Forms اور Reports۔' } },
  { id: 'fc-24', chapterId: 'ch5', app: 'access', front: { en: 'Primary Key Rules', ur: 'پرائمری کی کے اصول' }, back: { en: 'Uniquely identifies every record. NEVER duplicate, NEVER NULL/empty.', ur: 'ہر ریکارڈ کی منفرد شناخت؛ کبھی ڈپلیکیٹ یا خالی نہیں ہوتی۔' } },
  { id: 'fc-25', chapterId: 'ch5', app: 'access', front: { en: 'Short Text Max Length', ur: 'Short Text کی حد' }, back: { en: '255 characters. Use for names, cities, phone numbers, and CNICs.', ur: '255 حروف۔ نام، شہر، فون نمبر اور CNIC کے لیے۔' }, code: '255 chars' },
  { id: 'fc-26', chapterId: 'ch5', app: 'access', front: { en: '5 Access Report Sections', ur: 'رپورٹ کے 5 حصے' }, back: { en: 'Report Header · Page Header · Detail · Page Footer · Report Footer (=Sum grand total).', ur: 'رپورٹ ہیڈر · پیج ہیڈر · ڈیٹیل · پیج فُٹر · رپورٹ فُٹر (گرانڈ ٹوٹل)۔' } },
  { id: 'fc-27', chapterId: 'ch5', app: 'access', front: { en: 'Query AND vs OR Grid Rule', ur: 'کیوری AND بمقابلہ OR اصول' }, back: { en: 'AND = place conditions on SAME Criteria row. OR = place on DIFFERENT rows (Criteria + Or:).', ur: 'AND ایک ہی قطار میں اور OR الگ الگ قطاروں (Or:) میں۔' } },
];

export const SHORTCUTS: ShortcutItem[] = [
  // Word
  { id: 'sc-1', app: 'Word', keys: 'Ctrl + N', action: { en: 'Create a new blank document', ur: 'نیا خالی ڈاکومنٹ بنائیں' }, frequency: 'High' },
  { id: 'sc-2', app: 'Word', keys: 'Ctrl + O', action: { en: 'Open an existing document', ur: 'پرانا ڈاکومنٹ کھولیں' }, frequency: 'High' },
  { id: 'sc-3', app: 'Word', keys: 'Ctrl + S', action: { en: 'Save changes in active document', ur: 'تبدیلیاں محفوظ کریں' }, frequency: 'High' },
  { id: 'sc-4', app: 'Word', keys: 'F12', action: { en: 'Open Save As dialog (PDF / copy)', ur: 'Save As ونڈو کھولیں' }, frequency: 'High' },
  { id: 'sc-5', app: 'Word', keys: 'Ctrl + P', action: { en: 'Open Print Preview & Print settings', ur: 'پرنٹ پریویو اور پرنٹنگ' }, frequency: 'High' },
  { id: 'sc-6', app: 'Word', keys: 'Ctrl + F', action: { en: 'Find text (Navigation Pane)', ur: 'ٹیکسٹ تلاش کریں' }, frequency: 'High' },
  { id: 'sc-7', app: 'Word', keys: 'Ctrl + H', action: { en: 'Find and Replace text', ur: 'تلاش اور تبدیل کریں' }, frequency: 'High' },
  { id: 'sc-8', app: 'Word', keys: 'Ctrl + D', action: { en: 'Open Font Dialog Box (Character Spacing)', ur: 'فونٹ ڈائیلاگ باکس کھولیں' }, frequency: 'Common' },
  { id: 'sc-9', app: 'Word', keys: 'Ctrl + = / Ctrl + Shift + +', action: { en: 'Subscript (H₂O) / Superscript (x²)', ur: 'سب اسکرپٹ / سپر اسکرپٹ' }, frequency: 'Common' },
  { id: 'sc-10', app: 'Word', keys: 'Shift + F3', action: { en: 'Change Case (UPPER / lower / Title)', ur: 'کیس تبدیل کریں' }, frequency: 'Common' },
  { id: 'sc-11', app: 'Word', keys: 'Ctrl + L / E / R / J', action: { en: 'Align Left / Center / Right / Justify', ur: 'الائنمنٹ (بائیں/درمیان/دائیں/جسٹیفائی)' }, frequency: 'High' },
  { id: 'sc-12', app: 'Word', keys: 'Ctrl + 1 / 5 / 2', action: { en: 'Single / 1.5 / Double line spacing', ur: 'سنگل / 1.5 / ڈبل لائن اسپیسنگ' }, frequency: 'High' },
  { id: 'sc-13', app: 'Word', keys: 'Ctrl + T', action: { en: 'Apply Hanging Indent', ur: 'ہینگنگ انڈینٹ لگائیں' }, frequency: 'Common' },
  { id: 'sc-14', app: 'Word', keys: 'Ctrl + Enter', action: { en: 'Insert a Page Break', ur: 'پیج بریک شامل کریں' }, frequency: 'High' },
  { id: 'sc-15', app: 'Word', keys: 'Ctrl + F1', action: { en: 'Collapse or expand the Ribbon', ur: 'ربن چھپائیں یا دکھائیں' }, frequency: 'High' },
  { id: 'sc-16', app: 'Word', keys: 'F7', action: { en: 'Run Spelling & Grammar check', ur: 'اسپیلنگ اور گرامر چیک' }, frequency: 'High' },
  // Excel
  { id: 'sc-17', app: 'Excel', keys: 'F2', action: { en: 'Edit active cell contents', ur: 'فعال سیل ایڈٹ کریں' }, frequency: 'High' },
  { id: 'sc-18', app: 'Excel', keys: 'F4', action: { en: 'Cycle Relative / Absolute / Mixed ($)', ur: '$ لاک تبدیل کریں' }, frequency: 'High' },
  { id: 'sc-19', app: 'Excel', keys: 'Ctrl + ~', action: { en: 'Show / Hide all formulas on worksheet', ur: 'تمام فارمولے دکھائیں/چھپائیں' }, frequency: 'High' },
  { id: 'sc-20', app: 'Excel', keys: 'Ctrl + ;', action: { en: 'Insert today’s static date', ur: 'آج کی تاریخ ڈالیں' }, frequency: 'Common' },
  { id: 'sc-21', app: 'Excel', keys: 'Ctrl + Shift + ;', action: { en: 'Insert current static time', ur: 'موجودہ وقت ڈالیں' }, frequency: 'Useful' },
  { id: 'sc-22', app: 'Excel', keys: 'Alt + =', action: { en: 'AutoSum selected range', ur: 'آٹو سم لگائیں' }, frequency: 'Common' },
  { id: 'sc-23', app: 'Excel', keys: 'Shift + F11', action: { en: 'Insert a new worksheet tab', ur: 'نئی ورک شیٹ بنائیں' }, frequency: 'Common' },
  { id: 'sc-24', app: 'Excel', keys: 'F11 / Alt + F1', action: { en: 'New Chart Sheet / Embedded Chart', ur: 'نئی چارٹ شیٹ / ایمبیڈڈ چارٹ' }, frequency: 'High' },
  { id: 'sc-25', app: 'Excel', keys: 'Alt + F8', action: { en: 'Open Macros dialog (Run/Delete)', ur: 'میکروز ڈائیلاگ کھولیں' }, frequency: 'High' },
  { id: 'sc-26', app: 'Excel', keys: 'Ctrl + 1', action: { en: 'Open Format Cells dialog box', ur: 'فارمیٹ سیلز ڈائیلاگ کھولیں' }, frequency: 'Common' },
  { id: 'sc-27', app: 'Excel', keys: 'Ctrl + Arrow Keys', action: { en: 'Jump to edge of data / row 1,048,576 / XFD', ur: 'آخری ڈیٹا یا گرڈ کنارے پر جائیں' }, frequency: 'Useful' },
  // PowerPoint
  { id: 'sc-28', app: 'PowerPoint', keys: 'Ctrl + M', action: { en: 'Insert a NEW slide', ur: 'نئی سلائیڈ شامل کریں' }, frequency: 'High' },
  { id: 'sc-29', app: 'PowerPoint', keys: 'Ctrl + D', action: { en: 'Duplicate selected slide or object', ur: 'سلائیڈ ڈپلیکیٹ کریں' }, frequency: 'High' },
  { id: 'sc-30', app: 'PowerPoint', keys: 'F5', action: { en: 'Start Slide Show from Slide 1', ur: 'پہلی سلائیڈ سے شو چلائیں' }, frequency: 'High' },
  { id: 'sc-31', app: 'PowerPoint', keys: 'Shift + F5', action: { en: 'Start Slide Show from current slide', ur: 'موجودہ سلائیڈ سے شو چلائیں' }, frequency: 'High' },
  { id: 'sc-32', app: 'PowerPoint', keys: 'Alt + F5', action: { en: 'Start Presenter View', ur: 'پریزنٹر ویو شروع کریں' }, frequency: 'Common' },
  { id: 'sc-33', app: 'PowerPoint', keys: 'Ctrl + W', action: { en: 'Close active presentation only', ur: 'صرف موجودہ فائل بند کریں' }, frequency: 'Common' },
  { id: 'sc-34', app: 'PowerPoint', keys: 'Esc', action: { en: 'Exit running Slide Show', ur: 'سلائیڈ شو سے باہر نکلیں' }, frequency: 'High' },
  // Access
  { id: 'sc-35', app: 'Access', keys: 'Ctrl + S', action: { en: 'Save object design (Table/Query/Form/Report)', ur: 'آبجیکٹ ڈیزائن محفوظ کریں' }, frequency: 'High' },
  { id: 'sc-36', app: 'Access', keys: 'F11', action: { en: 'Show / focus Navigation Pane', ur: 'نیویگیشن پین دکھائیں' }, frequency: 'Common' },
  { id: 'sc-37', app: 'Access', keys: 'Ctrl + F', action: { en: 'Find specific record value', ur: 'ریکارڈ تلاش کریں' }, frequency: 'Common' },
  { id: 'sc-38', app: 'Access', keys: 'Tab / Enter', action: { en: 'Move to next field / record', ur: 'اگلی فیلڈ یا ریکارڈ پر جائیں' }, frequency: 'Common' },
  // Windows & Urdu
  { id: 'sc-39', app: 'Windows & Urdu', keys: 'Win + Space', action: { en: 'Switch keyboard language (ENG ⇄ UR)', ur: 'انگریزی اور اردو کی بورڈ بدلیں' }, frequency: 'High' },
  { id: 'sc-40', app: 'Windows & Urdu', keys: 'Alt + Shift', action: { en: 'Alternate shortcut to toggle ENG ⇄ UR', ur: 'انگریزی/اردو بدلنے کی متبادل کی' }, frequency: 'High' },
  { id: 'sc-41', app: 'Windows & Urdu', keys: 'Ctrl + Right Shift', action: { en: 'Set RTL paragraph direction (in Word)', ur: 'دائیں سے بائیں (RTL) سمت' }, frequency: 'Common' },
  { id: 'sc-42', app: 'Windows & Urdu', keys: 'Ctrl + Left Shift', action: { en: 'Set LTR paragraph direction (in Word)', ur: 'بائیں سے دائیں (LTR) سمت' }, frequency: 'Common' },
];
