import type { Chapter } from '../../types/syllabus';

export const CHAPTER_4: Chapter = {
  id: 'ch4',
  number: 4,
  theme: 'ppt',
  title: {
    en: 'Microsoft PowerPoint 2016',
    ur: 'مائیکروسافٹ پاورپوائنٹ 2016',
  },
  subtitle: {
    en: 'UI, Presentation Basics, Text & Shapes, Tables/Charts, Transitions, Animations & Slide Show',
    ur: 'انٹرفیس، پریزنٹیشن بیسکس، ٹیکسٹ، ٹیبلز/چارٹس، ٹرانزیشنز، اینیمیشنز اور سلائیڈ شو',
  },
  practicalRange: 'Practicals 46–50',
  examFocus: {
    en: 'Transition vs Animation, 4 Animation categories, Start Options, Slides Pane vs Notes Pane, and Office 2016 Zoom note are frequent PBTE questions.',
    ur: 'ٹرانزیشن بمقابلہ اینیمیشن، اینیمیشن کی 4 اقسام، اسٹارٹ آپشنز اور پریزنٹر ویو اکثر امتحان میں آتے ہیں۔',
  },
  topics: [
    {
      id: 't4-1',
      chapterId: 'ch4',
      number: '4.1',
      title: { en: 'Introduction to PowerPoint', ur: 'پاورپوائنٹ کا تعارف' },
      summary: {
        en: 'Startup screen, Title Bar, QAT, Ribbon, Dialog Box Launcher, Slides Pane, Main Work Area, Status Bar, and Ribbon Tabs.',
        ur: 'اسٹارٹ اپ اسکرین، ٹائٹل بار، QAT، ربن، ڈائیلاگ باکس لانچر، سلائیڈز پین، مین ورک ایریا، اسٹیٹس بار اور ربن ٹیبز۔',
      },
      officialPoints: [
        'PowerPoint Startup Screen',
        'Title Bar & Quick Access Toolbar',
        'Ribbon & Dialog Box Launcher',
        'Slides Pane (Thumbnails)',
        'Main Work Area (Slide Stage)',
        'Status Bar & Ribbon Tabs',
      ],
      diagramIds: ['ppt-window'],
      sections: [
        {
          outlineCode: '4.1',
          title: { en: 'PowerPoint 2016 Interface Parts', ur: 'پاورپوائنٹ 2016 انٹرفیس کے حصے' },
          points: [
            { heading: { en: 'Startup Screen', ur: 'اسٹارٹ اپ اسکرین' }, body: { en: 'Shows Recent presentations on the left and Blank Presentation plus built-in Themes/Templates on the right.', ur: 'بائیں جانب حالیہ پریزنٹیشنز اور دائیں جانب Blank Presentation اور تھیمز/ٹیمپلیٹس دکھاتا ہے۔' } },
            { heading: { en: 'Slides Pane & Main Work Area', ur: 'سلائیڈز پین اور مین ورک ایریا' }, body: { en: 'Slides Pane displays numbered thumbnail previews for quick selection, reordering, duplicating, or deleting. Main Work Area displays the active slide with Placeholders.', ur: 'سلائیڈز پین میں تمام سلائیڈز کی چھوٹی تصاویر اور مین ورک ایریا میں فعال سلائیڈ نظر آتی ہے۔' } },
            { heading: { en: 'Unique Ribbon Tabs', ur: 'خاص ربن ٹیبز' }, body: { en: 'Along with File, Home, Insert, Design, Review, View—PowerPoint adds Transitions, Animations, and Slide Show tabs.', ur: 'عام ٹیبز کے علاوہ پاورپوائنٹ میں Transitions، Animations اور Slide Show ٹیبز خاص ہوتے ہیں۔' } },
            { heading: { en: 'Notes Pane & Status Bar', ur: 'نوٹس پین اور اسٹیٹس بار' }, body: { en: 'Notes Pane holds private speaker notes shown in Presenter View. Status Bar shows Slide X of Y, theme name, view buttons (Normal, Slide Sorter, Reading, Slide Show), and Zoom.', ur: 'نوٹس پین میں اسپیکر نوٹس اور اسٹیٹس بار پر سلائیڈ نمبر، ویو بٹنز اور زوم ہوتا ہے۔' } },
          ],
        },
      ],
      keyPoints: [
        { en: 'Default PowerPoint 2016 extension is .pptx.', ur: 'پاورپوائنٹ 2016 کی ڈیفالٹ ایکسٹینشن .pptx ہے۔' },
        { en: 'F5 starts Slide Show from Slide 1; Shift+F5 starts from current slide.', ur: 'F5 پہلی سلائیڈ سے اور Shift+F5 موجودہ سلائیڈ سے شو شروع کرتا ہے۔' },
      ],
      shortQAs: [
        { id: 'sq41-1', outlineRef: '4.1', marks: 2, question: { en: 'What is the purpose of the Slides Pane in PowerPoint?', ur: 'پاورپوائنٹ میں سلائیڈز پین کا کیا کام ہے؟' }, answer: { en: 'Located on the left side, the Slides Pane shows miniature thumbnails of all slides so you can jump to, reorder (drag), duplicate, or delete slides easily.', ur: 'بائیں طرف موجود سلائیڈز پین تمام سلائیڈز کی چھوٹی تصاویر دکھاتا ہے تاکہ آسانی سے ترتیب بدلی، ڈپلیکیٹ یا ڈیلیٹ کی جا سکے۔' } },
        { id: 'sq41-2', outlineRef: '4.1', marks: 2, question: { en: 'What are Placeholders on a PowerPoint slide?', ur: 'پاورپوائنٹ سلائیڈ پر پلیس ہولڈرز کیا ہوتے ہیں؟' }, answer: { en: 'Placeholders are dotted rectangular boxes inside a slide layout designed to hold titles, bulleted text, tables, charts, pictures, or videos cleanly.', ur: 'پلیس ہولڈرز نقطے دار باکسز ہوتے ہیں جن میں عنوان، ٹیکسٹ، ٹیبلز، چارٹس یا تصاویر رکھی جاتی ہیں۔' } },
      ],
      longQAs: [
        {
          id: 'lq41-1',
          marks: 10,
          question: { en: 'Draw a labelled diagram of the PowerPoint 2016 user interface and explain its main components.', ur: 'پاورپوائنٹ 2016 یوزر انٹرفیس کا لیبل شدہ ڈایاگرام بنائیں اور اہم حصوں کی وضاحت کریں۔' },
          intro: { en: 'Microsoft PowerPoint 2016 is a visual presentation program used to prepare engaging slides for lectures, seminars, and business briefings.', ur: 'پاورپوائنٹ 2016 لیکچرز، سیمینارز اور میٹنگز کے لیے دلکش بصری سلائیڈز بنانے کا پروگرام ہے۔' },
          diagramId: 'ppt-window',
          sections: [
            {
              heading: { en: 'Main Interface Elements', ur: 'انٹرفیس کے اہم حصے' },
              points: [
                { en: 'Title Bar & QAT (Save, Undo, Redo, Start From Beginning F5).', ur: 'ٹائٹل بار اور کوئیک ایکسس ٹول بار۔' },
                { en: 'Ribbon & Tabs (Transitions, Animations, Slide Show unique to PowerPoint) + Dialog Box Launcher.', ur: 'ربن اور ٹیبز بشمول ڈائیلاگ باکس لانچر۔' },
                { en: 'Slides Pane (thumbnail navigation), Main Work Area (active slide placeholders), Notes Pane (speaker reminders), and Status Bar (Slide X of Y, views, zoom).', ur: 'سلائیڈز پین، مین ورک ایریا، نوٹس پین اور اسٹیٹس بار۔' },
              ],
            },
          ],
          conclusion: { en: 'Knowing these interface elements lets students build and deliver smooth presentations confidently.', ur: 'ان حصوں کی واقفیت سے طلبہ پر اعتماد انداز میں پریزنٹیشن بنا اور پیش کر سکتے ہیں۔' },
          markingGuide: [
            { part: 'Introduction', marks: 1 },
            { part: 'Labelled PowerPoint window diagram', marks: 3.5 },
            { part: 'Explanation of 6–7 components', marks: 4.5 },
            { part: 'Conclusion', marks: 1 },
          ],
        },
      ],
      mcqs: [
        { id: 'm41-1', difficulty: 'Easy', question: { en: 'Which shortcut starts a PowerPoint Slide Show from the very first slide?', ur: 'پہلی سلائیڈ سے سلائیڈ شو شروع کرنے کی شارٹ کٹ کی کیا ہے؟' }, options: ['F5', 'Shift + F5', 'F7', 'Ctrl + S'], correctIndex: 0, explanation: { en: 'F5 begins from Slide 1; Shift+F5 starts from current slide.', ur: 'F5 سے سلائیڈ شو پہلی سلائیڈ سے چلتا ہے۔' } },
        { id: 'm41-2', difficulty: 'Easy', question: { en: 'Where do private speaker notes stay typed inside PowerPoint 2016?', ur: 'اسپیکر کے ذاتی نوٹس پاورپوائنٹ میں کہاں لکھے جاتے ہیں؟' }, options: ['Slides Pane', 'Notes Pane', 'Title Bar', 'Status Bar'], correctIndex: 1, explanation: { en: 'Notes Pane holds speaker cues visible only in Presenter View.', ur: 'نوٹس پین میں اسپیکر نوٹس لکھے جاتے ہیں۔' } },
        { id: 'm41-3', difficulty: 'Medium', question: { en: 'Which view shows all slides as a grid of thumbnails for fast rearranging?', ur: 'کون سا ویو تمام سلائیڈز کو گرڈ کی شکل میں ترتیب بدلنے کے لیے دکھاتا ہے؟' }, options: ['Reading View', 'Normal View', 'Slide Sorter View', 'Outline View'], correctIndex: 2, explanation: { en: 'Slide Sorter displays every slide side-by-side in a grid.', ur: 'Slide Sorter تمام سلائیڈز کو گرڈ میں دکھاتا ہے۔' } },
        { id: 'm41-4', difficulty: 'Easy', question: { en: 'Dotted boxes on a slide layout meant to hold titles or charts are called:', ur: 'سلائیڈ پر ٹائٹل یا چارٹ رکھنے والے نقطے دار باکسز کیا کہلاتے ہیں؟' }, options: ['Gridlines', 'Frames', 'Tabs', 'Placeholders'], correctIndex: 3, explanation: { en: 'Placeholders organize slide content cleanly.', ur: 'انہیں Placeholders کہتے ہیں۔' } },
      ],
    },
    {
      id: 't4-2',
      chapterId: 'ch4',
      number: '4.2',
      title: { en: 'Presentation Basics', ur: 'پریزنٹیشن کی بنیادی باتیں' },
      summary: {
        en: 'Creating, saving, closing, adding new slides, selecting layouts, duplicating, rearranging, deleting slides, Print Preview, and Handouts/Print Layouts.',
        ur: 'بنانا، محفوظ/بند کرنا، نئی سلائیڈ، لے آؤٹ انتخاب، ڈپلیکیٹ، ترتیب بدلنا، ڈیلیٹ کرنا، پرنٹ پریویو اور ہینڈ آؤٹس لے آؤٹ۔',
      },
      officialPoints: [
        'Creating, Saving & Closing a Presentation',
        'Adding New Slides (Ctrl+M)',
        'Selection of Layout',
        'Duplicating Selected Slides (Ctrl+D)',
        'Rearranging & Deleting Slides',
        'Print Preview & Changing Print Layout (Full Page / Notes / Handouts)',
      ],
      diagramIds: ['ppt-window'],
      sections: [
        {
          outlineCode: '4.2',
          title: { en: 'Managing Slides & Printing Handouts', ur: 'سلائیڈز مینجمنٹ اور ہینڈ آؤٹ پرنٹنگ' },
          points: [
            { heading: { en: 'Create, Save & Close', ur: 'بنانا، محفوظ اور بند کرنا' }, body: { en: 'Ctrl+N = New presentation; Ctrl+S = Save (.pptx); Ctrl+W = Close current presentation without exiting PowerPoint.', ur: 'Ctrl+N نیا، Ctrl+S محفوظ اور Ctrl+W صرف فائل بند کرتا ہے (ایپ کھلی رہتی ہے)۔' } },
            { heading: { en: 'New Slide, Layout & Duplicate', ur: 'نئی سلائیڈ، لے آؤٹ اور ڈپلیکیٹ' }, body: { en: 'Ctrl+M adds a NEW slide (NOT Ctrl+N!). Home → Layout switches layout (Title Slide, Title and Content, Two Content, Blank). Ctrl+D duplicates the selected slide with all formatting intact.', ur: 'Ctrl+M سے نئی سلائیڈ آتی ہے (Ctrl+N سے نئی فائل!)۔ Ctrl+D سے سلائیڈ کی ڈپلیکیٹ کاپی بنتی ہے۔' }, code: 'Ctrl+M (New) · Ctrl+D (Dup)' },
            { heading: { en: 'Rearrange & Delete', ur: 'ترتیب بدلنا اور حذف کرنا' }, body: { en: 'Drag thumbnails in Slides Pane or Slide Sorter view. Select thumbnail and press Delete to remove a slide.', ur: 'سلائیڈز پین یا Slide Sorter میں گھسیٹ کر ترتیب بدلیں اور Delete سے مٹائیں۔' } },
            { heading: { en: 'Print Preview & Print Layouts', ur: 'پرنٹ پریویو اور پرنٹ لے آؤٹ' }, body: { en: 'In Ctrl+P → Settings, choose Full Page Slides, Notes Pages, Outline, or Handouts (2, 3, 4, 6, or 9 slides per sheet — 3 slides/page adds blank note lines beside each slide!).', ur: 'Ctrl+P میں آپ Full Page، Notes Pages، Outline یا Handouts (1 صفحے پر 2/3/4/6/9 سلائیڈز) پرنٹ کر سکتے ہیں۔' } },
          ],
        },
      ],
      keyPoints: [
        { en: 'Exam Trap: Ctrl+M = New Slide | Ctrl+N = New Presentation | Ctrl+D = Duplicate Slide.', ur: 'اہم فرق: Ctrl+M نئی سلائیڈ، Ctrl+N نئی فائل اور Ctrl+D ڈپلیکیٹ سلائیڈ۔' },
        { en: '3 Slides Handout layout automatically provides writing lines beside every slide for students.', ur: '3 سلائیڈز فی صفحہ والے ہینڈ آؤٹ میں نوٹس لکھنے کی لکیریں خودکار آتی ہیں۔' },
      ],
      shortQAs: [
        { id: 'sq42-1', outlineRef: '4.2', marks: 2, question: { en: 'Differentiate between Ctrl+M, Ctrl+N, and Ctrl+D in PowerPoint.', ur: 'پاورپوائنٹ میں Ctrl+M، Ctrl+N اور Ctrl+D میں فرق بتائیں۔' }, answer: { en: 'Ctrl+M inserts a new slide. Ctrl+N creates a brand-new blank presentation file. Ctrl+D duplicates the currently selected slide (or object).', ur: 'Ctrl+M نئی سلائیڈ ڈالتا ہے، Ctrl+N نئی فائل بناتا ہے اور Ctrl+D موجودہ سلائیڈ کی ڈپلیکیٹ کاپی بناتا ہے۔' } },
        { id: 'sq42-2', outlineRef: '4.2', marks: 2, question: { en: 'What are Handouts in PowerPoint printing?', ur: 'پاورپوائنٹ پرنٹنگ میں ہینڈ آؤٹس (Handouts) کیا ہوتے ہیں؟' }, answer: { en: 'Handouts print multiple miniature slides (2, 3, 4, 6, or 9) on a single sheet of paper so audiences can follow along and take notes.', ur: 'ہینڈ آؤٹس ایک ہی صفحے پر 2، 3، 4، 6 یا 9 چھوٹی سلائیڈز پرنٹ کرتے ہیں تاکہ سامعین نوٹس لے سکیں۔' } },
      ],
      longQAs: [
        {
          id: 'lq42-1',
          marks: 10,
          question: { en: 'Explain slide management basics and printing layouts in PowerPoint 2016.', ur: 'پاورپوائنٹ 2016 میں سلائیڈ مینجمنٹ اور پرنٹنگ لے آؤٹس کی وضاحت کریں۔' },
          intro: { en: 'Organizing slides logically and choosing the right print layout saves time during lectures, meetings, and exam preparation.', ur: 'سلائیڈز کی درست ترتیب اور مناسب پرنٹ لے آؤٹ سے لیکچرز اور میٹنگز زیادہ مؤثر بنتی ہیں۔' },
          sections: [
            {
              heading: { en: 'Creating, Saving, Closing & Slide Ops', ur: 'بنانا، محفوظ کرنا اور سلائیڈ آپریشنز' },
              points: [
                { en: 'New presentation (Ctrl+N), Save (.pptx, Ctrl+S), Close file (Ctrl+W).', ur: 'نئی فائل، محفوظ کرنا اور بند کرنا۔' },
                { en: 'Add slide (Ctrl+M), change Layout (Title Slide, Title & Content, Two Content, Comparison, Blank), Duplicate (Ctrl+D), drag to reorder, Delete to remove.', ur: 'نئی سلائیڈ، لے آؤٹ تبدیلی، ڈپلیکیٹ، ترتیب اور ڈیلیٹ۔' },
              ],
            },
            {
              heading: { en: 'Print Preview & Print Layouts', ur: 'پرنٹ پریویو اور پرنٹ لے آؤٹس' },
              points: [
                { en: 'Full Page Slides (1 per page), Notes Pages (slide + speaker notes), Outline (text only), and Handouts (2, 3 with lines, 4, 6, 9 per page).', ur: 'فل پیج، نوٹس پیج، آؤٹ لائن اور ہینڈ آؤٹس (2، 3، 4، 6، 9 فی صفحہ)۔' },
              ],
            },
          ],
          conclusion: { en: 'Using Slide Sorter and Handouts streamlines both presentation design and classroom distribution.', ur: 'سلائیڈ سارٹر اور ہینڈ آؤٹس ڈیزائن اور تقسیم دونوں کو آسان بنا دیتے ہیں۔' },
          markingGuide: [
            { part: 'Create/Save/Close + shortcuts', marks: 2 },
            { part: 'Add/Layout/Duplicate/Reorder/Delete', marks: 4 },
            { part: 'Print Preview & Handouts options', marks: 3 },
            { part: 'Conclusion', marks: 1 },
          ],
        },
      ],
      mcqs: [
        { id: 'm42-1', difficulty: 'Easy', question: { en: 'Which shortcut inserts a new slide in PowerPoint 2016?', ur: 'پاورپوائنٹ میں نئی سلائیڈ ڈالنے کی شارٹ کٹ کی کیا ہے؟' }, options: ['Ctrl + N', 'Ctrl + M', 'Ctrl + S', 'Ctrl + D'], correctIndex: 1, explanation: { en: 'Ctrl+M adds a new slide inside the open presentation.', ur: 'Ctrl+M نئی سلائیڈ شامل کرتا ہے۔' } },
        { id: 'm42-2', difficulty: 'Medium', question: { en: 'Which handout layout automatically prints lined note space beside each slide?', ur: 'کس ہینڈ آؤٹ لے آؤٹ میں سلائیڈ کے ساتھ نوٹس لکھنے کی لکیریں خودکار آتی ہیں؟' }, options: ['3 Slides', '2 Slides', '6 Slides', '9 Slides'], correctIndex: 0, explanation: { en: '3 Slides per page displays thumbnails on left with lined note rows on right.', ur: '3 Slides والے لے آؤٹ میں دائیں طرف لکیریں ہوتی ہیں۔' } },
        { id: 'm42-3', difficulty: 'Easy', question: { en: 'Which shortcut closes only the active presentation without quitting PowerPoint?', ur: 'پاورپوائنٹ بند کیے بغیر صرف موجودہ فائل کس کی سے بند ہوتی ہے؟' }, options: ['Alt + F4', 'Ctrl + Q', 'Ctrl + W', 'Ctrl + X'], correctIndex: 2, explanation: { en: 'Ctrl+W closes the active file; Alt+F4 exits the program.', ur: 'Ctrl+W صرف موجودہ پریزنٹیشن بند کرتا ہے۔' } },
        { id: 'm42-4', difficulty: 'Easy', question: { en: 'To copy an exact slide right below itself, press:', ur: 'کسی سلائیڈ کی ہو بہو نقل (ڈپلیکیٹ) بنانے کے لیے کیا دبائیں؟' }, options: ['Ctrl + C', 'Ctrl + V', 'Ctrl + L', 'Ctrl + D'], correctIndex: 3, explanation: { en: 'Ctrl+D duplicates the selected slide immediately.', ur: 'Ctrl+D سے سلائیڈ ڈپلیکیٹ ہوتی ہے۔' } },
      ],
    },
    {
      id: 't4-3',
      chapterId: 'ch4',
      number: '4.3',
      title: { en: 'Working with Text', ur: 'ٹیکسٹ کے ساتھ کام کرنا' },
      summary: {
        en: 'Text boxes, font size & color, Format Painter, numbered/bulleted lists, Quick Styles, Fill & Border, Texture & Pattern Fill, and Spell Check.',
        ur: 'ٹیکسٹ باکس، فونٹ سائز/رنگ، فارمیٹ پینٹر، بلٹس/نمبرنگ، کوئیک اسٹائلز، فل اینڈ بارڈر، ٹیکسچر/پیٹرن فل اور اسپیل چیک۔',
      },
      officialPoints: [
        'Using Text Boxes on Slides',
        'Font Size, Color & Format Painter',
        'Numbered & Bulleted Lists',
        'Quick Styles (Shape Styles)',
        'Fill, Border, Texture & Pattern Fill',
        'Checking Spelling (F7)',
      ],
      diagramIds: ['ppt-window'],
      sections: [
        {
          outlineCode: '4.3',
          title: { en: 'Formatting Text & Text Boxes on Slides', ur: 'سلائیڈز پر ٹیکسٹ اور ٹیکسٹ باکس کی فارمیٹنگ' },
          points: [
            { heading: { en: 'Text Boxes & Lists', ur: 'ٹیکسٹ باکس اور لسٹس' }, body: { en: 'Insert → Text Box lets you place text anywhere outside placeholders. Use brief bulleted or numbered points (avoid walls of prose on slides!).', ur: 'Insert → Text Box سے سلائیڈ میں کہیں بھی ٹیکسٹ لکھیں۔ سلائیڈ پر لمبے پیراگراف کے بجائے مختصر بلٹس رکھیں۔' } },
            { heading: { en: 'Quick Styles, Fill & Border', ur: 'کوئیک اسٹائلز، فل اور بارڈر' }, body: { en: 'Under Drawing Tools → Format tab: Quick Styles apply instant matching colors/shadows; Shape Fill adds Solid Color, Gradient, Picture, Texture (wood/marble/canvas), or Pattern (stripes/dots). Shape Outline controls border color & weight.', ur: 'Format ٹیب میں Quick Styles، Shape Fill (ٹھوس رنگ، ٹیکسچر، پیٹرن) اور Shape Outline (بارڈر) ملتے ہیں۔' } },
            { heading: { en: 'Format Painter & Spelling Check', ur: 'فارمیٹ پینٹر اور اسپیل چیک' }, body: { en: 'Format Painter copies styling cleanly across slides; F7 checks spelling across the entire presentation.', ur: 'فارمیٹ پینٹر سے اسٹائل کاپی کریں اور F7 سے پوری پریزنٹیشن کے اسپیلنگ چیک کریں۔' }, code: 'F7' },
          ],
        },
      ],
      keyPoints: [
        { en: 'Texture fill uses surface photos (marble, wood, paper); Pattern fill uses repeating geometric dots/stripes.', ur: 'Texture میں قدرتی سطح کا عکس (ماربل/لکڑی) اور Pattern میں بار بار بننے والے نقطے/لکیریں ہوتی ہیں۔' },
      ],
      shortQAs: [
        { id: 'sq43-1', outlineRef: '4.3', marks: 2, question: { en: 'Differentiate between Texture Fill and Pattern Fill in PowerPoint.', ur: 'پاورپوائنٹ میں Texture Fill اور Pattern Fill میں کیا فرق ہے؟' }, answer: { en: 'Texture Fill fills a shape or text box with a realistic surface image (like wood, marble, or canvas). Pattern Fill uses repeating two-color geometric designs such as stripes, dots, or grids.', ur: 'Texture Fill لکڑی یا سنگِ مرمر جیسی سطح بھرتا ہے جبکہ Pattern Fill دو رنگوں کے نقطوں، لکیروں یا جالی کا ڈیزائن بھرتا ہے۔' } },
        { id: 'sq43-2', outlineRef: '4.3', marks: 2, question: { en: 'Why are Quick Styles helpful when formatting text boxes?', ur: 'ٹیکسٹ باکس فارمیٹ کرتے وقت Quick Styles کیوں مفید ہیں؟' }, answer: { en: 'Quick Styles apply a coordinated combination of fill color, outline border, text color, and shadow in one click matching the slide’s theme.', ur: 'یہ ایک ہی کلک پر سلائیڈ تھیم کے مطابق رنگ، بارڈر اور شیڈو کا متوازن امتزاج لگا دیتے ہیں۔' } },
      ],
      longQAs: [
        {
          id: 'lq43-1',
          marks: 10,
          question: { en: 'Explain working with text and formatting text boxes (Quick Styles, Fill, Border, Texture, Pattern, Lists, Spell Check) in PowerPoint 2016.', ur: 'پاورپوائنٹ 2016 میں ٹیکسٹ اور ٹیکسٹ باکس کی فارمیٹنگ (کوئیک اسٹائلز، فل، بارڈر، ٹیکسچر، پیٹرن، لسٹس اور اسپیل چیک) بیان کریں۔' },
          intro: { en: 'Readable, well-spaced text ensures audiences understand key points from the back of a classroom or seminar hall.', ur: 'واضح اور مناسب انداز میں فارمیٹ کیا گیا ٹیکسٹ پورے کمرے میں بیٹھے سامعین کو آسانی سے نظر آتا ہے۔' },
          sections: [
            {
              heading: { en: 'Text Creation & Consistency', ur: 'ٹیکسٹ انٹری اور یکسانیت' },
              points: [
                { en: 'Insert Text Box anywhere; choose large readable fonts (24 pt+ body) and strong foreground/background contrast.', ur: 'بڑا پڑھنے کے قابل فونٹ (24 pt+) اور واضح رنگوں کا تضاد رکھیں۔' },
                { en: 'Format Painter copies typography across slides; Bulleted/Numbered lists organize talking points.', ur: 'فارمیٹ پینٹر سے یکسانیت اور بلٹس سے اختصار رکھیں۔' },
              ],
            },
            {
              heading: { en: 'Shape Styles, Fills & Proofing', ur: 'شیپ اسٹائلز، فلز اور اسپیل چیک' },
              points: [
                { en: 'Quick Styles apply harmonious fills/borders/shadows. Shape Fill offers Solid, Gradient, Picture, Texture, and Pattern fills. Press F7 to catch typos before presenting.', ur: 'کوئیک اسٹائلز، ٹیکسچر/پیٹرن فل، بارڈرز اور F7 سے اسپیلنگ چیک۔' },
              ],
            },
          ],
          conclusion: { en: 'Minimalist text paired with tasteful box styling produces confident, professional presentations.', ur: 'مختصر تحریر اور خوبصورت باکس اسٹائلنگ پریزنٹیشن کو باوقار بناتی ہے۔' },
          markingGuide: [
            { part: 'Introduction & Text Box', marks: 2 },
            { part: 'Font, Format Painter, Lists', marks: 2.5 },
            { part: 'Quick Styles, Fill, Border, Texture & Pattern', marks: 3.5 },
            { part: 'Spell Check & Conclusion', marks: 2 },
          ],
        },
      ],
      mcqs: [
        { id: 'm43-1', difficulty: 'Easy', question: { en: 'Marble, wood grain, and canvas belong to which PowerPoint Shape Fill option?', ur: 'ماربل، لکڑی اور کینوس کس Shape Fill آپشن میں ملتے ہیں؟' }, options: ['Solid Fill', 'Texture Fill', 'Pattern Fill', 'No Fill'], correctIndex: 1, explanation: { en: 'Texture Fill provides realistic tiled surface images.', ur: 'Texture Fill قدرتی سطحوں کی تصاویر فراہم کرتا ہے۔' } },
        { id: 'm43-2', difficulty: 'Easy', question: { en: 'Which shortcut checks spelling across all slides in PowerPoint?', ur: 'پوری پریزنٹیشن میں اسپیلنگ چیک کس کی سے ہوتا ہے؟' }, options: ['F7', 'F5', 'F9', 'F12'], correctIndex: 0, explanation: { en: 'F7 runs Spell Check in Word, Excel, and PowerPoint.', ur: 'F7 تمام آفس ایپس میں اسپیلنگ چیک چلاتا ہے۔' } },
        { id: 'm43-3', difficulty: 'Medium', question: { en: 'One-click coordinated combinations of fill, border, and shadow are called:', ur: 'ایک کلک میں رنگ، بارڈر اور سائے کا مجموعہ کیا کہلاتا ہے؟' }, options: ['Smart Guides', 'Slide Masters', 'Quick Styles', 'Transitions'], correctIndex: 2, explanation: { en: 'Quick Styles match the active theme palette automatically.', ur: 'انہیں Quick Styles کہتے ہیں۔' } },
        { id: 'm43-4', difficulty: 'Easy', question: { en: 'To place free text anywhere outside default placeholders, insert a:', ur: 'پلیس ہولڈر کے باہر کہیں بھی ٹیکسٹ لکھنے کے لیے کیا شامل کرتے ہیں؟' }, options: ['Header', 'Transition', 'Section Break', 'Text Box'], correctIndex: 3, explanation: { en: 'Insert → Text Box places editable text freely on any slide.', ur: 'Insert → Text Box کہیں بھی ٹیکسٹ رکھنے کی اجازت دیتا ہے۔' } },
      ],
    },
    {
      id: 't4-4',
      chapterId: 'ch4',
      number: '4.4',
      title: { en: 'Tables and Charts in a Presentation', ur: 'پریزنٹیشن میں ٹیبلز اور چارٹس' },
      summary: {
        en: 'Inserting native tables, embedding Excel worksheets, applying Table Styles, inserting charts, and resizing/moving charts cleanly.',
        ur: 'ٹیبل ڈالنا، ایکسل ورک شیٹ شامل کرنا، ٹیبل اسٹائلز، چارٹ شامل کرنا اور چارٹ کا سائز/مقام تبدیل کرنا۔',
      },
      officialPoints: [
        'Inserting a PowerPoint Table',
        'Inserting an Excel Worksheet inside a Slide',
        'Applying Table Styles',
        'Inserting a Chart',
        'Resizing & Moving a Chart',
      ],
      diagramIds: ['excel-chart'],
      sections: [
        {
          outlineCode: '4.4',
          title: { en: 'Adding Structured Data & Charts to Slides', ur: 'سلائیڈز پر ٹیبلز اور چارٹس شامل کرنا' },
          points: [
            { heading: { en: 'Insert Table vs Excel Spreadsheet', ur: 'ٹیبل بمقابلہ ایکسل اسپریڈشیٹ' }, body: { en: 'Insert → Table creates a clean presentation grid (styled via Table Tools → Design → Table Styles). Insert → Table → Excel Spreadsheet embeds a live miniature Excel sheet right on the slide so formulas work automatically!', ur: 'عام ٹیبل خوبصورتی کے لیے ہوتا ہے جبکہ Insert → Table → Excel Spreadsheet لگانے سے سلائیڈ میں ہی ایکسل کے فارمولے چلتے ہیں۔' } },
            { heading: { en: 'Inserting, Resizing & Moving Charts', ur: 'چارٹ شامل کرنا اور سائز/جگہ بدلنا' }, body: { en: 'Insert → Chart opens a mini Excel datasheet window to type values. Drag corner handles (never side handles alone) to resize proportionally; drag the outer chart border to move cleanly.', ur: 'Insert → Chart کے ساتھ ایکسل کی چھوٹی شیٹ کھلتی ہے؛ کونوں سے پکڑ کر سائز اور باہری بارڈر سے پکڑ کر جگہ بدلیں۔' } },
          ],
        },
      ],
      keyPoints: [
        { en: 'Embedded Excel Spreadsheet inside PowerPoint supports live Excel formulas.', ur: 'سلائیڈ کے اندر شامل کی گئی Excel Spreadsheet میں اصل فارمولے چلتے ہیں۔' },
        { en: 'Always drag a corner handle when resizing charts so text/proportions never distort.', ur: 'چارٹ کا سائز بدلتے وقت ہمیشہ کونے والا ہینڈل کھینچیں۔' },
      ],
      shortQAs: [
        { id: 'sq44-1', outlineRef: '4.4', marks: 3, question: { en: 'Why might you insert an Excel Spreadsheet instead of a normal PowerPoint Table?', ur: 'عام پاورپوائنٹ ٹیبل کے بجائے Excel Spreadsheet کیوں ڈالتے ہیں؟' }, answer: { en: 'A normal PowerPoint table only displays static text/numbers. An embedded Excel Spreadsheet brings Excel’s Ribbon, formulas (=SUM, =AVERAGE), and automatic recalculation directly inside the slide.', ur: 'عام ٹیبل صرف ساکت ڈیٹا دکھاتا ہے جبکہ ایمبیڈڈ ایکسل شیٹ کے اندر =SUM اور =AVERAGE جیسے فارمولے خودکار کام کرتے ہیں۔' } },
        { id: 'sq44-2', outlineRef: '4.4', marks: 2, question: { en: 'How do you move and resize a chart properly on a slide?', ur: 'سلائیڈ پر چارٹ کا مقام اور سائز درست طریقے سے کیسے بدلیں؟' }, answer: { en: 'Drag the empty outer frame/border to move the whole chart. Drag a corner resizing handle to enlarge or shrink it proportionally without distorting labels.', ur: 'جگہ بدلنے کے لیے باہری بارڈر سے کھینچیں اور تناسب خراب نہ ہو اس لیے کونے کے ہینڈل سے سائز بدلیں۔' } },
      ],
      longQAs: [
        {
          id: 'lq44-1',
          marks: 10,
          question: { en: 'Explain how to insert and format tables, embedded Excel worksheets, and charts in PowerPoint 2016.', ur: 'پاورپوائنٹ 2016 میں ٹیبل، ایمبیڈڈ ایکسل ورک شیٹ اور چارٹ شامل اور فارمیٹ کرنے کا طریقہ لکھیں۔' },
          intro: { en: 'Visual tables and charts transform dense statistics into clear presentation visuals that engage audiences immediately.', ur: 'ٹیبلز اور چارٹس پیچیدہ اعداد و شمار کو پرکشش اور قابلِ فہم بصری شکل میں پیش کرتے ہیں۔' },
          diagramId: 'excel-chart',
          sections: [
            {
              heading: { en: '1. Native Tables & Embedded Excel Sheets', ur: '1. ٹیبلز اور ایکسل شیٹس' },
              points: [
                { en: 'Insert → Table grid or Insert Table dialog. Apply Table Styles (Header Row, Banded Rows, Shading, Borders).', ur: 'ٹیبل شامل کر کے Table Styles، شیڈنگ اور بارڈر لگائیں۔' },
                { en: 'Insert → Table → Excel Spreadsheet embeds live formula support inside the slide.', ur: 'Excel Spreadsheet سے سلائیڈ کے اندر ہی فارمولے چلائیں۔' },
              ],
            },
            {
              heading: { en: '2. Charts (Insert → Chart)', ur: '2. چارٹس' },
              points: [
                { en: 'Select type (Column/Line/Pie), edit data inside the popup worksheet, apply Quick Styles, resize via corner handles, and move via outer border.', ur: 'چارٹ ٹائپ چن کر ڈیٹا درج کریں، اسٹائل لگائیں اور سائز/جگہ ترتیب دیں۔' },
              ],
            },
          ],
          conclusion: { en: 'Combining tables and charts keeps business and academic slides concise and evidence-driven.', ur: 'ٹیبلز اور چارٹس کے استعمال سے سلائیڈز مختصر اور مدلل بنتی ہیں۔' },
          markingGuide: [
            { part: 'Introduction', marks: 1 },
            { part: 'Table + Table Styles', marks: 2.5 },
            { part: 'Embedded Excel Worksheet', marks: 2 },
            { part: 'Chart insertion + diagram + resize/move', marks: 3.5 },
            { part: 'Conclusion', marks: 1 },
          ],
        },
      ],
      mcqs: [
        { id: 'm44-1', difficulty: 'Easy', question: { en: 'Where do you find the option to insert an Excel Spreadsheet inside a PowerPoint slide?', ur: 'سلائیڈ میں Excel Spreadsheet شامل کرنے کا آپشن کہاں ہے؟' }, options: ['Insert → Table → Excel Spreadsheet', 'Home → Slides', 'Design → Variants', 'Review → Proofing'], correctIndex: 0, explanation: { en: 'Located inside the Insert → Table dropdown menu.', ur: 'Insert → Table کے اندر یہ آپشن موجود ہے۔' } },
        { id: 'm44-2', difficulty: 'Easy', question: { en: 'To resize a chart proportionally without distorting it, drag a:', ur: 'تناسب خراب کیے بغیر چارٹ کا سائز بدلنے کے لیے کیا کھینچتے ہیں؟' }, options: ['Side edge only', 'Top edge only', 'Corner handle', 'Legend text'], correctIndex: 2, explanation: { en: 'Corner handles scale width and height proportionally.', ur: 'کونے کے ہینڈل چوڑائی اور اونچائی کو برابر بڑھاتے ہیں۔' } },
        { id: 'm44-3', difficulty: 'Medium', question: { en: 'When you insert a Chart in PowerPoint, values are edited inside a popup:', ur: 'پاورپوائنٹ میں چارٹ ڈالنے پر ڈیٹا کہاں لکھا جاتا ہے؟' }, options: ['Notepad file', 'Excel datasheet window', 'Access table', 'Word header'], correctIndex: 1, explanation: { en: 'PowerPoint opens a linked miniature Excel grid for editing chart numbers.', ur: 'ایکسل کی چھوٹی ونڈو کھلتی ہے۔' } },
        { id: 'm44-4', difficulty: 'Easy', question: { en: 'Pre-built visual color themes for tables are called:', ur: 'ٹیبلز کے لیے تیار شدہ رنگوں اور بارڈرز کے ڈیزائن کیا کہلاتے ہیں؟' }, options: ['Transitions', 'Macros', 'KeyTips', 'Table Styles'], correctIndex: 3, explanation: { en: 'Table Tools → Design → Table Styles formats whole tables instantly.', ur: 'انہیں Table Styles کہتے ہیں۔' } },
      ],
    },
    {
      id: 't4-5',
      chapterId: 'ch4',
      number: '4.5',
      title: { en: 'Using Animation', ur: 'اینیمیشن کا استعمال' },
      summary: {
        en: 'Slide Transitions, 4 Animation types (Entrance, Emphasis, Exit, Motion Path), Start Options & Timing, Set Up Slide Show, Presenter View, and official Zoom tool note.',
        ur: 'سلائیڈ ٹرانزیشنز، اینیمیشن کی 4 اقسام، اسٹارٹ آپشنز اور ٹائمنگ، سلائیڈ شو سیٹ اپ، پریزنٹر ویو اور Zoom ٹول نوٹ۔',
      },
      officialPoints: [
        'Applying Transition Effects',
        'Applying Animations (Entrance, Emphasis, Exit)',
        'Motion Path Animation',
        'Start Options (On Click / With Previous / After Previous) & Timing',
        'Setting Up a Slide Show & Running (F5 / Shift+F5)',
        'Presenter View',
        'Zoom Tool (Office 2016 vs Microsoft 365 Note)',
      ],
      diagramIds: ['ppt-animation-timeline'],
      sections: [
        {
          outlineCode: '4.5',
          title: { en: 'Transitions, Animations, Timing & Slide Show', ur: 'ٹرانزیشنز، اینیمیشنز، ٹائمنگ اور سلائیڈ شو' },
          points: [
            { heading: { en: 'Transition vs Animation', ur: 'ٹرانزیشن بمقابلہ اینیمیشن' }, body: { en: 'A Transition controls movement BETWEEN slides (Fade, Push, Wipe — 1 per slide). An Animation moves an individual OBJECT inside a slide (text box, shape, picture, chart).', ur: 'Transition دو سلائیڈز کے درمیان اثر ہے (ایک سلائیڈ پر ایک) جبکہ Animation سلائیڈ کے اندر کسی چیز (ٹیکسٹ/تصویر/چارٹ) پر لگتی ہے۔' } },
            { heading: { en: '4 Animation Categories', ur: 'اینیمیشن کی 4 اقسام' }, body: { en: 'Entrance (green: Appear, Fly In), Emphasis (yellow: Pulse, Spin), Exit (red: Fade Out, Fly Out), and Motion Paths (lines, arcs, custom route).', ur: 'اینٹرنس (سبز)، ایمفیسس (پیلا)، ایگزٹ (سرخ) اور موشن پاتھ (مخصوص راستے پر حرکت)۔' } },
            { heading: { en: 'Start Options & Timing', ur: 'اسٹارٹ آپشنز اور ٹائمنگ' }, body: { en: 'On Click (waits for presenter click), With Previous (runs simultaneously), After Previous (runs automatically when the previous animation finishes). Set Duration (speed) and Delay (pause).', ur: 'On Click (کلک پر)، With Previous (ساتھ ہی) اور After Previous (پچھلے کے ختم ہوتے ہی)۔ Duration رفتار اور Delay وقفہ ہے۔' } },
            { heading: { en: 'Set Up Slide Show & Presenter View', ur: 'سلائیڈ شو سیٹ اپ اور پریزنٹر ویو' }, body: { en: 'Slide Show → Set Up Slide Show configures kiosk loops (Esc until stopped), speaker mode, or slide ranges. Presenter View (Alt+F5) shows current slide, next slide, timer, and private notes on laptop while audience sees clean fullscreen slides.', ur: 'Set Up Slide Show لوپ/رینج سیٹ کرتا ہے۔ Presenter View (Alt+F5) میں پریزنٹر کو ٹائمر، اگلی سلائیڈ اور نوٹس نظر آتے ہیں جبکہ پروجیکٹر پر صرف صاف سلائیڈ آتی ہے۔' }, code: 'F5 / Shift+F5 / Alt+F5' },
          ],
          note: {
            en: 'Office 2016 Zoom Tool Note: The official PBTE outline mentions creating interactive presentations with the "Zoom tool" (Summary Zoom / Slide Zoom). Note that Slide/Summary Zoom debuted in PowerPoint 2019 & Microsoft 365—standalone PowerPoint 2016 does NOT include it natively (use Action/Hyperlink buttons instead in 2016).',
            ur: 'آفس 2016 زوم ٹول نوٹ: آفیشل سلیبس میں Zoom tool کا ذکر ہے۔ یاد رکھیں کہ Summary/Slide Zoom فیچر PowerPoint 2019 اور Microsoft 365 میں متعارف ہوا تھا؛ سادہ PowerPoint 2016 میں اس کے متبادل Hyperlink یا Action Buttons استعمال ہوتے ہیں۔',
          },
        },
      ],
      keyPoints: [
        { en: 'Transition = slide-to-slide effect; Animation = object effect inside one slide.', ur: 'ٹرانزیشن سلائیڈز کے درمیان اور اینیمیشن سلائیڈ کے اندر آبجیکٹس پر لگتی ہے۔' },
        { en: '4 Animation types: Entrance, Emphasis, Exit, Motion Path.', ur: '4 اینیمیشن اقسام: Entrance، Emphasis، Exit اور Motion Path۔' },
        { en: '3 Start options: On Click, With Previous, After Previous.', ur: '3 اسٹارٹ آپشنز: On Click، With Previous اور After Previous۔' },
      ],
      shortQAs: [
        { id: 'sq45-1', outlineRef: '4.5', marks: 3, question: { en: 'Differentiate between Slide Transition and Animation.', ur: 'سلائیڈ ٹرانزیشن اور اینیمیشن میں فرق لکھیں۔' }, answer: { en: 'A Transition is the visual effect applied when moving from one whole slide to the next (only one per slide). An Animation is a visual effect applied to individual objects inside a slide such as text boxes, shapes, or charts.', ur: 'ٹرانزیشن ایک سلائیڈ سے دوسری سلائیڈ میں بدلنے کا اثر ہے، جبکہ اینیمیشن سلائیڈ کے اندر موجود الگ الگ آبجیکٹس (ٹیکسٹ، شیپ، چارٹ) پر لگائی جاتی ہے۔' } },
        { id: 'sq45-2', outlineRef: '4.5', marks: 2, question: { en: 'Name the four types of animations in PowerPoint 2016.', ur: 'پاورپوائنٹ 2016 میں اینیمیشن کی چار اقسام کے نام لکھیں۔' }, answer: { en: '(1) Entrance, (2) Emphasis, (3) Exit, and (4) Motion Paths.', ur: '(1) Entrance، (2) Emphasis، (3) Exit اور (4) Motion Paths۔' } },
        { id: 'sq45-3', outlineRef: '4.5', marks: 3, question: { en: 'Explain Presenter View and its advantage.', ur: 'پریزنٹر ویو کیا ہے اور اس کا کیا فائدہ ہے؟' }, answer: { en: 'Presenter View (Alt+F5) displays the current slide, next slide preview, elapsed timer, and private speaker notes on the presenter’s laptop screen, while the audience projector shows only the clean full-screen slide.', ur: 'پریزنٹر ویو میں مقرر کی اسکرین پر موجودہ سلائیڈ، اگلی سلائیڈ، ٹائمر اور ذاتی نوٹس نظر آتے ہیں جبکہ سامعین کو صرف صاف سلائیڈ دکھائی دیتی ہے۔' }, shortcut: 'Alt + F5' },
      ],
      longQAs: [
        {
          id: 'lq45-1',
          marks: 10,
          question: { en: 'Explain Transitions, the four types of Animations, Timing options, Slide Show setup, and Presenter View with a diagram.', ur: 'ڈایاگرام کے ساتھ ٹرانزیشنز، اینیمیشن کی 4 اقسام، ٹائمنگ آپشنز، سلائیڈ شو سیٹ اپ اور پریزنٹر ویو کی وضاحت کریں۔' },
          intro: { en: 'Purposeful transitions and animations guide audience attention step by step instead of overwhelming viewers with static crowded slides.', ur: 'مناسب ٹرانزیشن اور اینیمیشن سامعین کی توجہ کو ترتیب وار اہم نکات پر مرکوز رکھتی ہیں۔' },
          diagramId: 'ppt-animation-timeline',
          sections: [
            {
              heading: { en: '1. Transitions vs Animations', ur: '1. ٹرانزیشن بمقابلہ اینیمیشن' },
              points: [
                { en: 'Transitions animate the switch between whole slides (Fade, Push, Wipe).', ur: 'ٹرانزیشنز پوری سلائیڈ کے بدلنے کا عمل دکھاتی ہیں۔' },
                { en: 'Animations act on objects: Entrance (green), Emphasis (yellow), Exit (red), and Motion Paths.', ur: 'اینیمیشنز آبجیکٹس پر: اینٹرنس، ایمفیسس، ایگزٹ اور موشن پاتھ۔' },
              ],
            },
            {
              heading: { en: '2. Start Options, Timing & Slide Show', ur: '2. اسٹارٹ آپشنز، ٹائمنگ اور سلائیڈ شو' },
              points: [
                { en: 'On Click, With Previous, After Previous; control Duration and Delay.', ur: 'تین اسٹارٹ آپشنز، Duration اور Delay۔' },
                { en: 'Set Up Slide Show (loop continuously until Esc), run with F5 / Shift+F5, and present professionally using Presenter View (Alt+F5).', ur: 'سلائیڈ شو سیٹ اپ اور پریزنٹر ویو (Alt+F5)۔' },
                { en: 'Note: Interactive Summary/Slide Zoom requires PowerPoint 2019/365; use Hyperlinks/Action Buttons in PowerPoint 2016.', ur: 'Zoom ٹول نوٹ: 2016 میں متبادل Hyperlink / Action Buttons ہیں۔' },
              ],
            },
          ],
          conclusion: { en: 'Restrained, consistent animation enhances clarity and makes classroom or corporate presentations memorable.', ur: 'متوازن اینیمیشن پریزنٹیشن کو دلچسپ، واضح اور یادگار بناتی ہے۔' },
          markingGuide: [
            { part: 'Transition vs Animation + diagram', marks: 3 },
            { part: '4 Animation categories', marks: 2.5 },
            { part: 'Start options & Timing', marks: 2 },
            { part: 'Slide Show setup, Presenter View & Zoom note', marks: 1.5 },
            { part: 'Conclusion', marks: 1 },
          ],
        },
      ],
      mcqs: [
        { id: 'm45-1', difficulty: 'Easy', question: { en: 'An effect applied when moving from Slide 1 to Slide 2 is called a:', ur: 'سلائیڈ 1 سے سلائیڈ 2 پر جانے کا بصری اثر کیا کہلاتا ہے؟' }, options: ['Animation', 'Layout', 'Transition', 'Motion Path'], correctIndex: 2, explanation: { en: 'Transitions work between slides; Animations work on objects.', ur: 'سلائیڈز کے درمیان اثر Transition کہلاتا ہے۔' } },
        { id: 'm45-2', difficulty: 'Medium', question: { en: 'Which animation color represents "Exit" effects in PowerPoint?', ur: 'پاورپوائنٹ میں Exit اینیمیشن کس رنگ سے دکھائی جاتی ہے؟' }, options: ['Red', 'Green', 'Yellow', 'Blue'], correctIndex: 0, explanation: { en: 'Green = Entrance, Yellow = Emphasis, Red = Exit.', ur: 'سرخ رنگ Exit اینیمیشن کی علامت ہے۔' } },
        { id: 'm45-3', difficulty: 'Medium', question: { en: 'Which Start Option begins an animation automatically right after the previous animation ends?', ur: 'کون سا آپشن پچھلی اینیمیشن ختم ہوتے ہی اگلی خودکار شروع کر دیتا ہے؟' }, options: ['On Click', 'With Previous', 'Manual', 'After Previous'], correctIndex: 3, explanation: { en: 'After Previous chains animations automatically in sequence.', ur: 'After Previous پچھلی کے مکمل ہوتے ہی شروع کرتا ہے۔' } },
        { id: 'm45-4', difficulty: 'Hard', question: { en: 'In standalone PowerPoint 2016, which feature replaces Summary/Slide Zoom (introduced in 2019/365)?', ur: 'سادہ پاورپوائنٹ 2016 میں Slide Zoom کا متبادل کون سا فیچر ہے؟' }, options: ['Format Painter', 'Hyperlinks / Action Buttons', 'AutoSum', 'Macros'], correctIndex: 1, explanation: { en: 'Use Hyperlinks or Action Buttons to jump non-linearly to specific slides in PowerPoint 2016.', ur: '2016 میں کسی بھی سلائیڈ پر جانے کے لیے Hyperlink یا Action Buttons لگاتے ہیں۔' } },
      ],
    },
  ],
};
