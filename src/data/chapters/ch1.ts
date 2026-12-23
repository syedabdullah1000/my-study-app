import type { Chapter } from '../../types/syllabus';

export const CHAPTER_1: Chapter = {
  id: 'ch1',
  number: 1,
  theme: 'general',
  title: {
    en: 'Introduction to Office Automation Software',
    ur: 'آفس آٹومیشن سافٹ ویئر کا تعارف',
  },
  subtitle: {
    en: 'Office Automation, Open Source vs Proprietary, MS Office Suite 2016 & Primary User Interface',
    ur: 'آفس آٹومیشن، اوپن سورس اور پروپرائٹری سافٹ ویئر، آفس 2016 سویٹ اور بنیادی یوزر انٹرفیس',
  },
  practicalRange: 'Practicals 1–2',
  examFocus: {
    en: 'Frequently asked for Open Source vs Proprietary (10-mark long Q), file extensions, and labelled MS Office window parts.',
    ur: 'اوپن سورس اور پروپرائٹری کا فرق (10 نمبر کا لانگ سوال)، فائل ایکسٹینشنز اور ونڈو کے حصے اکثر امتحان میں آتے ہیں۔',
  },
  topics: [
    {
      id: 't1-1',
      chapterId: 'ch1',
      number: '1.1',
      title: {
        en: 'Introduction: Office Automation Software',
        ur: 'تعارف: آفس آٹومیشن سافٹ ویئر',
      },
      summary: {
        en: 'Meaning and purpose of office automation, plus licence classification into 1.1.1 Open Source Software and 1.1.2 Proprietary Software.',
        ur: 'آفس آٹومیشن کا مطلب اور مقصد، نیز لائسنس کی بنیاد پر 1.1.1 اوپن سورس اور 1.1.2 پروپرائٹری سافٹ ویئر کی درجہ بندی۔',
      },
      officialPoints: [
        '1.1 Office Automation & its purpose',
        '1.1.1 Open Source Software',
        '1.1.2 Proprietary Software',
      ],
      diagramIds: ['office-flow'],
      sections: [
        {
          outlineCode: '1.1',
          title: { en: 'What is Office Automation?', ur: 'آفس آٹومیشن کیا ہے؟' },
          intro: {
            en: 'An office receives, processes, stores, and distributes information. Office automation replaces slow manual paperwork with computer hardware and software.',
            ur: 'دفتر وہ جگہ ہے جہاں معلومات موصول کی جاتی ہیں، ان پر کام ہوتا ہے، محفوظ رکھی جاتی ہیں اور آگے بھیجی جاتی ہیں۔ آفس آٹومیشن کا مطلب کمپیوٹر اور سافٹ ویئر کی مدد سے یہ تمام کام تیز اور درست طریقے سے کرنا ہے۔',
          },
          points: [
            {
              heading: { en: 'Office Automation Software', ur: 'آفس آٹومیشن سافٹ ویئر' },
              body: {
                en: 'Application software designed specifically for daily office tasks such as typing documents, performing calculations, making presentations, and storing records.',
                ur: 'ایسا ایپلیکیشن سافٹ ویئر جو روزمرہ دفتری کاموں مثلاً ٹائپنگ، حساب کتاب، پریزنٹیشن اور ریکارڈ محفوظ کرنے کے لیے بنایا گیا ہو۔',
              },
            },
            {
              heading: { en: 'Key Benefits', ur: 'اہم فوائد' },
              body: {
                en: 'Saves significant time, reduces human errors, lowers paper/storage cost, improves neatness, and allows quick searching and sharing.',
                ur: 'وقت کی بچت، انسانی غلطیوں میں کمی، کاغذ اور جگہ کے خرچ میں کمی، کام میں صفائی، اور فائلوں کی فوری تلاش اور ترسیل۔',
              },
            },
            {
              heading: { en: 'Basic Workflow', ur: 'بنیادی طریقہ کار' },
              body: {
                en: 'Input / Create → Process / Format → Store / Save → Retrieve → Share / Print.',
                ur: 'ان پٹ (بنانا) ← پروسیس (فارمیٹ یا حساب) ← اسٹور (محفوظ کرنا) ← دوبارہ کھولنا ← شیئر یا پرنٹ کرنا۔',
              },
            },
          ],
          example: {
            title: { en: 'Real Office Example', ur: 'حقیقی دفتری مثال' },
            body: {
              en: 'A college clerk types one admission notice in Word, saves it, and prints 200 identical copies instead of writing each notice by hand.',
              ur: 'کالج کا کلرک داخلہ نوٹس ورڈ میں ایک بار ٹائپ کر کے محفوظ کر لیتا ہے اور ہاتھ سے لکھنے کے بجائے 200 صاف کاپیاں پرنٹ کر لیتا ہے۔',
            },
          },
        },
        {
          outlineCode: '1.1.1',
          title: { en: 'Open Source Software', ur: 'اوپن سورس سافٹ ویئر' },
          points: [
            {
              heading: { en: 'Definition', ur: 'تعریف' },
              body: {
                en: 'Software whose source code is publicly available under a licence that gives users freedom to use, study, modify, and redistribute it.',
                ur: 'ایسا سافٹ ویئر جس کا سورس کوڈ لائسنس کے تحت عام دستیاب ہوتا ہے اور صارف اسے استعمال کرنے، پڑھنے، تبدیل کرنے اور دوسروں کو دینے کی آزادی رکھتا ہے۔',
              },
            },
            {
              heading: { en: 'Source Code Access', ur: 'سورس کوڈ تک رسائی' },
              body: {
                en: 'Source code consists of the original instructions written by programmers. Open access lets developers inspect security and fix bugs collaboratively.',
                ur: 'سورس کوڈ وہ اصل ہدایات ہیں جو پروگرامر لکھتے ہیں۔ کھلا کوڈ ہونے کی وجہ سے ماہرین غلطیاں ٹھیک کر سکتے ہیں اور سیکیورٹی جانچ سکتے ہیں۔',
              },
            },
            {
              heading: { en: 'Cost & Examples', ur: 'قیمت اور مثالیں' },
              body: {
                en: 'Usually free of cost, though "open source" primarily means freedom, not always zero price. Examples: LibreOffice, Linux, Mozilla Firefox, VLC Media Player.',
                ur: 'عموماً مفت ہوتا ہے لیکن اس کا اصل مطلب آزادی ہے، محض مفت ہونا نہیں۔ مثالیں: LibreOffice، Linux، Mozilla Firefox، VLC Media Player۔',
              },
            },
          ],
        },
        {
          outlineCode: '1.1.2',
          title: { en: 'Proprietary Software', ur: 'پروپرائٹری سافٹ ویئر' },
          points: [
            {
              heading: { en: 'Definition', ur: 'تعریف' },
              body: {
                en: 'Closed-source software legally owned by a company or individual. Users must obey licence restrictions on copying, editing, and sharing.',
                ur: 'ایسا سافٹ ویئر جو کسی کمپنی یا شخص کی قانونی ملکیت ہوتا ہے اور اس کے لائسنس میں کاپی، تبدیلی اور شیئرنگ پر پابندی ہوتی ہے۔',
              },
            },
            {
              heading: { en: 'Ownership vs Licence', ur: 'ملکیت بمقابلہ لائسنس' },
              body: {
                en: 'Buying Microsoft Office gives you a licence to use it—you do not become the owner of the software or its secret source code.',
                ur: 'MS Office خریدنے پر آپ کو صرف استعمال کا لائسنس ملتا ہے؛ آپ اس سافٹ ویئر یا خفیہ سورس کوڈ کے مالک نہیں بنتے۔',
              },
            },
            {
              heading: { en: 'Examples', ur: 'مثالیں' },
              body: {
                en: 'Microsoft Office 2016, Microsoft Windows, Adobe Photoshop, CorelDRAW.',
                ur: 'Microsoft Office 2016، Microsoft Windows، Adobe Photoshop، CorelDRAW۔',
              },
            },
          ],
        },
      ],
      tables: [
        {
          title: { en: 'Open Source vs Proprietary Software', ur: 'اوپن سورس اور پروپرائٹری سافٹ ویئر کا فرق' },
          headers: ['Feature', 'Open Source Software', 'Proprietary Software'],
          rows: [
            ['Source Code', 'Open and viewable', 'Closed / kept secret'],
            ['Modification', 'Allowed under licence', 'Not allowed without owner permission'],
            ['Cost', 'Usually free of cost', 'Often paid (commercial licence)'],
            ['Support', 'Community forums / optional paid', 'Official vendor / company support'],
            ['Office Example', 'LibreOffice Writer / Calc', 'Microsoft Word / Excel 2016'],
          ],
        },
      ],
      memoryTrick: {
        en: 'Remember: O = Open code (LibreOffice, Linux). P = Private / Paid / Permission needed (MS Office, Windows, Photoshop).',
        ur: 'یاد رکھنے کا ٹرک: O سے Open code (LibreOffice، Linux) اور P سے Private/Paid (MS Office، Windows، Photoshop)۔',
      },
      keyPoints: [
        { en: 'Office automation speeds up typing, calculation, storage, and communication.', ur: 'آفس آٹومیشن ٹائپنگ، حساب، ریکارڈ اور رابطے کا کام تیز کرتی ہے۔' },
        { en: 'Open source guarantees freedom to study, change, and share source code.', ur: 'اوپن سورس سافٹ ویئر میں سورس کوڈ پڑھنے، بدلنے اور شیئر کرنے کی آزادی ہوتی ہے۔' },
        { en: 'Microsoft Office 2016 is proprietary software used under licence.', ur: 'Microsoft Office 2016 لائسنس کے تحت چلنے والا پروپرائٹری سافٹ ویئر ہے۔' },
      ],
      shortQAs: [
        {
          id: 'sq11-1',
          outlineRef: '1.1',
          marks: 3,
          question: { en: 'Define office automation and state two benefits.', ur: 'آفس آٹومیشن کی تعریف کریں اور دو فوائد لکھیں۔' },
          answer: {
            en: 'Office automation means using computers and application software to create, process, store, and share office information electronically. Benefits: (1) It saves time by eliminating repetitive manual typing/calculations. (2) It reduces human errors and keeps files organized for quick searching.',
            ur: 'آفس آٹومیشن سے مراد دفتری معلومات کو کمپیوٹر اور ایپلیکیشن سافٹ ویئر کے ذریعے تیار، پروسیس، محفوظ اور شیئر کرنا ہے۔ فوائد: (1) بار بار ہاتھ سے لکھنے اور حساب کا وقت بچता ہے۔ (2) غلطیاں کم ہوتی ہیں اور ریکارڈ فوراً تلاش ہو جاتا ہے۔',
          },
          example: 'Using MS Word for notices and Excel for fee sheets.',
        },
        {
          id: 'sq11-2',
          outlineRef: '1.1.1',
          marks: 3,
          question: { en: 'What is open source software? Give two examples.', ur: 'اوپن سورس سافٹ ویئر کیا ہے؟ دو مثالیں دیں۔' },
          answer: {
            en: 'Open source software is software whose source code is freely accessible under a licence that lets users run, study, modify, and redistribute it. Usually it is free, though freedom—not price—is its core feature.',
            ur: 'اوپن سورس وہ سافٹ ویئر ہے جس کا سورس کوڈ لائسنس کے تحت کھلا ہوتا ہے تاکہ صارف اسے استعمال، مطالعہ، ترمیم اور شیئر کر سکے۔ یہ عموماً مفت ہوتا ہے مگر اصل پہچان آزادی ہے۔',
          },
          example: 'LibreOffice, Linux, Mozilla Firefox, VLC.',
        },
        {
          id: 'sq11-3',
          outlineRef: '1.1.2',
          marks: 3,
          question: { en: 'What is proprietary software? Give two examples.', ur: 'پروپرائٹری سافٹ ویئر کیا ہے؟ دو مثالیں دیں۔' },
          answer: {
            en: 'Proprietary software is owned by a company or individual. Its source code is kept secret, and its licence forbids unauthorized copying, modification, or redistribution. Users only buy a licence to use it.',
            ur: 'پروپرائٹری سافٹ ویئر کسی کمپنی یا فرد کی ملکیت ہوتا ہے۔ اس کا سورس کوڈ خفیہ رہتا ہے اور لائسنس کے بغیر کاپی یا تبدیلی کی اجازت نہیں ہوتی۔ صارف کو صرف استعمال کا حق ملتا ہے۔',
          },
          example: 'Microsoft Office 2016, Windows 10, Adobe Photoshop.',
        },
        {
          id: 'sq11-4',
          outlineRef: '1.1.1',
          marks: 2,
          question: { en: 'What is meant by source code?', ur: 'سورس کوڈ سے کیا مراد ہے؟' },
          answer: {
            en: 'Source code is the human-readable set of instructions written by programmers in a programming language (like C++, Python, or Java) to build a software application.',
            ur: 'سورس کوڈ کسی پروگرامنگ زبان میں پروگرامرز کی لکھی ہوئی وہ اصل ہدایات ہیں جن سے کوئی سافٹ ویئر تیار ہوتا ہے۔',
          },
        },
      ],
      longQAs: [
        {
          id: 'lq11-1',
          marks: 10,
          question: {
            en: 'Differentiate between Open Source Software and Proprietary Software with suitable examples.',
            ur: 'مناسب مثالوں کے ساتھ اوپن سورس اور پروپرائٹری سافٹ ویئر میں فرق واضح کریں۔',
          },
          intro: {
            en: 'Based on licensing and source-code availability, computer software is broadly classified into two categories: Open Source Software and Proprietary Software. Choosing the right category affects cost, flexibility, security, and support in an office.',
            ur: 'لائسنس اور سورس کوڈ کی دستیابی کے لحاظ سے سافٹ ویئر کو دو بڑی اقسام میں تقسیم کیا جاتا ہے: اوپن سورس اور پروپرائٹری سافٹ ویئر۔ کسی بھی دفتر کے لیے صحیح انتخاب خرچ، سہولت اور سیکیورٹی پر اثر انداز ہوتا ہے۔',
          },
          diagramId: 'office-flow',
          sections: [
            {
              heading: { en: '1. Open Source Software (1.1.1)', ur: '1. اوپن سورس سافٹ ویئر (1.1.1)' },
              points: [
                { en: 'Source code is open under a licence permitting users to inspect, modify, and share improvements.', ur: 'سورس کوڈ کھلا ہوتا ہے جسے پڑھنے، بدلنے اور شیئر کرنے کی اجازت ہوتی ہے۔' },
                { en: 'Typically free of cost, making it affordable for schools, startups, and government labs.', ur: 'عموماً مفت ملتا ہے اس لیے تعلیمی اداروں کے لیے کم خرچ ہوتا ہے۔' },
                { en: 'Security bugs are reviewed openly by global communities of developers.', ur: 'دنیا بھر کے ماہرین مل کر خامیوں کی اصلاح اور سیکیورٹی بہتر بناتے ہیں۔' },
              ],
            },
            {
              heading: { en: '2. Proprietary Software (1.1.2)', ur: '2. پروپرائٹری سافٹ ویئر (1.1.2)' },
              points: [
                { en: 'Owned exclusively by a vendor (such as Microsoft or Adobe); source code remains confidential.', ur: 'یہ کسی کمپنی (جیسے مائیکروسافٹ) کی ملکیت ہوتا ہے اور کوڈ خفیہ رہتا ہے۔' },
                { en: 'Users purchase a licence key to use the program and cannot legally pirate, edit, or resell it.', ur: 'صارف صرف لائسنس خرید کر استعمال کرتا ہے، غیر قانونی کاپی یا تبدیلی ممنوع ہے۔' },
                { en: 'Backed by official customer support, structured updates, and polished enterprise features.', ur: 'باقاعدہ کمپنی سپورٹ، اپ ڈیٹس اور پروفیشنل فیچرز فراہم کیے جاتے ہیں۔' },
              ],
            },
          ],
          table: {
            title: { en: 'Point-by-Point Comparison', ur: 'نقطہ بہ نقطہ موازنہ' },
            headers: ['Basis', 'Open Source', 'Proprietary'],
            rows: [
              ['Source Code', 'Publicly available', 'Secret / Closed'],
              ['Modification', 'Permitted by licence', 'Restricted by owner'],
              ['Cost', 'Usually free', 'Usually paid licence'],
              ['Support', 'Community driven', 'Vendor technical support'],
              ['Redistribution', 'Allowed freely', 'Prohibited without licence'],
              ['Examples', 'LibreOffice, Linux, Firefox, VLC', 'MS Office, Windows, Photoshop'],
            ],
          },
          conclusion: {
            en: 'Both software types are valuable. Organizations needing zero licensing cost and customization prefer Open Source, while offices requiring industry-standard compatibility and vendor support often select Proprietary suites such as Microsoft Office 2016.',
            ur: 'دونوں اقسام اپنی جگہ مفید ہیں۔ کم بجٹ اور آزادی چاہنے والے ادارے اوپن سورس اپناتے ہیں، جبکہ آفیشل سپورٹ اور معیاری فیچرز کے لیے MS Office جیسے پروپرائٹری سافٹ ویئر منتخب کیے جاتے ہیں۔',
          },
          markingGuide: [
            { part: 'Introduction', marks: 1 },
            { part: 'Open Source explanation + features', marks: 2.5 },
            { part: 'Proprietary explanation + features', marks: 2.5 },
            { part: 'Comparison table (6 points)', marks: 2 },
            { part: 'Diagram & examples', marks: 1 },
            { part: 'Conclusion', marks: 1 },
          ],
        },
      ],
      mcqs: [
        {
          id: 'm11-1',
          difficulty: 'Easy',
          question: { en: 'Which of the following is an open source software?', ur: 'درج ذیل میں سے کون سا اوپن سورس سافٹ ویئر ہے؟' },
          options: ['Microsoft Word', 'Adobe Photoshop', 'LibreOffice', 'Microsoft Windows'],
          correctIndex: 2,
          explanation: { en: 'LibreOffice is open source; Word, Photoshop, and Windows are proprietary.', ur: 'LibreOffice اوپن سورس ہے جبکہ باقی تینوں پروپرائٹری ہیں۔' },
        },
        {
          id: 'm11-2',
          difficulty: 'Easy',
          question: { en: 'The source code of proprietary software is normally:', ur: 'پروپرائٹری سافٹ ویئر کا سورس کوڈ عموماً کیا ہوتا ہے؟' },
          options: ['Printed inside the manual', 'Kept secret by the owner', 'Editable by any user', 'Uploaded on every website'],
          correctIndex: 1,
          explanation: { en: 'Companies keep proprietary source code closed/secret to protect intellectual property.', ur: 'کمپنی اپنی ملکیت محفوظ رکھنے کے لیے سورس کوڈ خفیہ رکھتی ہے۔' },
        },
        {
          id: 'm11-3',
          difficulty: 'Medium',
          question: { en: 'Open source software primarily guarantees:', ur: 'اوپن سورس سافٹ ویئر بنیادی طور پر کس چیز کی ضمانت دیتا ہے؟' },
          options: ['Freedom to use, study, modify, and share', 'Zero internet usage forever', 'Software with no licence agreement', 'Automatic hardware upgrades'],
          correctIndex: 0,
          explanation: { en: 'Open source still uses a licence—its core meaning is freedom, not just zero price.', ur: 'اوپن سورس کا بھی لائسنس ہوتا ہے؛ اصل مطلب استعمال، مطالعہ اور ترمیم کی آزادی ہے۔' },
        },
        {
          id: 'm11-4',
          difficulty: 'Easy',
          question: { en: 'The main objective of office automation is to:', ur: 'آفس آٹومیشن کا بنیادی مقصد کیا ہے؟' },
          options: ['Increase paper filing cabinets', 'Stop digital sharing', 'Save time and reduce manual errors', 'Replace electricity with typing'],
          correctIndex: 2,
          explanation: { en: 'Automation makes office work faster, cleaner, more accurate, and easier to share.', ur: 'آفس آٹومیشن کام کو تیز، درست اور شیئر کرنے میں آسان بناتی ہے۔' },
        },
      ],
    },
    {
      id: 't1-2',
      chapterId: 'ch1',
      number: '1.2',
      title: {
        en: 'Introduction to Microsoft Office Suite 2016',
        ur: 'مائیکروسافٹ آفس سویٹ 2016 کا تعارف',
      },
      summary: {
        en: 'Overview of the Microsoft Office 2016 productivity suite and its four syllabus applications: Word, Excel, PowerPoint, and Access.',
        ur: 'مائیکروسافٹ آفس 2016 سویٹ اور سلیبس میں شامل چاروں ایپلیکیشنز (Word، Excel، PowerPoint، Access) کا تعارف۔',
      },
      officialPoints: [
        '1.2 Meaning of software suite',
        'MS Word 2016 (.docx)',
        'MS Excel 2016 (.xlsx)',
        'MS PowerPoint 2016 (.pptx)',
        'MS Access 2016 (.accdb)',
      ],
      diagramIds: ['office-suite'],
      sections: [
        {
          outlineCode: '1.2',
          title: { en: 'What is a Software Suite?', ur: 'سافٹ ویئر سویٹ کیا ہوتا ہے؟' },
          intro: {
            en: 'A software suite is a collection of related application programs packaged together by one vendor with a consistent user interface and smooth data sharing.',
            ur: 'سافٹ ویئر سویٹ آپس میں جڑے ہوئے پروگرامز کا مجموعہ ہوتا ہے جو ایک ہی کمپنی بناتی ہے، جن کا انٹرفیس یکساں ہوتا ہے اور آپس میں ڈیٹا آسانی سے منتقل ہوتا ہے۔',
          },
          points: [
            {
              heading: { en: 'Microsoft Word 2016 (Word Processor)', ur: 'مائیکروسافٹ ورڈ 2016' },
              body: {
                en: 'Creates formatted text documents such as letters, applications, notices, CVs, and reports. A Word file is called a Document.',
                ur: 'خط، درخواستیں، نوٹس، سی وی اور رپورٹس لکھنے اور فارمیٹ کرنے کے لیے استعمال ہوتا ہے۔ اس کی فائل Document کہلاتی ہے۔',
              },
              code: '.docx',
            },
            {
              heading: { en: 'Microsoft Excel 2016 (Spreadsheet)', ur: 'مائیکروسافٹ ایکسل 2016' },
              body: {
                en: 'Performs mathematical, statistical, and logical calculations on rows and columns, builds charts, and automates tasks with macros. File is called a Workbook.',
                ur: 'قطاروں اور کالموں میں حساب کتاب، فارمولے، چارٹس اور میکروز کے لیے استعمال ہوتا ہے۔ اس کی فائل Workbook کہلاتی ہے۔',
              },
              code: '.xlsx / .xlsm',
            },
            {
              heading: { en: 'Microsoft PowerPoint 2016 (Presentation)', ur: 'مائیکروسافٹ پاورپوائنٹ 2016' },
              body: {
                en: 'Designs slide shows with text boxes, tables, charts, transitions, and animations for lectures and meetings. File is called a Presentation.',
                ur: 'لیکچرز اور میٹنگز کے لیے ٹیکسٹ، ٹیبل، چارٹ اور اینیمیشن والی سلائیڈز بناتا ہے۔ اس کی فائل Presentation کہلاتی ہے۔',
              },
              code: '.pptx',
            },
            {
              heading: { en: 'Microsoft Access 2016 (Database)', ur: 'مائیکروسافٹ ایکسیس 2016' },
              body: {
                en: 'Relational Database Management System (RDBMS) that stores connected tables, forms, queries, and printable reports inside one database file.',
                ur: 'ریلیشنل ڈیٹابیس پروگرام (RDBMS) جو ٹیبلز، فارمز، کیوریز اور رپورٹس کو ایک ہی فائل میں محفوظ کرتا ہے۔',
              },
              code: '.accdb',
            },
          ],
          example: {
            title: { en: 'Integration Between Apps', ur: 'ایپس کا باہمی ربط' },
            body: {
              en: 'A college calculates student marks in Excel, pastes the Excel chart into a PowerPoint annual presentation, writes the principal’s circular in Word, and stores permanent student records in Access.',
              ur: 'ایک کالج طلبہ کے نمبر Excel میں جمع کرتا ہے، اس کا چارٹ PowerPoint سلائیڈ میں لگاتا ہے، پرنسپل کا نوٹس Word میں لکھتا ہے اور مستقل ریکارڈ Access میں رکھتا ہے۔',
            },
          },
        },
      ],
      tables: [
        {
          title: { en: 'MS Office 2016 Core Programs Summary', ur: 'آفس 2016 کے بنیادی پروگرامز کا خلاصہ' },
          headers: ['Program', 'Type', 'File Name Term', 'Extension'],
          rows: [
            ['Word 2016', 'Word Processor', 'Document', '.docx'],
            ['Excel 2016', 'Spreadsheet', 'Workbook', '.xlsx (.xlsm w/ macros)'],
            ['PowerPoint 2016', 'Presentation', 'Presentation', '.pptx'],
            ['Access 2016', 'Database (RDBMS)', 'Database', '.accdb'],
          ],
        },
      ],
      keyPoints: [
        { en: 'Released for Windows in 2015, Office 2016 shares one uniform Ribbon interface.', ur: 'ونڈوز کے لیے 2015 میں ریلیز ہونے والا آفس 2016 ایک جیسا ربن انٹرفیس رکھتا ہے۔' },
        { en: 'Memorize all four default file extensions: .docx, .xlsx, .pptx, .accdb.', ur: 'چاروں فائل ایکسٹینشنز لازمی یاد رکھیں: .docx، .xlsx، .pptx اور .accdb۔' },
      ],
      shortQAs: [
        {
          id: 'sq12-1',
          outlineRef: '1.2',
          marks: 3,
          question: { en: 'What is a software suite? Give an example.', ur: 'سافٹ ویئر سویٹ کیا ہے؟ مثال دیں۔' },
          answer: {
            en: 'A software suite is a package of related application programs developed by one company that share a common look, shortcuts, and seamless data exchange.',
            ur: 'سافٹ ویئر سویٹ ایک ہی کمپنی کے بنائے گئے متعلقہ پروگرامز کا مجموعہ ہے جن کی بناوٹ، شارٹ کٹس اور ڈیٹا شیئرنگ ایک جیسی ہوتی ہے۔',
          },
          example: 'Microsoft Office 2016 (Word, Excel, PowerPoint, Access).',
        },
        {
          id: 'sq12-2',
          outlineRef: '1.2',
          marks: 3,
          question: { en: 'Write the default file extensions of Word, Excel, PowerPoint, and Access 2016.', ur: 'ورڈ، ایکسل، پاورپوائنٹ اور ایکسیس 2016 کی ڈیفالٹ فائل ایکسٹینشنز لکھیں۔' },
          answer: {
            en: 'Word: .docx | Excel: .xlsx (.xlsm if macro-enabled) | PowerPoint: .pptx | Access: .accdb.',
            ur: 'Word: .docx | Excel: .xlsx (میکرو کے ساتھ .xlsm) | PowerPoint: .pptx | Access: .accdb۔',
          },
        },
      ],
      longQAs: [
        {
          id: 'lq12-1',
          marks: 10,
          question: {
            en: 'Explain Microsoft Office Suite 2016 and describe the role of its four major applications.',
            ur: 'مائیکروسافٹ آفس سویٹ 2016 کی وضاحت کریں اور اس کی چار بڑی ایپلیکیشنز کا کردار بیان کریں۔',
          },
          intro: {
            en: 'Microsoft Office 2016 is the world’s most widely used proprietary office automation suite. It bundles dedicated tools for document writing, calculations, presentations, and relational databases under one consistent Ribbon interface.',
            ur: 'مائیکروسافٹ آفس 2016 دنیا کا سب سے زیادہ استعمال ہونے والا آفس آٹومیشن سویٹ ہے جو تحریر، حساب کتاب، پریزنٹیشن اور ڈیٹابیس کے ٹولز کو ایک ہی معیاری انٹرفیس میں پیش کرتا ہے۔',
          },
          diagramId: 'office-suite',
          sections: [
            {
              heading: { en: '1. Core Applications', ur: '1. چار بنیادی ایپلیکیشنز' },
              points: [
                { en: 'Microsoft Word (.docx): Creates letters, memos, reports, resumes, and bilingual Urdu/English documents.', ur: 'ورڈ (.docx): خطوط، رپورٹس، سی وی اور اردو/انگریزی ڈاکومنٹس بنانے کے لیے۔' },
                { en: 'Microsoft Excel (.xlsx): Manages spreadsheets with formulas, functions, charts, and macros.', ur: 'ایکسل (.xlsx): فارمولوں، فنکشنز، چارٹس اور میکروز کے ساتھ حساب کتاب کے لیے۔' },
                { en: 'Microsoft PowerPoint (.pptx): Builds multimedia slide shows with transitions and animations.', ur: 'پاورپوائنٹ (.pptx): ٹرانزیشن اور اینیمیشن کے ساتھ دلکش سلائیڈز بنانے کے لیے۔' },
                { en: 'Microsoft Access (.accdb): Organizes large structured records using tables, relationships, queries, forms, and reports.', ur: 'ایکسیس (.accdb): ٹیبلز، تعلقات، کیوریز، فارمز اور رپورٹس کے ذریعے ریکارڈ منظم کرنے کے لیے۔' },
              ],
            },
            {
              heading: { en: '2. Benefits of Using a Suite', ur: '2. سویٹ استعمال کرنے کے فوائد' },
              points: [
                { en: 'Common Interface: Learning the Ribbon, QAT, and Save/Print commands in Word helps immediately in Excel and PowerPoint.', ur: 'یکساں انٹرفیس: ایک پروگرام سیکھنے سے باقی پروگرامز چلانا آسان ہو جاتا ہے۔' },
                { en: 'Cross-App Integration: Excel tables and charts can be pasted or embedded directly inside Word documents and PowerPoint slides.', ur: 'باہمی ربط: ایکسل کے چارٹس اور ٹیبلز براہِ راست ورڈ اور پاورپوائنٹ میں شامل کیے جا سکتے ہیں۔' },
              ],
            },
          ],
          conclusion: {
            en: 'Together, Word, Excel, PowerPoint, and Access cover every core administrative need of modern educational institutes, businesses, and government offices.',
            ur: 'مجموعی طور پر یہ چاروں پروگرام تعلیمی اداروں، کاروبار اور سرکاری دفاتر کی تقریباً تمام بنیادی کمپیوٹر ضروریات پوری کرتے ہیں۔',
          },
          markingGuide: [
            { part: 'Introduction & suite definition', marks: 1.5 },
            { part: 'Four apps explained with extensions', marks: 6 },
            { part: 'Diagram', marks: 1.5 },
            { part: 'Conclusion / integration benefits', marks: 1 },
          ],
        },
      ],
      mcqs: [
        {
          id: 'm12-1',
          difficulty: 'Easy',
          question: { en: 'The default file extension of an Access 2016 database is:', ur: 'ایکسیس 2016 ڈیٹابیس کی ڈیفالٹ فائل ایکسٹینشن کیا ہے؟' },
          options: ['.accdb', '.docx', '.xlsx', '.pptx'],
          correctIndex: 0,
          explanation: { en: '.accdb stands for Access Database.', ur: '.accdb ایکسیس ڈیٹابیس کی معیاری ایکسٹینشن ہے۔' },
        },
        {
          id: 'm12-2',
          difficulty: 'Easy',
          question: { en: 'Which application is best suited for preparing a salary marksheet with formulas?', ur: 'فارمولوں کے ساتھ تنخواہ یا مارک شیٹ بنانے کے لیے کون سا پروگرام بہترین ہے؟' },
          options: ['PowerPoint', 'Word', 'Access', 'Excel'],
          correctIndex: 3,
          explanation: { en: 'Excel is built specifically for calculations, formulas, and numeric analysis.', ur: 'ایکسل خاص طور پر حساب کتاب اور فارمولوں کے لیے بنایا گیا ہے۔' },
        },
        {
          id: 'm12-3',
          difficulty: 'Medium',
          question: { en: 'A saved Microsoft Word 2016 file is called a:', ur: 'محفوظ شدہ مائیکروسافٹ ورڈ 2016 فائل کیا کہلاتی ہے؟' },
          options: ['Workbook', 'Document', 'Presentation', 'Database'],
          correctIndex: 1,
          explanation: { en: 'Word = Document, Excel = Workbook, PowerPoint = Presentation, Access = Database.', ur: 'Word کی فائل Document کہلاتی ہے۔' },
        },
        {
          id: 'm12-4',
          difficulty: 'Easy',
          question: { en: 'To deliver a visual lecture using slides, a teacher should use:', ur: 'سلائیڈز کے ذریعے لیکچر دینے کے لیے استاد کو کون سا پروگرام استعمال کرنا چاہیے؟' },
          options: ['Excel', 'Word', 'PowerPoint', 'Notepad'],
          correctIndex: 2,
          explanation: { en: 'PowerPoint creates slides with layouts, transitions, and animations.', ur: 'سلائیڈز بنانے اور دکھانے کے لیے PowerPoint استعمال ہوتا ہے۔' },
        },
      ],
    },
    {
      id: 't1-3',
      chapterId: 'ch1',
      number: '1.3',
      title: {
        en: "MS Office Applications' Primary User Interface",
        ur: 'ایم ایس آفس ایپلیکیشنز کا بنیادی یوزر انٹرفیس',
      },
      summary: {
        en: 'Exact official PBTE parts 1.3.1 through 1.3.7: Title Bar, Quick Access Toolbar, Ribbon, Ribbon Tabs/Commands, Document Page, and Status Bar.',
        ur: 'آفیشل PBTE آؤٹ لائن کے تمام حصے (1.3.1 تا 1.3.7): ٹائٹل بار، کوئیک ایکسس ٹول بار، ربن، ٹیبز اور کمانڈز، ورک ایریا اور اسٹیٹس بار۔',
      },
      officialPoints: [
        '1.3.1 Title Bar',
        '1.3.2 Quick Access Toolbar',
        '1.3.3 Quick Access Toolbar (printed twice in official outline)',
        '1.3.4 Ribbon',
        '1.3.5 Ribbon Tabs and Commands',
        '1.3.6 Document Page / Work Area',
        '1.3.7 Status Bar',
      ],
      diagramIds: ['word-window', 'ribbon-hierarchy'],
      sections: [
        {
          outlineCode: '1.3.1',
          title: { en: 'Title Bar', ur: 'ٹائٹل بار' },
          points: [
            {
              heading: { en: 'Location & Info', ur: 'مقام اور معلومات' },
              body: {
                en: 'Horizontal bar at the very top of the window showing the active file name (e.g., Notice.docx) and program name (Word).',
                ur: 'ونڈو کے بالکل اوپر والی افقی پٹی جس پر فائل کا نام اور پروگرام کا نام لکھا ہوتا ہے۔',
              },
            },
            {
              heading: { en: 'Window Control Buttons', ur: 'ونڈو کنٹرول بٹنز' },
              body: {
                en: 'Top-right corner contains Minimize (–), Maximize / Restore Down (□), and Close (×) buttons. Dragging the Title Bar moves an unmaximized window.',
                ur: 'اوپر دائیں کونے میں Minimize (چھپانا)، Maximize/Restore (بڑا/چھوٹا کرنا) اور Close (بند کرنا) بٹن ہوتے ہیں۔',
              },
            },
          ],
        },
        {
          outlineCode: '1.3.2 / 1.3.3',
          title: { en: 'Quick Access Toolbar (QAT)', ur: 'کوئیک ایکسس ٹول بار (QAT)' },
          points: [
            {
              heading: { en: 'Purpose & Defaults', ur: 'مقصد اور ڈیفالٹ بٹنز' },
              body: {
                en: 'A small customizable toolbar keeping frequently used commands one click away regardless of the selected Ribbon tab. Defaults: Save (Ctrl+S), Undo (Ctrl+Z), Redo (Ctrl+Y).',
                ur: 'ایک چھوٹا ٹول بار جو بار بار استعمال ہونے والی کمانڈز ایک کلک پر رکھتا ہے۔ ڈیفالٹ بٹنز: Save، Undo اور Redo۔',
              },
            },
            {
              heading: { en: 'Customization & Position', ur: 'کسٹمائزیشن اور مقام' },
              body: {
                en: 'Click its drop-down arrow or right-click any Ribbon command → Add to Quick Access Toolbar. It can sit above or below the Ribbon.',
                ur: 'ڈراپ ڈاؤن تیر یا کسی بھی ربن کمانڈ پر رائیٹ کلک کر کے بٹن شامل/ختم کیے جا سکتے ہیں۔ اسے ربن کے اوپر یا نیچے رکھ سکتے ہیں۔',
              },
            },
          ],
          note: {
            en: 'Official PBTE Syllabus Note: The printed outline accidentally lists Quick Access Toolbar twice under 1.3.2 and 1.3.3—both numbers refer to this same toolbar.',
            ur: 'آفیشل PBTE سلیبس نوٹ: پرنٹ شدہ آؤٹ لائن میں Quick Access Toolbar دو بار (1.3.2 اور 1.3.3) درج ہے، دونوں کا مطلب یہی ٹول بار ہے۔',
          },
        },
        {
          outlineCode: '1.3.4 / 1.3.5',
          title: { en: 'Ribbon, Ribbon Tabs & Commands', ur: 'ربن، ربن ٹیبز اور کمانڈز' },
          points: [
            {
              heading: { en: 'Ribbon Structure', ur: 'ربن کی ساخت' },
              body: {
                en: 'The wide command strip below the Title Bar arranged logically as Tabs → Groups → Commands. Press Ctrl+F1 to collapse or expand the Ribbon.',
                ur: 'ٹائٹل بار کے نیچے چوڑی پٹی جو Tabs ← Groups ← Commands کی ترتیب میں ہوتی ہے۔ Ctrl+F1 سے ربن چھپ یا کھل سکتا ہے۔',
              },
            },
            {
              heading: { en: 'Dialog Box Launcher & KeyTips', ur: 'ڈائیلاگ باکس لانچر اور کی ٹپس' },
              body: {
                en: 'The small diagonal arrow (↘) in group corners opens detailed dialog boxes (e.g. Font). Pressing Alt displays keyboard KeyTips over every tab.',
                ur: 'بعض گروپس کے کونے میں چھوٹا تیر تفصیلی سیٹنگ ونڈو کھولتا ہے۔ Alt دبانے سے کی بورڈ شارٹ کٹ حروف (KeyTips) ظاہر ہوتے ہیں۔',
              },
            },
            {
              heading: { en: 'File Tab (Backstage View)', ur: 'فائل ٹیب (بیک اسٹیج ویو)' },
              body: {
                en: 'Clicking File opens Backstage View containing New, Open, Save, Save As, Print, Export (PDF), Close, and Options.',
                ur: 'File ٹیب پر کلک کرنے سے Backstage View کھلتا ہے جہاں New، Open، Save، Print، Export اور Options ہوتے ہیں۔',
              },
            },
          ],
        },
        {
          outlineCode: '1.3.6 / 1.3.7',
          title: { en: 'Document Page (Work Area) & Status Bar', ur: 'ڈاکومنٹ پیج (ورک ایریا) اور اسٹیٹس بار' },
          points: [
            {
              heading: { en: 'Document Page / Work Area (1.3.6)', ur: 'ڈاکومنٹ پیج / ورک ایریا (1.3.6)' },
              body: {
                en: 'The main workspace where actual content appears: white page in Word, cell grid in Excel, slide canvas in PowerPoint, or table/form workspace in Access.',
                ur: 'مرکزی جگہ جہاں اصل کام ہوتا ہے: Word میں سفید صفحہ، Excel میں سیل گرڈ، PowerPoint میں سلائیڈ اور Access میں ٹیبل یا فارم۔',
              },
            },
            {
              heading: { en: 'Status Bar (1.3.7)', ur: 'اسٹیٹس بار (1.3.7)' },
              body: {
                en: 'Bottom bar displaying live info: page/word count and proofing language (Word), Sum/Average/Count (Excel), view buttons, and Zoom slider.',
                ur: 'سب سے نیچے والی پٹی جو پیج/الفاظ کی تعداد، زبان، ویو بٹنز اور زوم سلائیڈر دکھاتی ہے (Excel میں Sum اور Average بھی)۔',
              },
            },
          ],
        },
      ],
      keyPoints: [
        { en: 'Ribbon hierarchy is strictly: Tab → Group → Command (+ optional Dialog Box Launcher).', ur: 'ربن کی ترتیب ہمیشہ: Tab ← Group ← Command ہوتی ہے۔' },
        { en: 'Ctrl+F1 hides/shows the Ribbon; Alt displays KeyTips.', ur: 'Ctrl+F1 ربن چھپاتا/دکھاتا ہے اور Alt سے KeyTips آتے ہیں۔' },
        { en: 'QAT holds Save, Undo, Redo by default and is customizable.', ur: 'QAT میں ڈیفالٹ Save، Undo، Redo ہوتے ہیں اور مزید بٹن شامل ہو سکتے ہیں۔' },
      ],
      shortQAs: [
        {
          id: 'sq13-1',
          outlineRef: '1.3.1',
          marks: 2,
          question: { en: 'What information is shown on the Title Bar?', ur: 'ٹائٹل بار پر کیا معلومات دکھائی دیتی ہیں؟' },
          answer: {
            en: 'The Title Bar shows the active file name, the program name (e.g., Word, Excel), and the window control buttons: Minimize, Maximize/Restore Down, and Close.',
            ur: 'ٹائٹل بار پر فائل کا نام، پروگرام کا نام اور ونڈو کنٹرول بٹن (Minimize، Maximize/Restore، Close) دکھائی دیتے ہیں۔',
          },
        },
        {
          id: 'sq13-2',
          outlineRef: '1.3.2',
          marks: 3,
          question: { en: 'What is the Quick Access Toolbar? Name its three default buttons.', ur: 'کوئیک ایکسس ٹول بار کیا ہے؟ اس کے تین ڈیفالٹ بٹنز کے نام لکھیں۔' },
          answer: {
            en: 'The Quick Access Toolbar (QAT) is a small, customizable toolbar that keeps frequently used commands always accessible with one click. Its three default buttons are Save, Undo, and Redo/Repeat.',
            ur: 'کوئیک ایکسس ٹول بار ایک چھوٹا قابلِ ترمیم ٹول بار ہے جو اہم کمانڈز ہر وقت ایک کلک پر رکھتا ہے۔ ڈیفالٹ بٹن: Save، Undo اور Redo۔',
          },
          shortcut: 'Ctrl+S, Ctrl+Z, Ctrl+Y',
        },
        {
          id: 'sq13-3',
          outlineRef: '1.3.4',
          marks: 3,
          question: { en: 'Explain the Dialog Box Launcher and how to collapse the Ribbon.', ur: 'ڈائیلاگ باکس لانچر کی وضاحت کریں اور ربن چھپانے کی شارٹ کٹ کی لکھیں۔' },
          answer: {
            en: 'The Dialog Box Launcher is the small diagonal arrow (↘) at the bottom-right corner of certain Ribbon groups (like Font or Paragraph) that opens advanced formatting options. Press Ctrl+F1 to collapse or expand the Ribbon.',
            ur: 'ڈائیلاگ باکس لانچر ربن کے بعض گروپس کے نیچے دائیں کونے میں موجود چھوٹا تیر ہے جو مزید سیٹنگز کی ونڈو کھولتا ہے۔ ربن چھپانے/دکھانے کے لیے Ctrl+F1 دبائیں۔',
          },
          shortcut: 'Ctrl + F1',
        },
        {
          id: 'sq13-4',
          outlineRef: '1.3.7',
          marks: 2,
          question: { en: 'What does the Status Bar display in MS Word?', ur: 'ایم ایس ورڈ میں اسٹیٹس بار کیا دکھاتا ہے؟' },
          answer: {
            en: 'It shows current page number out of total pages, total word count, active proofing language, document view buttons (Read Mode, Print Layout, Web Layout), and the Zoom slider.',
            ur: 'موجودہ اور کل صفحات، الفاظ کی تعداد، زبان، ویو بٹنز (Read/Print/Web) اور زوم سلائیڈر دکھاتا ہے۔',
          },
        },
      ],
      longQAs: [
        {
          id: 'lq13-1',
          marks: 10,
          question: {
            en: 'Draw a neat labelled diagram of the MS Word / Office 2016 Primary User Interface and explain each component.',
            ur: 'ایم ایس آفس / ورڈ 2016 کے بنیادی یوزر انٹرفیس کا صاف لیبل شدہ ڈایاگرام بنائیں اور ہر حصے کی وضاحت کریں۔',
          },
          intro: {
            en: 'Microsoft Office 2016 uses a standardized Ribbon-based User Interface (UI) across Word, Excel, PowerPoint, and Access so users can issue commands and view results comfortably.',
            ur: 'مائیکروسافٹ آفس 2016 میں تمام ایپس ایک جیسا ربن پر مبنی یوزر انٹرفیس استعمال کرتی ہیں تاکہ صارف آسانی سے کمانڈز دے سکے اور نتیجہ دیکھ سکے۔',
          },
          diagramId: 'word-window',
          sections: [
            {
              heading: { en: 'Components of the Primary User Interface', ur: 'بنیادی یوزر انٹرفیس کے حصے' },
              points: [
                { en: '1. Title Bar (1.3.1): Displays file name, program name, and Minimize/Maximize/Close buttons.', ur: '1. ٹائٹل بار: فائل اور ایپ کا نام نیز ونڈو بٹنز دکھاتا ہے۔' },
                { en: '2. Quick Access Toolbar (1.3.2/1.3.3): One-click access to Save, Undo, Redo, plus customizable tools.', ur: '2. کوئیک ایکسس ٹول بار: Save، Undo، Redo اور دیگر منتخب بٹنز ایک کلک پر رکھتا ہے۔' },
                { en: '3. Ribbon (1.3.4): Wide band containing grouped commands; toggle visibility using Ctrl+F1.', ur: '3. ربن: گروپ شدہ کمانڈز کی چوڑی پٹی؛ Ctrl+F1 سے چھپ یا کھل سکتی ہے۔' },
                { en: '4. Ribbon Tabs & Commands (1.3.5): File opens Backstage View; Home/Insert/Layout group related commands. Corner arrow opens Dialog Boxes.', ur: '4. ربن ٹیبز اور کمانڈز: File سے بیک اسٹیج ویو کھلتا ہے اور باقی ٹیبز متعلقہ ٹولز ترتیب دیتے ہیں۔' },
                { en: '5. Document Page / Work Area (1.3.6): Main editable canvas where typing and objects appear.', ur: '5. ڈاکومنٹ پیج / ورک ایریا: مرکزی حصہ جہاں اصل ڈیٹا ٹائپ اور ایڈٹ ہوتا ہے۔' },
                { en: '6. Status Bar (1.3.7): Bottom strip showing page/word count, language, view shortcuts, and Zoom slider.', ur: '6. اسٹیٹس بار: سب سے نیچے پیج نمبر، الفاظ، ویو بٹنز اور زوم دکھاتا ہے۔' },
              ],
            },
          ],
          conclusion: {
            en: 'A clear understanding of these primary interface parts saves time and makes switching between Word, Excel, PowerPoint, and Access effortless.',
            ur: 'ان بنیادی حصوں کی سمجھ وقت بچاتی ہے اور ورڈ، ایکسل، پاورپوائنٹ اور ایکسیس پر کام نہایت آسان بنا دیتی ہے۔',
          },
          markingGuide: [
            { part: 'Introduction', marks: 1 },
            { part: 'Labelled window diagram', marks: 3 },
            { part: 'Explanation of 6 components', marks: 5 },
            { part: 'Conclusion', marks: 1 },
          ],
        },
      ],
      mcqs: [
        {
          id: 'm13-1',
          difficulty: 'Easy',
          question: { en: 'Which shortcut collapses or expands the Ribbon in MS Office 2016?', ur: 'MS Office 2016 میں ربن چھپانے یا دکھانے کی شارٹ کٹ کی کون سی ہے؟' },
          options: ['Ctrl + R', 'Alt + F4', 'Ctrl + F1', 'Shift + F1'],
          correctIndex: 2,
          explanation: { en: 'Ctrl+F1 toggles the Ribbon between expanded and collapsed states.', ur: 'Ctrl+F1 سے ربن کھلتا اور بند ہوتا ہے۔' },
        },
        {
          id: 'm13-2',
          difficulty: 'Medium',
          question: { en: 'Clicking the File tab opens:', ur: 'File ٹیب پر کلک کرنے سے کیا کھلتا ہے؟' },
          options: ['Status Bar', 'Backstage View', 'Dialog Box Launcher', 'Print Layout View'],
          correctIndex: 1,
          explanation: { en: 'Backstage View holds New, Open, Save, Save As, Print, Export, and Options.', ur: 'File ٹیب بیک اسٹیج ویو کھولتا ہے۔' },
        },
        {
          id: 'm13-3',
          difficulty: 'Easy',
          question: { en: 'Which buttons appear by default on the Quick Access Toolbar?', ur: 'کوئیک ایکسس ٹول بار پر ڈیفالٹ طور پر کون سے بٹن ہوتے ہیں؟' },
          options: ['Bold, Italic, Underline', 'Cut, Copy, Paste', 'Find, Replace, Select', 'Save, Undo, Redo'],
          correctIndex: 3,
          explanation: { en: 'Save, Undo, and Redo/Repeat are the standard defaults on QAT.', ur: 'QAT کے ڈیفالٹ بٹنز Save، Undo اور Redo ہیں۔' },
        },
        {
          id: 'm13-4',
          difficulty: 'Medium',
          question: { en: 'Pressing the Alt key once in MS Office 2016 displays:', ur: 'MS Office 2016 میں ایک بار Alt دبانے سے کیا ظاہر ہوتا ہے؟' },
          options: ['KeyTips on tabs', 'Font dialog box', 'Zoom slider', 'Task Manager'],
          correctIndex: 0,
          explanation: { en: 'KeyTips let users operate the Ribbon entirely from the keyboard.', ur: 'Alt دبانے سے ٹیبز پر KeyTips حروف نظر آتے ہیں۔' },
        },
      ],
    },
  ],
};
