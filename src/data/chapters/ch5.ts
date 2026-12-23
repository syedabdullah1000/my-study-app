import type { Chapter } from '../../types/syllabus';

export const CHAPTER_5: Chapter = {
  id: 'ch5',
  number: 5,
  theme: 'access',
  title: {
    en: 'Microsoft Access 2016',
    ur: 'مائیکروسافٹ ایکسیس 2016',
  },
  subtitle: {
    en: 'Database Basics, Tables/Keys/Relationships, Forms, Reports (5 Sections) & Queries (AND/OR)',
    ur: 'ڈیٹابیس کے اصول، ٹیبلز/کیز/تعلقات، فارمز، رپورٹس (5 حصے) اور کیوریز (AND/OR)',
  },
  practicalRange: 'Practicals 51–60',
  examFocus: {
    en: 'Primary vs Foreign Key, Referential Integrity, 1:1 / 1:∞ / ∞:∞, 5 Report Sections, and Query AND (same row) vs OR (different rows) are guaranteed exam hits.',
    ur: 'پرائمری اور فارن کی، ریفرینشل انٹیگریٹی، رپورٹ کے 5 حصے اور کیوری AND/OR کے اصول امتحان میں یقینی آتے ہیں۔',
  },
  topics: [
    {
      id: 't5-1',
      chapterId: 'ch5',
      number: '5.1',
      title: { en: 'Introduction to Microsoft Access 2016', ur: 'مائیکروسافٹ ایکسیس 2016 کا تعارف' },
      summary: {
        en: 'Data vs Database, RDBMS concept, the 4 core Access objects (Tables, Queries, Forms, Reports), and creating/saving/opening .accdb databases.',
        ur: 'ڈیٹا بمقابلہ ڈیٹابیس، RDBMS، ایکسیس کے 4 بنیادی آبجیکٹس (ٹیبلز، کیوریز، فارمز، رپورٹس) اور .accdb ڈیٹابیس بنانا/محفوظ کرنا۔',
      },
      officialPoints: [
        'Data, Information & Database',
        'MS Access 2016 (RDBMS)',
        '4 Core Objects: Tables, Queries, Forms, Reports',
        'Creating, Saving & Opening a Database (.accdb)',
      ],
      diagramIds: ['access-window'],
      sections: [
        {
          outlineCode: '5.1',
          title: { en: 'Database Basics & Access 2016 Objects', ur: 'ڈیٹابیس کی بنیادیں اور ایکسیس آبجیکٹس' },
          points: [
            { heading: { en: 'Data vs Database', ur: 'ڈیٹا بمقابلہ ڈیٹابیس' }, body: { en: 'Data is raw unorganized facts (e.g., "Ali", 64). A Database is an organized collection of related data stored so it can be retrieved, updated, and reported accurately.', ur: 'خام حقائق کو ڈیٹا کہتے ہیں (مثلاً Ali، 64) اور متعلقہ ڈیٹا کے منظم مجموعے کو ڈیٹابیس کہتے ہیں۔' } },
            { heading: { en: '4 Core Objects in Access', ur: 'ایکسیس کے 4 بنیادی آبجیکٹس' }, body: { en: 'Tables (store data in rows/columns), Queries (search/filter/calculate), Forms (friendly data-entry screens), and Reports (formatted printable summaries).', ur: 'ٹیبلز (ڈیٹا محفوظ کرنا)، کیوریز (تلاش/فلٹر)، فارمز (ڈیٹا انٹری اسکرین) اور رپورٹس (پرنٹ شدہ خلاصہ)۔' } },
            { heading: { en: 'Creating & Saving (.accdb)', ur: 'بنانا اور محفوظ کرنا (.accdb)' }, body: { en: 'Unlike Word/Excel, Access asks you to NAME AND SAVE the blank database file FIRST before clicking Create! Extension: .accdb.', ur: 'ورڈ اور ایکسل کے برعکس ایکسیس میں کام شروع کرنے سے پہلے ہی فائل کا نام اور جگہ دے کر Create کرنا ہوتا ہے (.accdb)۔' }, code: '.accdb' },
          ],
        },
      ],
      keyPoints: [
        { en: 'Access saves changes to entered RECORDS automatically when you move to the next row.', ur: 'ایکسیس میں اگلی قطار پر جاتے ہی نیا ریکارڈ خودکار محفوظ ہو جاتا ہے۔' },
        { en: 'Tables are mandatory—Queries, Forms, and Reports pull their data from Tables.', ur: 'ٹیبلز لازمی ہیں؛ کیوریز، فارمز اور رپورٹس ان سے ڈیٹا حاصل کرتے ہیں۔' },
      ],
      shortQAs: [
        { id: 'sq51-1', outlineRef: '5.1', marks: 2, question: { en: 'Name the four core objects of Microsoft Access 2016.', ur: 'مائیکروسافٹ ایکسیس 2016 کے چار بنیادی آبجیکٹس کے نام لکھیں۔' }, answer: { en: '(1) Tables (store data), (2) Queries (filter/search data), (3) Forms (data-entry UI), and (4) Reports (printable summaries).', ur: '(1) Tables، (2) Queries، (3) Forms اور (4) Reports۔' } },
        { id: 'sq51-2', outlineRef: '5.1', marks: 2, question: { en: 'How is saving a new Access database different from saving a Word file?', ur: 'نئی ایکسیس ڈیٹابیس محفوظ کرنا ورڈ فائل سے کس طرح مختلف ہے؟' }, answer: { en: 'Access prompts you to choose the file name and folder location FIRST when clicking Blank Database → Create. Word/Excel let you work first and save later.', ur: 'ایکسیس میں شروع میں ہی نام اور جگہ چن کر Create دبانا پڑتا ہے، جبکہ ورڈ/ایکسل میں پہلے کام کر کے بعد میں محفوظ کیا جاتا ہے۔' } },
      ],
      longQAs: [
        {
          id: 'lq51-1',
          marks: 10,
          question: { en: 'Explain Microsoft Access 2016 and describe its four core database objects with a labelled interface diagram.', ur: 'لیبل شدہ انٹرفیس ڈایاگرام کے ساتھ مائیکروسافٹ ایکسیس 2016 اور اس کے چار بنیادی آبجیکٹس کی وضاحت کریں۔' },
          intro: { en: 'Microsoft Access 2016 is a desktop Relational Database Management System (RDBMS) that lets offices store structured records accurately in one .accdb file.', ur: 'مائیکروسافٹ ایکسیس 2016 ایک RDBMS ہے جو اداروں کے بڑے ریکارڈز کو ایک ہی .accdb فائل میں منظم رکھتا ہے۔' },
          diagramId: 'access-window',
          sections: [
            {
              heading: { en: 'Four Core Database Objects', ur: 'چار بنیادی آبجیکٹس' },
              points: [
                { en: 'Tables: Store actual records (rows) and fields (columns).', ur: 'ٹیبلز: تمام اصل ڈیٹا قطاروں اور کالموں میں محفوظ ہوتا ہے۔' },
                { en: 'Queries: Extract filtered or combined data using criteria (AND/OR).', ur: 'کیوریز: شرائط کی بنیاد پر مطلوبہ ریکارڈ نکالتی ہیں۔' },
                { en: 'Forms: Provide easy graphical input screens for clerical staff.', ur: 'فارمز: غلطیوں سے پاک ڈیٹا انٹری کی اسکرین دیتے ہیں۔' },
                { en: 'Reports: Produce print-ready summaries with totals and page numbers.', ur: 'رپورٹس: ٹوٹلز اور پیج نمبر کے ساتھ پرنٹ کا خلاصہ دیتی ہیں۔' },
              ],
            },
          ],
          conclusion: { en: 'All four objects live together inside one .accdb file and update seamlessly whenever underlying table data changes.', ur: 'چاروں آبجیکٹس ایک ہی فائل میں رہتے ہیں اور ٹیبل میں تبدیلی کے ساتھ خودکار اپ ڈیٹ ہو جاتے ہیں۔' },
          markingGuide: [
            { part: 'Introduction & Data vs Database', marks: 2 },
            { part: 'Labelled Access window diagram', marks: 3 },
            { part: '4 core objects explained', marks: 4 },
            { part: 'Conclusion', marks: 1 },
          ],
        },
      ],
      mcqs: [
        { id: 'm51-1', difficulty: 'Easy', question: { en: 'Which Access object stores the actual raw data in rows and columns?', ur: 'ایکسیس کا کون سا آبجیکٹ اصل ڈیٹا قطاروں اور کالموں میں محفوظ کرتا ہے؟' }, options: ['Form', 'Table', 'Report', 'Query'], correctIndex: 1, explanation: { en: 'All data permanently resides in Tables.', ur: 'اصل ڈیٹا ہمیشہ Tables میں محفوظ ہوتا ہے۔' } },
        { id: 'm51-2', difficulty: 'Easy', question: { en: 'What does RDBMS stand for?', ur: 'RDBMS کس کا مخفف ہے؟' }, options: ['Relational Database Management System', 'Rapid Data Backup System', 'Row Data Base Mode', 'Remote Disk Base System'], correctIndex: 0, explanation: { en: 'Access connects multiple tables via primary/foreign keys.', ur: 'RDBMS کا مطلب Relational Database Management System ہے۔' } },
        { id: 'm51-3', difficulty: 'Medium', question: { en: 'Which panel on the left of Access 2016 lists all Tables, Queries, Forms, and Reports?', ur: 'ایکسیس کے بائیں جانب موجود کون سا پین تمام آبجیکٹس دکھاتا ہے؟' }, options: ['Slides Pane', 'Formula Bar', 'Navigation Pane', 'Notes Pane'], correctIndex: 2, explanation: { en: 'Navigation Pane organizes every database object.', ur: 'اسے Navigation Pane کہتے ہیں۔' } },
        { id: 'm51-4', difficulty: 'Easy', question: { en: 'In Access, which object is created specifically for clean printed summaries?', ur: 'ایکسیس میں پرنٹ شدہ خلاصہ بنانے کے لیے کون سا آبجیکٹ استعمال ہوتا ہے؟' }, options: ['Table', 'Form', 'Query', 'Report'], correctIndex: 3, explanation: { en: 'Reports format records neatly for printing and PDF export.', ur: 'پرنٹ شدہ خلاصے کے لیے Report بنتی ہے۔' } },
      ],
    },
    {
      id: 't5-2',
      chapterId: 'ch5',
      number: '5.2',
      title: { en: 'Creating Tables', ur: 'ٹیبلز بنانا' },
      summary: {
        en: 'Records & fields, Datasheet vs Design View, Access 2016 Data Types, Primary Key, Foreign Key, Relationships (1:1, 1:∞, ∞:∞), and Referential Integrity.',
        ur: 'ریکارڈ اور فیلڈ، ڈیٹاشیٹ بمقابلہ ڈیزائن ویو، ڈیٹا ٹائپس، پرائمری کی، فارن کی، تعلقات کی اقسام اور ریفرینشل انٹیگریٹی۔',
      },
      officialPoints: [
        'Record (row) & Field (column)',
        'Datasheet View vs Design View',
        'Data Types (Short Text, Long Text, Number, Currency, Date/Time, Yes/No, AutoNumber, etc.)',
        'Primary Key & Foreign Key',
        'Relationships: 1-to-1, 1-to-Many, Many-to-Many',
        'Referential Integrity',
      ],
      diagramIds: ['access-relationships'],
      sections: [
        {
          outlineCode: '5.2',
          title: { en: 'Table Design, Data Types & Relationships', ur: 'ٹیبل ڈیزائن، ڈیٹا ٹائپس اور تعلقات' },
          points: [
            { heading: { en: 'Field vs Record & Two Views', ur: 'فیلڈ/ریکارڈ اور دو ویوز' }, body: { en: 'Column = Field (e.g., StudentName). Row = Record (one complete student). Datasheet View enters records; Design View sets Field Names, Data Types, Properties, and Primary Key.', ur: 'کالم = فیلڈ اور قطار = ریکارڈ۔ Datasheet View میں ڈیٹا بھرتے ہیں اور Design View میں ساخت اور ڈیٹا ٹائپس طے کرتے ہیں۔' } },
            { heading: { en: 'Primary Key vs Foreign Key', ur: 'پرائمری کی بمقابلہ فارن کی' }, body: { en: 'Primary Key (PK) uniquely identifies every record (NO duplicates, NO NULL/empty). Foreign Key (FK) links a child table back to the parent table’s PK.', ur: 'Primary Key منفرد شناخت ہے (نہ دہرائی جائے نہ خالی رہے)۔ Foreign Key دوسرے ٹیبل کو پہلے ٹیبل سے جوڑتی ہے۔' } },
            { heading: { en: '3 Relationship Types & Referential Integrity', ur: 'تعلق کی 3 اقسام اور ریفرینشل انٹیگریٹی' }, body: { en: 'One-to-One (1:1 — person ↔ passport), One-to-Many (1:∞ — 1 student ↔ many fee vouchers; most common!), Many-to-Many (∞:∞ — students ↔ courses via junction table). Referential Integrity prevents orphan child records.', ur: '1:1، 1:∞ (سب سے عام) اور ∞:∞۔ Referential Integrity غیر موجود پیرنٹ ریکارڈ کے لیے چائلڈ ریکارڈ بننے سے روکتی ہے۔' } },
          ],
        },
      ],
      tables: [
        {
          title: { en: 'Access 2016 Common Data Types', ur: 'ایکسیس 2016 کی عام ڈیٹا ٹائپس' },
          headers: ['Data Type', 'Stores', 'Example / Limit'],
          rows: [
            ['Short Text', 'Letters, names, phone numbers', 'Up to 255 characters'],
            ['Long Text', 'Long notes, remarks, addresses', 'Up to ~65,535 chars (display)'],
            ['Number', 'Values used in math', 'Marks, Age, Quantity'],
            ['Currency', 'Money without rounding errors', 'Fees, Salary (Rs.)'],
            ['Date/Time', 'Calendar dates & timestamps', 'AdmissionDate, DOB'],
            ['Yes/No', 'True/False checkbox values', 'FeePaid (☑ / ☐)'],
            ['AutoNumber', 'Automatic unique sequential ID', 'RollNo / FeeID (PK)'],
          ],
        },
      ],
      keyPoints: [
        { en: 'Short Text limit = 255 chars; phone numbers & CNICs use Short Text (not Number!).', ur: 'Short Text کی حد 255 حروف ہے؛ فون نمبر اور CNIC کو Short Text رکھیں۔' },
        { en: 'Primary Key = Unique + NOT NULL.', ur: 'پرائمری کی ہمیشہ منفرد (Unique) اور غیر خالی (Not Null) ہوتی ہے۔' },
      ],
      shortQAs: [
        { id: 'sq52-1', outlineRef: '5.2', marks: 3, question: { en: 'Differentiate between Primary Key and Foreign Key.', ur: 'پرائمری کی اور فارن کی میں فرق بتائیں۔' }, answer: { en: 'A Primary Key uniquely identifies each record inside its own table and cannot be duplicated or NULL. A Foreign Key is a field in a related child table storing the Primary Key value of the parent table to link both tables.', ur: 'پرائمری کی اپنے ٹیبل کے ہر ریکارڈ کو منفرد طور پر پہچانتی ہے اور نہ دہرائی جا سکتی ہے نہ خالی رہتی ہے۔ فارن کی چائلڈ ٹیبل میں وہ فیلڈ ہے جو پیرنٹ ٹیبل کی پرائمری کی سے تعلق جوڑتی ہے۔' } },
        { id: 'sq52-2', outlineRef: '5.2', marks: 2, question: { en: 'What is Referential Integrity?', ur: 'ریفرینشل انٹیگریٹی کیا ہوتی ہے؟' }, answer: { en: 'A set of database rules guaranteeing that relationships remain valid—for example, preventing entry of a Fee record for a RollNo that does not exist in tblStudents.', ur: 'یہ وہ اصول ہے جو یقینی بناتا ہے کہ دونوں ٹیبلز کا تعلق درست رہے—مثلاً کسی غیر موجود RollNo کا فیس ریکارڈ داخل نہ ہو سکے۔' } },
        { id: 'sq52-3', outlineRef: '5.2', marks: 2, question: { en: 'When do you use Short Text vs Number data type?', ur: 'Short Text اور Number ڈیٹا ٹائپ کب استعمال کرتے ہیں؟' }, answer: { en: 'Use Number only for quantities you will calculate (Marks, Qty). Use Short Text (max 255 chars) for names, cities, CNICs, and phone numbers (because leading zeros stay intact).', ur: 'Number صرف حساب والے اعداد کے لیے؛ نام، شہر، CNIC اور فون نمبر کے لیے Short Text (زیادہ سے زیادہ 255 حروف)۔' } },
      ],
      longQAs: [
        {
          id: 'lq52-1',
          marks: 10,
          question: { en: 'Explain Data Types, Primary Key, Foreign Key, and the three types of Relationships in MS Access 2016 with a diagram.', ur: 'ڈایاگرام کے ساتھ ایکسیس 2016 میں ڈیٹا ٹائپس، پرائمری کی، فارن کی اور تینوں ریلیشن شپس کی وضاحت کریں۔' },
          intro: { en: 'Tables form the structural backbone of Access. Choosing accurate data types, keys, and relationships keeps data clean without duplication.', ur: 'ٹیبلز ایکسیس کی بنیاد ہیں۔ صحیح ڈیٹا ٹائپس، کیز اور تعلقات ڈیٹا کو درست اور ڈپلیکیشن سے پاک رکھتے ہیں۔' },
          diagramId: 'access-relationships',
          sections: [
            {
              heading: { en: '1. Important Data Types & Keys', ur: '1. اہم ڈیٹا ٹائپس اور کیز' },
              points: [
                { en: 'Short Text (255 chars), Long Text, Number, Currency, Date/Time, Yes/No, AutoNumber.', ur: 'Short Text، Long Text، Number، Currency، Date/Time، Yes/No اور AutoNumber۔' },
                { en: 'Primary Key (unique + not null) in Parent table links to Foreign Key in Child table.', ur: 'پرائمری کی (منفرد اور غیر خالی) فارن کی سے جڑتی ہے۔' },
              ],
            },
            {
              heading: { en: '2. Three Relationship Types & Referential Integrity', ur: '2. تین تعلقات اور ریفرینشل انٹیگریٹی' },
              points: [
                { en: 'One-to-One (1:1), One-to-Many (1:∞ — most common, e.g., Student → Fees), Many-to-Many (∞:∞ — via junction table).', ur: '1:1، 1:∞ (سب سے عام) اور ∞:∞۔' },
                { en: 'Enforce Referential Integrity stops orphan records and accidental parent deletions.', ur: 'Referential Integrity غلط اور یتیم ریکارڈز روکتی ہے۔' },
              ],
            },
          ],
          conclusion: { en: 'Properly keyed and related tables eliminate repeated data entry and unlock reliable multi-table queries and reports.', ur: 'درست کیز اور تعلقات سے ڈیٹا دہرانے کی ضرورت ختم ہو جاتی ہے اور ملٹی ٹیبل کیوریز آسان ہو جاتی ہیں۔' },
          markingGuide: [
            { part: 'Data Types table/list', marks: 3 },
            { part: 'Primary vs Foreign Key + Referential Integrity', marks: 2.5 },
            { part: '3 Relationship types + diagram', marks: 3.5 },
            { part: 'Conclusion', marks: 1 },
          ],
        },
      ],
      mcqs: [
        { id: 'm52-1', difficulty: 'Easy', question: { en: 'Which data type automatically assigns a unique increasing number for every new record?', ur: 'کون سی ڈیٹا ٹائپ ہر نئے ریکارڈ کو خودکار منفرد بڑھتا نمبر دیتی ہے؟' }, options: ['Number', 'Currency', 'AutoNumber', 'Short Text'], correctIndex: 2, explanation: { en: 'AutoNumber generates unique IDs ideal for Primary Keys.', ur: 'AutoNumber پرائمری کی کے لیے بہترین ہے۔' } },
        { id: 'm52-2', difficulty: 'Easy', question: { en: 'What is the maximum character length of Short Text in Access 2016?', ur: 'ایکسیس 2016 میں Short Text کی زیادہ سے زیادہ لمبائی کیا ہے؟' }, options: ['255 characters', '50 characters', '100 characters', '512 characters'], correctIndex: 0, explanation: { en: 'Short Text holds up to 255 characters.', ur: 'Short Text میں 255 حروف تک آ سکتے ہیں۔' } },
        { id: 'm52-3', difficulty: 'Medium', question: { en: 'One student having many monthly fee vouchers is an example of which relationship?', ur: 'ایک طالب علم کے متعدد فیس واؤچرز کس تعلق کی مثال ہیں؟' }, options: ['One-to-One (1:1)', 'One-to-Many (1:∞)', 'Many-to-Many (∞:∞)', 'None'], correctIndex: 1, explanation: { en: 'One parent record maps to multiple child records (1:∞).', ur: 'یہ One-to-Many (1:∞) تعلق ہے۔' } },
        { id: 'm52-4', difficulty: 'Medium', question: { en: 'Which rule prevents inserting a fee record for a non-existent student RollNo?', ur: 'غیر موجود RollNo کے لیے فیس ریکارڈ داخل ہونے سے کون سا اصول روکتا ہے؟' }, options: ['AutoFit', 'Format Painter', 'Sort Ascending', 'Referential Integrity'], correctIndex: 3, explanation: { en: 'Referential Integrity protects parent-child consistency.', ur: 'Referential Integrity تعلق کی درستگی برقرار رکھتی ہے۔' } },
      ],
    },
    {
      id: 't5-3',
      chapterId: 'ch5',
      number: '5.3',
      title: { en: 'Creating Forms', ur: 'فارمز بنانا' },
      summary: {
        en: 'Purpose of forms, Simple Form, Form Wizard, Design View customization, and sorting/filtering records inside a form.',
        ur: 'فارمز کا مقصد، سادہ فارم، فارم وزرڈ، ڈیزائن ویو اور فارم میں ریکارڈز کو سارٹ اور فلٹر کرنا۔',
      },
      officialPoints: [
        'Simple Form (one-click)',
        'Form Wizard',
        'Design View',
        'Sorting Data in a Form',
        'Filtering Data in a Form',
      ],
      diagramIds: ['access-window'],
      sections: [
        {
          outlineCode: '5.3',
          title: { en: 'User-Friendly Data Entry Forms', ur: 'آسان ڈیٹا انٹری فارمز' },
          points: [
            { heading: { en: '3 Ways to Create a Form', ur: 'فارم بنانے کے 3 طریقے' }, body: { en: 'Simple Form (Create → Form: instant one-click layout for all fields), Form Wizard (choose exact fields, layout like Columnar/Tabular, and title), and Design View (drag custom text boxes, labels, logos, and command buttons).', ur: 'Simple Form (ایک کلک)، Form Wizard (مطلوبہ فیلڈز اور لے آؤٹ چن کر) اور Design View (اپنے مطابق بٹن اور ڈیزائن بنا کر)۔' } },
            { heading: { en: 'Sort & Filter Records', ur: 'ڈیٹا سارٹ اور فلٹر کرنا' }, body: { en: 'Inside Form View, use Home → Sort Ascending/Descending (A–Z / Z–A) to reorder records, and Filter / Selection to view only matching entries (e.g., City = "Lahore").', ur: 'Form View میں A–Z سے سارٹ اور Filter سے صرف مطلوبہ ریکارڈز (مثلاً City = Lahore) دیکھ سکتے ہیں۔' } },
          ],
        },
      ],
      keyPoints: [
        { en: 'Forms show one clean record at a time and feed changes directly into the underlying Table.', ur: 'فارمز میں ایک وقت میں ایک ریکارڈ نظر آتا ہے اور ہر تبدیلی سیدھی ٹیبل میں محفوظ ہوتی ہے۔' },
      ],
      shortQAs: [
        { id: 'sq53-1', outlineRef: '5.3', marks: 2, question: { en: 'Why are Forms preferred over entering data directly into a Table?', ur: 'ٹیبل کے بجائے فارم سے ڈیٹا داخل کرنا کیوں بہتر ہے؟' }, answer: { en: 'Forms show one clear record at a time with friendly labels, dropdowns, and buttons, lowering typing mistakes and hiding raw table structure from clerical staff.', ur: 'فارم ایک وقت میں ایک واضح ریکارڈ دکھاتا ہے، ٹائپنگ کی غلطیاں کم کرتا ہے اور اصل ٹیبل کو غیر ضروری تبدیلیوں سے محفوظ رکھتا ہے۔' } },
        { id: 'sq53-2', outlineRef: '5.3', marks: 2, question: { en: 'Differentiate between Sort and Filter inside an Access Form.', ur: 'ایکسیس فارم میں Sort اور Filter میں کیا فرق ہے؟' }, answer: { en: 'Sort reorders ALL records (e.g., A–Z or highest marks first). Filter temporarily hides non-matching records so only entries meeting a condition appear.', ur: 'Sort تمام ریکارڈز کی ترتیب بدلتا ہے (A–Z) جبکہ Filter صرف شرط پوری کرنے والے ریکارڈز دکھا کر باقی عارضی طور پر چھپا دیتا ہے۔' } },
      ],
      longQAs: [
        {
          id: 'lq53-1',
          marks: 10,
          question: { en: 'Explain how to create Forms using Simple Form, Form Wizard, and Design View, and how to sort/filter data inside them.', ur: 'سادہ فارم، فارم وزرڈ اور ڈیزائن ویو کے ذریعے فارم بنانے اور ڈیٹا سارٹ/فلٹر کرنے کا طریقہ لکھیں۔' },
          intro: { en: 'Access Forms provide an intuitive graphical interface for viewing, entering, editing, and searching table records safely.', ur: 'ایکسیس فارمز ٹیبل کا ڈیٹا داخل کرنے، بدلنے اور دیکھنے کے لیے آسان گرافیکل انٹرفیس دیتے ہیں۔' },
          sections: [
            {
              heading: { en: 'Three Creation Methods', ur: 'فارم بنانے کے تین طریقے' },
              points: [
                { en: 'Simple Form: Select table → Create → Form (fastest one-click form).', ur: 'Simple Form: ٹیبل چن کر Create → Form دبائیں۔' },
                { en: 'Form Wizard: Pick specific fields, choose layout (Columnar, Tabular, Datasheet, Justified), and name the form.', ur: 'Form Wizard: فیلڈز، لے آؤٹ اور نام مرحلہ وار منتخب کریں۔' },
                { en: 'Design View: Add custom logos, colors, headers, validation labels, and navigation buttons.', ur: 'Design View: لوگو، رنگ اور کمانڈ بٹنز شامل کریں۔' },
              ],
            },
            {
              heading: { en: 'Sorting & Filtering in Form View', ur: 'فارم ویو میں سارٹ اور فلٹر' },
              points: [
                { en: 'Sort Ascending (A–Z / 0–9) or Descending (Z–A / 9–0) orders records cleanly; Filter / Toggle Filter shows only targeted subsets.', ur: 'A–Z سارٹنگ اور شرطی فلٹرنگ کے ذریعے ڈیٹا تیزی سے تلاش کریں۔' },
              ],
            },
          ],
          conclusion: { en: 'Well-designed Forms turn technical Access tables into software screens any office assistant can use effortlessly.', ur: 'اچھے فارمز ایکسیس ٹیبلز کو عام دفتری عملے کے لیے بھی نہایت آسان بنا دیتے ہیں۔' },
          markingGuide: [
            { part: 'Introduction & benefit', marks: 1.5 },
            { part: 'Simple Form, Form Wizard, Design View', marks: 4.5 },
            { part: 'Sort & Filter explanation', marks: 3 },
            { part: 'Conclusion', marks: 1 },
          ],
        },
      ],
      mcqs: [
        { id: 'm53-1', difficulty: 'Easy', question: { en: 'Which method creates a complete form for all fields of a table in a single click?', ur: 'ٹیبل کی تمام فیلڈز پر مشتمل فارم ایک کلک میں کس طریقے سے بنتا ہے؟' }, options: ['Simple Form', 'Report Wizard', 'Query Design', 'Macro Recorder'], correctIndex: 0, explanation: { en: 'Select the table and click Create → Form.', ur: 'Create → Form سے ایک کلک میں سادہ فارم بنتا ہے۔' } },
        { id: 'm53-2', difficulty: 'Medium', question: { en: 'Hiding all students except those from "Multan" inside a form uses:', ur: 'فارم میں صرف "Multan" کے طلبہ دکھانے کے لیے کیا استعمال ہوتا ہے؟' }, options: ['Sort A–Z', 'Filter', 'Merge Cells', 'Primary Key'], correctIndex: 1, explanation: { en: 'Filter displays only records matching your chosen condition.', ur: 'شرط کے مطابق ریکارڈ چھاننے کے لیے Filter لگاتے ہیں۔' } },
        { id: 'm53-3', difficulty: 'Easy', question: { en: 'Which view lets you freely place custom labels, colors, and command buttons on a form?', ur: 'فارم پر مرضی کے لیبل، رنگ اور بٹن کس ویو میں لگائے جاتے ہیں؟' }, options: ['Datasheet View', 'Slide Sorter', 'Design View', 'Print Preview'], correctIndex: 2, explanation: { en: 'Design View gives complete control over form layout and controls.', ur: 'Design View مکمل کسٹمائزیشن دیتا ہے۔' } },
        { id: 'm53-4', difficulty: 'Easy', question: { en: 'When you edit a record inside an Access Form, where is the change saved?', ur: 'ایکسیس فارم میں تبدیلی کرنے پر وہ کہاں محفوظ ہوتی ہے؟' }, options: ['In a Word file', 'Nowhere', 'In a separate Excel sheet', 'Directly in the bound Table'], correctIndex: 3, explanation: { en: 'Forms read/write directly to their underlying Table or Query.', ur: 'تبدیلی براہِ راست متعلقہ ٹیبل میں محفوظ ہوتی ہے۔' } },
      ],
    },
    {
      id: 't5-4',
      chapterId: 'ch5',
      number: '5.4',
      title: { en: 'Creating Reports', ur: 'رپورٹس بنانا' },
      summary: {
        en: 'Simple Report, Report Wizard, Design View, the 5 official Report Sections (Report Header, Page Header, Detail, Page Footer, Report Footer), and Print Preview.',
        ur: 'سادہ رپورٹ، رپورٹ وزرڈ، ڈیزائن ویو، رپورٹ کے 5 آفیشل حصے (رپورٹ ہیڈر، پیج ہیڈر، ڈیٹیل، پیج فُٹر، رپورٹ فُٹر) اور پرنٹ پریویو۔',
      },
      officialPoints: [
        'Simple Report',
        'Report Wizard',
        'Report Design View',
        '5 Report Sections (Report Header, Page Header, Detail, Page Footer, Report Footer)',
        'Print Preview & Printing',
      ],
      diagramIds: ['access-report-sections'],
      sections: [
        {
          outlineCode: '5.4',
          title: { en: 'Building Printable Reports & The 5 Sections', ur: 'پرنٹ شدہ رپورٹس اور 5 اہم حصے' },
          points: [
            { heading: { en: '3 Creation Methods', ur: 'رپورٹ بنانے کے 3 طریقے' }, body: { en: 'Simple Report (Create → Report), Report Wizard (choose fields, Grouping, Sorting, Summary Options like Sum/Avg, Portrait/Landscape), and Report Design View (full band control).', ur: 'Simple Report، Report Wizard (گروپنگ/ٹوٹل سمیت) اور Report Design View۔' } },
            { heading: { en: 'The 5 Report Sections (Memorize!)', ur: 'رپورٹ کے 5 حصے (لازمی یاد کریں!)' }, body: { en: '(1) Report Header (once at top of page 1), (2) Page Header (top of EVERY page), (3) Detail (once per record), (4) Page Footer (bottom of EVERY page — page numbers), (5) Report Footer (once at very end — grand total =Sum([Amount])).', ur: 'رپورٹ ہیڈر (صرف پہلے صفحے پر)، پیج ہیڈر (ہر صفحے کے اوپر)، ڈیٹیل (ہر ریکارڈ کے لیے)، پیج فُٹر (ہر صفحے کے نیچے) اور رپورٹ فُٹر (صرف آخر میں ایک بار گرانڈ ٹوٹل کے لیے)۔' } },
          ],
        },
      ],
      keyPoints: [
        { en: 'Report Header/Footer print ONCE per report; Page Header/Footer print on EVERY page.', ur: 'رپورٹ ہیڈر/فُٹر پوری رپورٹ میں صرف ایک بار، جبکہ پیج ہیڈر/فُٹر ہر صفحے پر پرنٹ ہوتے ہیں۔' },
        { en: 'Grand total formula =Sum([FieldName]) goes inside Report Footer.', ur: 'گرانڈ ٹوٹل کا فارمولا ہمیشہ Report Footer میں رکھا جاتا ہے۔' },
      ],
      shortQAs: [
        { id: 'sq54-1', outlineRef: '5.4', marks: 3, question: { en: 'Differentiate between Page Header and Report Header in Access.', ur: 'ایکسیس میں Page Header اور Report Header میں کیا فرق ہے؟' }, answer: { en: 'Report Header prints strictly ONCE at the very top of page 1 (for report title/logo). Page Header repeats at the top of EVERY printed page (for column headings).', ur: 'Report Header صرف پہلے صفحے کے اوپر ایک بار (عنوان/لوگو) پرنٹ ہوتا ہے جبکہ Page Header ہر صفحے کے اوپر دہرایا جاتا ہے (کالم ناموں کے لیے)۔' } },
        { id: 'sq54-2', outlineRef: '5.4', marks: 2, question: { en: 'Where do you place a Grand Total in an Access Report?', ur: 'ایکسیس رپورٹ میں گرانڈ ٹوٹل کہاں لگایا جاتا ہے؟' }, answer: { en: 'Inside the Report Footer section (e.g., =Sum([Amount])), so it prints once at the very end of the entire report.', ur: 'Report Footer سیکشن میں (مثلاً =Sum([Amount])) تاکہ پوری رپورٹ کے آخر میں ایک بار پرنٹ ہو۔' } },
      ],
      longQAs: [
        {
          id: 'lq54-1',
          marks: 10,
          question: { en: 'Draw a labelled diagram showing the 5 sections of an Access Report and explain how to create and preview reports.', ur: 'ایکسیس رپورٹ کے 5 حصوں کا لیبل شدہ ڈایاگرام بنائیں اور رپورٹ بنانے اور پریویو کا طریقہ بیان کریں۔' },
          intro: { en: 'Reports present database tables and queries as polished, printable documents complete with groupings, page numbers, and calculated totals.', ur: 'رپورٹس ڈیٹابیس کے ڈیٹا کو گروپنگ، صفحہ نمبر اور ٹوٹلز کے ساتھ پرنٹ کے قابل دستاویز میں بدلتی ہیں۔' },
          diagramId: 'access-report-sections',
          sections: [
            {
              heading: { en: 'Five Standard Sections', ur: 'پانچ معیاری حصے' },
              points: [
                { en: '1. Report Header — once on page 1 (title/logo).', ur: '1. رپورٹ ہیڈر — صرف صفحہ اول پر ایک بار۔' },
                { en: '2. Page Header — top of every page (column titles).', ur: '2. پیج ہیڈر — ہر صفحے کے اوپر۔' },
                { en: '3. Detail — repeats once per database record.', ur: '3. ڈیٹیل — ہر ریکارڈ کے لیے۔' },
                { en: '4. Page Footer — bottom of every page (Page X of Y, print date).', ur: '4. پیج فُٹر — ہر صفحے کے نیچے۔' },
                { en: '5. Report Footer — once at very end (=Sum([Fee]) grand total).', ur: '5. رپورٹ فُٹر — آخر میں صرف ایک بار (گرانڈ ٹوٹل)۔' },
              ],
            },
          ],
          conclusion: { en: 'Always check Print Preview before printing to verify margins, orientation, and page breaks.', ur: 'پرنٹ نکالنے سے پہلے Print Preview ضرور چیک کریں تاکہ مارجن اور صفحات درست رہیں۔' },
          markingGuide: [
            { part: 'Introduction & 3 creation ways', marks: 2 },
            { part: 'Labelled 5-section diagram', marks: 3 },
            { part: 'All 5 sections explained', marks: 4 },
            { part: 'Conclusion & Print Preview', marks: 1 },
          ],
        },
      ],
      mcqs: [
        { id: 'm54-1', difficulty: 'Easy', question: { en: 'Which section of an Access report prints once for EACH record?', ur: 'ایکسیس رپورٹ کا کون سا حصہ ہر ریکارڈ کے لیے ایک بار پرنٹ ہوتا ہے؟' }, options: ['Report Header', 'Page Header', 'Detail', 'Report Footer'], correctIndex: 2, explanation: { en: 'Detail section repeats for every record returned.', ur: 'Detail سیکشن ہر ریکارڈ کو دکھاتا ہے۔' } },
        { id: 'm54-2', difficulty: 'Medium', question: { en: 'Grand totals (e.g., =Sum([Fee])) belong in which report section?', ur: 'گرانڈ ٹوٹل کس رپورٹ سیکشن میں لگایا جاتا ہے؟' }, options: ['Report Footer', 'Page Footer', 'Page Header', 'Detail'], correctIndex: 0, explanation: { en: 'Report Footer prints once at the end of the whole report.', ur: 'Report Footer آخر میں ایک بار پرنٹ ہوتا ہے۔' } },
        { id: 'm54-3', difficulty: 'Easy', question: { en: 'Column labels that repeat at the top of every page sit in the:', ur: 'ہر صفحے کے اوپر دہرائے جانے والے کالم ہیڈنگز کہاں ہوتے ہیں؟' }, options: ['Report Header', 'Page Header', 'Report Footer', 'Detail'], correctIndex: 1, explanation: { en: 'Page Header repeats atop every page.', ur: 'Page Header ہر صفحے کے اوپر آتا ہے۔' } },
        { id: 'm54-4', difficulty: 'Medium', question: { en: 'Which creation tool lets you easily group, sort, and add Sum/Avg totals to a report?', ur: 'رپورٹ میں گروپنگ، سارٹنگ اور ٹوٹل آسانی سے کس ٹول سے لگتے ہیں؟' }, options: ['Simple Form', 'Macro Builder', 'Table View', 'Report Wizard'], correctIndex: 3, explanation: { en: 'Report Wizard guides field choice, grouping, sorting, and summary totals.', ur: 'Report Wizard مرحلہ وار یہ سب سیٹ کرواتا ہے۔' } },
      ],
    },
    {
      id: 't5-5',
      chapterId: 'ch5',
      number: '5.5',
      title: { en: 'Creating Queries', ur: 'کیوریز بنانا' },
      summary: {
        en: 'Single-table and multi-table queries, adding tables in Query Design, Criteria rules, AND (same row) vs OR (different rows), and running queries.',
        ur: 'ایک اور متعدد ٹیبلز پر کیوریز، ٹیبل شامل کرنا، کرائٹیریا اصول، AND (ایک ہی قطار) بمقابلہ OR (الگ قطاریں) اور کیوری چلانا۔',
      },
      officialPoints: [
        'Query from a Single Table (Wizard & Design View)',
        'Adding Tables in Query Design',
        'Multi-Table Queries (using Relationships)',
        'Setting Criteria (text quotes, numbers, >, <, >=)',
        'AND (same row) vs OR (different rows)',
        'Running a Query (! Run button)',
      ],
      diagramIds: ['access-query-grid'],
      sections: [
        {
          outlineCode: '5.5',
          title: { en: 'Filtering & Combining Data with Queries', ur: 'کیوریز سے ڈیٹا تلاش اور یکجا کرنا' },
          points: [
            { heading: { en: 'Single-Table & Multi-Table Queries', ur: 'سنگل اور ملٹی ٹیبل کیوریز' }, body: { en: 'A Query pulls only the fields and records you request. Multi-table queries combine columns from related tables (e.g., StudentName from tblStudents + Amount from tblFees) joined via PK→FK!', ur: 'کیوری صرف مطلوبہ فیلڈز اور ریکارڈ نکالتی ہے۔ ملٹی ٹیبل کیوری جڑے ہوئے ٹیبلز کا ڈیٹا ایک جگہ دکھاتی ہے۔' } },
            { heading: { en: 'Criteria Syntax', ur: 'کرائٹیریا لکھنے کا طریقہ' }, body: { en: 'Text values use quotes ("Lahore"), numeric comparisons use operators (>=60, <500), dates use hashes (#23-12-2026#). Uncheck "Show" to filter on a field silently without displaying it.', ur: 'ٹیکسٹ کو کوٹس ("Lahore")، نمبرز کو >=60 اور تاریخ کو #...# میں لکھتے ہیں۔' } },
            { heading: { en: 'AND (Same Row) vs OR (Different Rows)', ur: 'AND بمقابلہ OR اصول' }, body: { en: 'Place TWO conditions on the SAME Criteria row → AND logic (both must match). Place them on DIFFERENT rows (Criteria + Or:) → OR logic (either one matches). Click Run (!) to execute.', ur: 'ایک ہی قطار میں دو شرائط = AND (دونوں ضروری)؛ الگ الگ قطاروں (Criteria اور Or) میں = OR (کوئی ایک کافی)۔ چلانے کے لیے Run (!) دبائیں۔' }, code: 'Run (!)' },
          ],
        },
      ],
      keyPoints: [
        { en: 'AND = same Criteria row | OR = separate Criteria / Or rows.', ur: 'AND ایک ہی قطار میں اور OR الگ الگ قطاروں میں لکھا جاتا ہے۔' },
        { en: 'Always click the red exclamation mark Run (!) button to execute a Design View query.', ur: 'ڈیزائن ویو میں کیوری چلانے کے لیے Run (!) بٹن دبائیں۔' },
      ],
      shortQAs: [
        { id: 'sq55-1', outlineRef: '5.5', marks: 3, question: { en: 'How do you write AND and OR criteria inside Access Query Design View?', ur: 'ایکسیس کیوری ڈیزائن ویو میں AND اور OR کرائٹیریا کیسے لکھتے ہیں؟' }, answer: { en: 'For AND (both conditions must be true), place both criteria side-by-side on the SAME Criteria row (e.g., "Lahore" and >=60). For OR (either condition may be true), put the first on the Criteria row and the second on the Or: row below it.', ur: 'AND کے لیے دونوں شرائط ایک ہی Criteria قطار میں لکھیں، جبکہ OR کے لیے پہلی Criteria قطار میں اور دوسری نیچے Or والی قطار میں لکھیں۔' } },
        { id: 'sq55-2', outlineRef: '5.5', marks: 2, question: { en: 'What is a Multi-Table Query?', ur: 'ملٹی ٹیبل کیوری کیا ہوتی ہے؟' }, answer: { en: 'A query that retrieves fields from two or more related tables (linked by Primary Key and Foreign Key) into one combined result sheet—for example, showing StudentName alongside FeeAmount.', ur: 'ایسی کیوری جو پرائمری اور فارن کی سے جڑے دو یا زیادہ ٹیبلز سے ڈیٹا ملا کر ایک نتیجے میں دکھاتی ہے۔' } },
      ],
      longQAs: [
        {
          id: 'lq55-1',
          marks: 10,
          question: { en: 'Explain how to create single-table and multi-table queries with AND/OR criteria in MS Access 2016 using a diagram.', ur: 'ڈایاگرام کے ساتھ ایم ایس ایکسیس 2016 میں سنگل اور ملٹی ٹیبل کیوریز اور AND/OR کرائٹیریا کا طریقہ لکھیں۔' },
          intro: { en: 'Queries let database users ask precise questions across thousands of records in seconds without altering stored table data.', ur: 'کیوریز اصل ٹیبل کو تبدیل کیے بغیر ہزاروں ریکارڈز میں سے مطلوبہ جواب سیکنڈوں میں نکالتی ہیں۔' },
          diagramId: 'access-query-grid',
          sections: [
            {
              heading: { en: 'Creating & Running Queries', ur: 'کیوریز بنانے اور چلانے کا طریقہ' },
              points: [
                { en: 'Create → Query Design → Add one or more related tables via Show Table → double-click needed fields into the grid.', ur: 'Query Design میں ایک یا زیادہ ٹیبلز شامل کریں اور مطلوبہ فیلڈز نیچے گرڈ میں لائیں۔' },
                { en: 'Apply Criteria: quotes for text ("Lahore"), operators for numbers (>=60).', ur: 'ٹیکسٹ کے لیے کوٹس اور نمبرز کے لیے آپریٹرز لگائیں۔' },
                { en: 'AND = same row (both true); OR = different rows (either true). Click Run (!) to view results and Save with prefix qry.', ur: 'AND ایک ہی قطار، OR الگ قطاریں، اور چلانے کے لیے Run (!) بٹن۔' },
              ],
            },
          ],
          conclusion: { en: 'Queries serve as the powerful engine behind customized Access Forms and printed management Reports.', ur: 'کیوریز کسٹم فارمز اور پرنٹ شدہ رپورٹس کے پیچھے اصل طاقت کا کام کرتی ہیں۔' },
          markingGuide: [
            { part: 'Introduction & single/multi-table', marks: 3 },
            { part: 'Query Design grid + AND vs OR diagram', marks: 4 },
            { part: 'Criteria syntax & Run (!)', marks: 2 },
            { part: 'Conclusion', marks: 1 },
          ],
        },
      ],
      mcqs: [
        { id: 'm55-1', difficulty: 'Medium', question: { en: 'Putting "Lahore" in City and >=60 in Marks on the SAME Criteria row uses which logic?', ur: 'City میں "Lahore" اور Marks میں >=60 ایک ہی قطار میں لکھنا کون سا لاجک ہے؟' }, options: ['OR', 'NOT', 'AND', 'SUM'], correctIndex: 2, explanation: { en: 'Same row = AND (both must match).', ur: 'ایک ہی قطار میں شرائط AND کا کام کرتی ہیں۔' } },
        { id: 'm55-2', difficulty: 'Medium', question: { en: 'To match City="Lahore" OR Marks>=60 in Query Design, place the second condition on the:', ur: 'OR لاجک لگانے کے لیے دوسری شرط کہاں لکھتے ہیں؟' }, options: ['Or: row below', 'Same Criteria row', 'Sort row', 'Field row'], correctIndex: 0, explanation: { en: 'Separate rows in Query Design grid mean OR.', ur: 'الگ قطار (Or:) کا مطلب OR ہوتا ہے۔' } },
        { id: 'm55-3', difficulty: 'Easy', question: { en: 'Text criteria inside an Access query (such as Lahore) should be enclosed in:', ur: 'ایکسیس کیوری میں ٹیکسٹ کرائٹیریا کس علامت میں بند ہوتا ہے؟' }, options: ['Brackets [ ]', 'Double quotes " "', 'Dollar signs $', 'Percent %'], correctIndex: 1, explanation: { en: 'Text uses " ", dates use # #.', ur: 'ٹیکسٹ کے لیے ڈبل کوٹس " " استعمال ہوتے ہیں۔' } },
        { id: 'm55-4', difficulty: 'Easy', question: { en: 'Which Ribbon button executes a query from Design View?', ur: 'ڈیزائن ویو سے کیوری چلانے کے لیے کون سا بٹن دبائیں؟' }, options: ['Save', 'Filter', 'Merge', 'Run (!)'], correctIndex: 3, explanation: { en: 'Click the red exclamation mark Run (!) icon.', ur: 'سرخ تعجب کے نشان والے Run (!) بٹن سے کیوری چلتی ہے۔' } },
      ],
    },
  ],
};
