const CASE_DATA = {
  caseInfo: {
    caseNumber: "DF-2026-009",
    caseType: "تسريب بيانات وملكية تجارية",
    filingDate: "10/05/2026",
    reportStartDate: "01/12/2026",
    deadline: "15/12/2026",
    reportDueDate: "15/12/2026",
    assignmentNote: "وقعت أحداث الشكوى وضبط الأحراز في الفترة (أواخر نيسان وأيار 2026). وقد أُحيلت أحراز القضية وملفاتها الفنية إليك كخبير أدلة رقمية مستقل بموجب تكليف رسمي بتاريخ 01/12/2026 لإجراء الفحص الفني المستقل وتقديم التقرير النهائي للمحكمة في موعد أقصاه 15/12/2026.",
    status: "قيد التحقيق",
    complainant: "شركة الصفا للحلول المالية",
    suspect: {
      name: "محمد خالد أبو عيشة",
      job: "محلل بيانات",
      resignDate: "28/04/2026"
    },
    competitor: "شركة النخبة للاستشارات المالية",
    devices: [
      { type: "Laptop Dell", os: "Windows 11", serial: "DL-88211", user: "Mohammad" },
      { type: "USB Kingston 64GB", serial: "USB-KNG-4472" },
      { type: "iPhone", owner: "Mohammad" },
      { type: "Home Router Log", notes: "يحتوي على سجلات اتصال محدودة" }
    ]
  },

  evidence: [
    {
      id: "E01", type: "Laptop Image", icon: "💻",
      description: "صورة جنائية من جهاز الحاسوب",
      hash: { md5_original: "A91F33C9D822", md5_image: "A91F33C9D822" },
      details: "تم الحصول على الصورة الجنائية بتاريخ 12/05/2026 باستخدام أداة FTK Imager. الصورة كاملة وموثقة.",
      integrity: "مطابق"
    },
    {
      id: "E02", type: "USB Drive", icon: "🔌",
      description: "ذاكرة خارجية مضبوطة Kingston 64GB",
      hash: { md5_original: "B77D21AA981", md5_image: "B77D21AA981" },
      details: "تم ضبط الذاكرة من مكتب الموظف. تحتوي على ملفات مضغوطة.",
      integrity: "مطابق"
    },
    {
      id: "E03", type: "Email Export", icon: "📧",
      description: "رسائل بريد إلكتروني مصدّرة من الحساب الشخصي",
      hash: { md5_original: "C54F8821AD0", md5_image: "C54F8821AD0" },
      details: "تم تصدير سجل البريد الإلكتروني من حساب Gmail المرتبط بالجهاز.",
      integrity: "مطابق"
    },
    {
      id: "E04", type: "Browser History", icon: "🌐",
      description: "سجل تصفح المتصفح",
      hash: { md5_original: "D88BC92FE11", md5_image: "D88BC92FE11" },
      details: "تم استخراج سجل التصفح من متصفح Chrome باستخدام أدوات جنائية.",
      integrity: "مطابق"
    },
    {
      id: "E05", type: "Network Logs", icon: "🔗",
      description: "سجلات اتصال الشبكة المنزلية",
      hash: { md5_original: "E12DD44AF90", md5_image: "E12DD44AF90" },
      details: "تم الحصول على سجلات الراوتر المنزلي بأمر قضائي.",
      integrity: "مطابق"
    },
    {
      id: "E06", type: "Mobile Screenshot", icon: "📱",
      description: "لقطة من الهاتف المحمول",
      hash: { md5_original: "F99AE77B221", md5_image: "F99AE77B221" },
      details: "تم التقاط لقطة شاشة من محادثات الهاتف بموافقة المحكمة.",
      integrity: "مطابق"
    },
    {
      id: "E07", type: "Recovered Files", icon: "🗂️",
      description: "ملفات محذوفة مسترجعة",
      hash: { md5_original: "G33CF12DD55", md5_image: "G33CF12DD55" },
      details: "تم استرجاع الملفات المحذوفة من سلة المحذوفات باستخدام Recuva.",
      integrity: "مطابق"
    }
  ],

  diskImage: {
    folders: [
      {
        name: "Desktop",
        icon: "🖥️",
        files: [
          { name: "shortcut_word.lnk", type: "shortcut", important: false, content: "اختصار لبرنامج Word - غير ذي صلة بالقضية." },
          { name: "background.jpg", type: "image", important: false, content: "صورة خلفية شخصية - لا تحتوي على بيانات مهمة." },
          { name: "todo_list.txt", type: "text", important: false, content: "قائمة مهام شخصية:\n- زيارة الطبيب\n- شراء مستلزمات المنزل\n- إنهاء تقرير الربع الثالث" }
        ]
      },
      {
        name: "Documents",
        icon: "📁",
        files: [
          { name: "personal_notes.docx", type: "doc", important: false, content: "ملاحظات شخصية تتعلق بالتطوير المهني والدورات التدريبية. لا تحتوي على بيانات سرية." },
          { name: "training_schedule.pdf", type: "pdf", important: false, content: "جدول التدريب الداخلي للربع الثاني 2026 - وثيقة رسمية من قسم الموارد البشرية." },
          {
            name: "client_database.xlsx", type: "xlsx", important: true,
            content: "ملف Excel يحتوي على:\n• قاعدة بيانات كاملة لعملاء الشركة (أكثر من 1200 سجل)\n• أسماء العملاء وأرقام الحسابات وقيم الاستثمارات\n• معلومات الاتصال السرية\n\n[تحذير: هذا الملف يحتوي على بيانات سرية حساسة]",
            metadata: {
              author: "Mohammad",
              created: "24/04/2026 - 09:20 AM",
              modified: "26/04/2026 - 11:18 PM",
              accessed: "26/04/2026 - 11:20 PM",
              size: "4.8 MB"
            }
          },
          {
            name: "financial_report_Q1.xlsx", type: "xlsx", important: true,
            content: "تقرير مالي شامل للربع الأول 2026:\n• إيرادات الشركة التفصيلية\n• بيانات المحفظة الاستثمارية للعملاء\n• توقعات الربع الثاني (سرية)\n\n[تحذير: وثيقة سرية مصنفة - للاستخدام الداخلي فقط]",
            metadata: {
              author: "Ahmad Al-Safa",
              created: "15/04/2026 - 10:00 AM",
              modified: "26/04/2026 - 11:15 PM",
              accessed: "26/04/2026 - 11:17 PM",
              size: "2.3 MB"
            }
          },
          {
            name: "vendor_contacts.xlsx", type: "xlsx", important: false,
            content: "قائمة موردي الشركة المعتمدين وأرقام التواصل الرسمية. لا تحتوي على بيانات عملاء أو تقارير مالية.",
            metadata: {
              author: "Procurement",
              created: "19/04/2026 - 01:10 PM",
              modified: "25/04/2026 - 04:30 PM",
              accessed: "26/04/2026 - 10:20 PM",
              size: "860 KB"
            }
          },
          {
            name: "public_market_summary.pdf", type: "pdf", important: false,
            content: "ملخص سوق منشور للعامة من موقع مالي. قد يبدو مرتبطاً بالمجال المالي لكنه ليس وثيقة سرية للشركة."
          }
        ]
      },
      {
        name: "Downloads",
        icon: "📥",
        files: [
          { name: "dropbox_installer.exe", type: "exe", important: false, content: "مثبت برنامج Dropbox الإصدار 185.4.6 - لا يحتوي على ملفات مهمة." },
          { name: "invoice.pdf", type: "pdf", important: false, content: "فاتورة شخصية لشراء أجهزة إلكترونية - غير مرتبطة بالقضية." },
          {
            name: "compressed_clients.zip", type: "zip", important: true,
            content: "ملف مضغوط يحتوي على:\n• client_database.xlsx\n• financial_report_Q1.xlsx\n\nتاريخ الإنشاء: 26/04/2026 - 11:22 PM\nتاريخ التعديل: 26/04/2026 - 11:24 PM",
            metadata: {
              author: "Mohammad",
              created: "26/04/2026 - 11:22 PM",
              modified: "26/04/2026 - 11:24 PM",
              size: "7.1 MB",
              contains: ["client_database.xlsx", "financial_report_Q1.xlsx"]
            }
          },
          {
            name: "Mohammad_CV_2026.pdf", type: "pdf", important: false,
            content: "سيرة ذاتية محدثة للموظف. قد تساعد كسياق للاستقالة لكنها لا تثبت نقل ملفات سرية.",
            metadata: {
              author: "Mohammad",
              created: "22/04/2026 - 08:15 PM",
              modified: "23/04/2026 - 09:05 PM",
              size: "420 KB"
            }
          },
          {
            name: "zip_tool_setup.exe", type: "exe", important: false,
            content: "برنامج ضغط ملفات عام. وجوده وحده لا يثبت ضغط ملفات القضية، لكنه قد يكون سياقاً يحتاج ربطاً زمنياً."
          }
        ]
      },
      {
        name: "Hidden Files",
        icon: "🔒",
        files: [
          {
            name: ".clients_backup.zip", type: "zip", important: true,
            content: "نسخة احتياطية مخفية للملفات:\n• نسخة من client_database.xlsx\n• سجلات إضافية\n\nتم إخفاء الملف بإضافة نقطة في بداية الاسم",
            metadata: {
              created: "25/04/2026 - 11:05 PM",
              modified: "25/04/2026 - 11:07 PM",
              size: "4.9 MB"
            }
          },
          {
            name: "upload_notes.txt", type: "text", important: true,
            content: "ملاحظات الرفع:\n- رفع الملفات عبر WeSend أو WeTransfer\n- استخدام الإيميل الشخصي فقط\n- تأكد من حذف الملفات من التنزيلات بعد الإرسال\n- لا تترك أثراً في سجل التصفح الرئيسي"
          },
          {
            name: ".browser_cache.tmp", type: "text", important: false,
            content: "ملف مؤقت للمتصفح يحتوي على معرفات جلسات عادية. لا تظهر فيه أسماء ملفات أو بيانات عملاء."
          }
        ]
      },
      {
        name: "Recycle Bin",
        icon: "🗑️",
        files: [
          {
            name: "deleted_clients_2025.xlsx", type: "xlsx", important: true,
            content: "ملف محذوف يحتوي على بيانات عملاء عام 2025:\n• 980 سجل عميل\n• أرقام الحسابات المصرفية\n• بيانات الاتصال\n\n[تم حذفه بتاريخ 27/04/2026 - 12:12 AM]",
            metadata: {
              deleted: "27/04/2026 - 12:12 AM",
              original_path: "C:\\Users\\Mohammad\\Documents\\Clients_2025\\"
            }
          },
          {
            name: "old_contracts.docx", type: "doc", important: false,
            content: "عقود قديمة منتهية الصلاحية من عام 2023 - حذفها لا يرتبط بالقضية.",
            metadata: {
              deleted: "27/04/2026 - 12:15 AM",
              original_path: "C:\\Users\\Mohammad\\Documents\\Archive\\"
            }
          },
          {
            name: "family_trip_budget.xlsx", type: "xlsx", important: false,
            content: "ميزانية رحلة عائلية. حُذفت قبل الحادثة بأيام ولا تحتوي على أي معلومات تجارية.",
            metadata: {
              deleted: "21/04/2026 - 09:10 PM",
              original_path: "C:\\Users\\Mohammad\\Desktop\\"
            }
          }
        ]
      },
      {
        name: "System Logs",
        icon: "📋",
        files: [
          { name: "system_events.log", type: "log", important: false, content: "سجلات نظام عادية:\n[26/04/2026 22:55] - Windows Update started\n[26/04/2026 23:00] - User login: Mohammad\n[26/04/2026 23:05] - Application opened: Excel\n[26/04/2026 23:20] - USB device connected\n[27/04/2026 00:10] - User logout: Mohammad" }
        ]
      }
    ]
  },

  emails: [
    {
      id: "sent_001", folder: "Sent", important: true,
      from: "mohammad.personal@gmail.com",
      to: "consultant.office2026@gmail.com",
      date: "26/04/2026 - 11:31 PM",
      subject: "الملفات المطلوبة",
      body: "مرحباً،\n\nأرفقت لك الملفات التي تحدثنا عنها. الرجاء عدم مشاركتها قبل الاتفاق النهائي.\n\nمع التحية",
      attachments: ["compressed_clients.zip"]
    },
    {
      id: "sent_002", folder: "Sent", important: false,
      from: "mohammad.personal@gmail.com",
      to: "family.member@gmail.com",
      date: "25/04/2026 - 07:45 PM",
      subject: "موعد العشاء",
      body: "أهلاً،\n\nأريد تأكيد موعد العشاء يوم الجمعة الساعة 7 مساءً.\n\nبانتظار ردك.",
      attachments: []
    },
    {
      id: "inbox_001", folder: "Inbox", important: true,
      from: "consultant.office2026@gmail.com",
      to: "mohammad.personal@gmail.com",
      date: "25/04/2026 - 03:15 PM",
      subject: "Re: التعاون المقترح",
      body: "مرحباً محمد،\n\nشكراً على تواصلك. نحن مهتمون بما أشرت إليه. هل يمكنك تزويدنا بنماذج من البيانات التي تحدثنا عنها؟\n\nبانتظار ردك",
      attachments: []
    },
    {
      id: "inbox_002", folder: "Inbox", important: false,
      from: "hr@alsafa-finance.com",
      to: "mohammad.personal@gmail.com",
      date: "24/04/2026 - 09:00 AM",
      subject: "تأكيد استلام طلب الاستقالة",
      body: "عزيزي محمد،\n\nنؤكد استلام طلب استقالتك المقدم بتاريخ 23/04/2026. ستكون آخر يوم عمل لك بتاريخ 28/04/2026.\n\nشكراً لخدماتك",
      attachments: []
    },
    {
      id: "sent_003", folder: "Sent", important: false,
      from: "mohammad.personal@gmail.com",
      to: "jobs@data-careers.example",
      date: "24/04/2026 - 10:35 PM",
      subject: "استفسار عن وظيفة محلل بيانات",
      body: "مرحباً،\n\nأرغب بالسؤال عن فرصة العمل المنشورة لديكم. أرفقت سيرتي الذاتية فقط.\n\nمع الشكر",
      attachments: ["Mohammad_CV_2026.pdf"]
    },
    {
      id: "inbox_003", folder: "Inbox", important: false,
      from: "newsletter@finance-weekly.example",
      to: "mohammad.personal@gmail.com",
      date: "26/04/2026 - 06:10 PM",
      subject: "تقرير أسبوعي عن الأسواق",
      body: "نشرة عامة عن حركة الأسواق وأسعار الفائدة. لا تحتوي على مراسلات شخصية أو مرفقات سرية.",
      attachments: []
    },
    {
      id: "sent_004", folder: "Sent", important: false,
      from: "mohammad.personal@gmail.com",
      to: "support@cloudbackup.example",
      date: "25/04/2026 - 09:12 PM",
      subject: "مشكلة في مزامنة الصور",
      body: "مرحباً، لدي مشكلة في مزامنة صور الهاتف مع خدمة النسخ الاحتياطي.",
      attachments: []
    }
  ],

  browserHistory: [
    { date: "26/04/2026", time: "10:54 PM", url: "mail.google.com", important: false, note: "استخدام عادي للبريد الإلكتروني" },
    { date: "26/04/2026", time: "11:02 PM", url: "drive.google.com", important: true, note: "وصول لخدمة تخزين سحابي" },
    { date: "26/04/2026", time: "11:15 PM", url: "dropbox.com/upload", important: true, note: "محاولة رفع ملفات على Dropbox" },
    { date: "26/04/2026", time: "11:27 PM", url: "wetransfer.com", important: true, note: "زيارة خدمة نقل الملفات WeTransfer" },
    { date: "26/04/2026", time: "11:31 PM", url: "mail.google.com/compose", important: true, note: "إنشاء رسالة بريد إلكتروني" },
    { date: "27/04/2026", time: "12:05 AM", url: "how to delete recent files windows", important: true, note: "بحث مشبوه في محرك البحث" },
    { date: "27/04/2026", time: "12:08 AM", url: "how to clear browser history completely", important: true, note: "بحث مشبوه آخر" },
    { date: "25/04/2026", time: "02:30 PM", url: "linkedin.com/jobs", important: false, note: "تصفح عادي لعروض العمل" },
    { date: "24/04/2026", time: "01:15 PM", url: "youtube.com", important: false, note: "تصفح عادي" },
    { date: "26/04/2026", time: "10:40 PM", url: "how to compress excel files", important: false, note: "قد يكون سياقياً، لكنه لا يثبت وحده ضغط ملفات سرية" },
    { date: "26/04/2026", time: "09:20 PM", url: "bank.example.com", important: false, note: "دخول شخصي لحساب بنكي" },
    { date: "25/04/2026", time: "11:20 PM", url: "cloudbackup.example.com/photos", important: false, note: "خدمة نسخ احتياطي للصور، تحتاج تمييزها عن خدمات رفع ملفات القضية" }
  ],

  usbLog: {
    device: {
      name: "Kingston DataTraveler 64GB",
      serial: "USB-KNG-4472",
      connected: "26/04/2026 - 11:10 PM",
      disconnected: "26/04/2026 - 11:29 PM",
      user: "Mohammad",
      driveLetter: "E:\\"
    },
    copiedFiles: [
      { name: "compressed_clients.zip", time: "26/04/2026 - 11:24 PM", size: "7.1 MB", important: true }
    ],
    accessedFiles: [
      { name: "compressed_clients.zip", time: "26/04/2026 - 11:24 PM" }
    ],
    previousDevices: [
      { name: "SanDisk Ultra 16GB", serial: "USB-SND-1120", connected: "18/04/2026 - 04:05 PM", disconnected: "18/04/2026 - 04:18 PM", note: "استخدم لنقل صور شخصية قبل الفترة محل التحقيق" },
      { name: "Logitech USB Receiver", serial: "USB-LOG-0091", connected: "26/04/2026 - 08:02 AM", disconnected: "لم يتم الفصل", note: "مستقبل لوحة مفاتيح/فأرة وليس وحدة تخزين" }
    ]
  },

  networkLogs: [
    { protocol: "TCP", local: "192.168.1.10:50422", remote: "172.217.18.14:443", state: "ESTABLISHED", process: "chrome.exe", important: false },
    { protocol: "TCP", local: "192.168.1.10:50425", remote: "162.125.6.1:443", state: "ESTABLISHED", process: "Dropbox.exe", important: true },
    { protocol: "TCP", local: "192.168.1.10:50431", remote: "185.199.108.133:443", state: "ESTABLISHED", process: "chrome.exe", important: false },
    { protocol: "TCP", local: "192.168.1.10:50440", remote: "23.227.38.32:443", state: "ESTABLISHED", process: "chrome.exe", important: true },
    { protocol: "TCP", local: "192.168.1.10:50446", remote: "13.107.42.14:443", state: "ESTABLISHED", process: "Teams.exe", important: false },
    { protocol: "TCP", local: "192.168.1.10:50452", remote: "20.190.160.12:443", state: "ESTABLISHED", process: "OneDrive.exe", important: false }
  ],

  networkCommands: {
    "help": {
      description: "عرض الأوامر المتاحة داخل المحاكاة",
      output: [
        "Available commands:",
        "  ipconfig",
        "  ipconfig -?",
        "  netstat -ano",
        "  netstat -a",
        "  netstat -o",
        "  netstat -r",
        "  netstat -a -o",
        "  netstat -p tcp",
        "  net session",
        "  ipconfig /all",
        "  arp -a",
        "  route print",
        "  nslookup dropbox.com",
        "  nslookup wetransfer.com",
        "  tracert 162.125.6.1",
        "  ping 162.125.6.1",
        "  tasklist /fi \"imagename eq dropbox.exe\""
      ]
    },
    "ipconfig": {
      description: "أول أمر لفحص حالة الشبكة وعنوان IP والبوابة الافتراضية",
      output: [
        "Windows IP Configuration",
        "",
        "Wireless LAN adapter Wi-Fi:",
        "   IPv4 Address. . . . . . . . . . . : 192.168.1.10",
        "   Subnet Mask . . . . . . . . . . . : 255.255.255.0",
        "   Default Gateway . . . . . . . . . : 192.168.1.1"
      ]
    },
    "ipconfig -?": {
      description: "عرض خيارات أمر ipconfig كما يوضح الكتاب أن الأوامر يمكن توسيعها بخيارات",
      output: [
        "USAGE:",
        "    ipconfig [/all] [/release] [/renew] [/flushdns] [/displaydns]",
        "",
        "Examples:",
        "    ipconfig",
        "    ipconfig /all",
        "    ipconfig /displaydns"
      ]
    },
    "ipconfig /all": {
      description: "عرض إعدادات الشبكة المحلية للجهاز",
      output: [
        "Windows IP Configuration",
        "Host Name . . . . . . . . . . . . : MOHAMMAD-LAPTOP",
        "Primary Dns Suffix  . . . . . . . :",
        "Node Type . . . . . . . . . . . . : Hybrid",
        "",
        "Wireless LAN adapter Wi-Fi:",
        "   Connection-specific DNS Suffix  . : home",
        "   Description . . . . . . . . . . . : Intel(R) Wi-Fi 6 AX201",
        "   Physical Address. . . . . . . . . : 4C-79-6E-22-8A-10",
        "   DHCP Enabled. . . . . . . . . . . : Yes",
        "   IPv4 Address. . . . . . . . . . . : 192.168.1.10",
        "   Subnet Mask . . . . . . . . . . . : 255.255.255.0",
        "   Default Gateway . . . . . . . . . : 192.168.1.1",
        "   DNS Servers . . . . . . . . . . . : 8.8.8.8"
      ]
    },
    "netstat -a": {
      description: "عرض كل اتصالات TCP الفعالة مع أرقام المنافذ",
      output: [
        "Active Connections",
        "Proto  Local Address          Foreign Address        State",
        "TCP    192.168.1.10:50422     172.217.18.14:443      ESTABLISHED",
        "TCP    192.168.1.10:50425     162.125.6.1:443        ESTABLISHED",
        "TCP    192.168.1.10:50431     185.199.108.133:443    ESTABLISHED",
        "TCP    192.168.1.10:50446     13.107.42.14:443       ESTABLISHED"
      ]
    },
    "netstat -o": {
      description: "عرض رقم العملية PID لكل اتصال للمساعدة في ربط الاتصال بالبرنامج",
      output: [
        "Active Connections",
        "Proto  Local Address          Foreign Address        State          PID",
        "TCP    192.168.1.10:50422     172.217.18.14:443      ESTABLISHED    3920",
        "TCP    192.168.1.10:50425     162.125.6.1:443        ESTABLISHED    4812",
        "TCP    192.168.1.10:50431     185.199.108.133:443    ESTABLISHED    3920"
      ]
    },
    "netstat -r": {
      description: "عرض جدول التوجيه routing table كما يذكر الكتاب",
      output: [
        "Route Table",
        "IPv4 Route Table",
        "Network Destination        Netmask          Gateway       Interface",
        "0.0.0.0                    0.0.0.0          192.168.1.1   192.168.1.10",
        "192.168.1.0                255.255.255.0    On-link       192.168.1.10",
        "224.0.0.0                  240.0.0.0        On-link       192.168.1.10"
      ]
    },
    "netstat -a -o": {
      description: "دمج عرض الاتصالات الفعالة مع رقم العملية، وهو مفيد للتحقيق",
      output: [
        "Active Connections",
        "Proto  Local Address          Foreign Address        State          PID",
        "TCP    192.168.1.10:50422     172.217.18.14:443      ESTABLISHED    3920",
        "TCP    192.168.1.10:50425     162.125.6.1:443        ESTABLISHED    4812",
        "TCP    192.168.1.10:50440     23.227.38.32:443       ESTABLISHED    3920",
        "",
        "PID 4812 maps to Dropbox.exe in the process list"
      ]
    },
    "netstat -p tcp": {
      description: "عرض الاتصالات الخاصة ببروتوكول TCP فقط",
      output: [
        "Active Connections filtered by protocol: TCP",
        "TCP    192.168.1.10:50422     172.217.18.14:443      ESTABLISHED",
        "TCP    192.168.1.10:50425     162.125.6.1:443        ESTABLISHED",
        "TCP    192.168.1.10:50431     185.199.108.133:443    ESTABLISHED"
      ]
    },
    "net session": {
      description: "فحص الجلسات الشبكية النشطة، ويحتاج عادة إلى صلاحيات مدير",
      output: [
        "Computer               User name            Client Type       Opens   Idle time",
        "-------------------------------------------------------------------------------",
        "\\\\192.168.1.35        Mohammad             Windows 11        0       00:03:12",
        "",
        "Note: this command may require administrator privileges."
      ]
    },
    "arp -a": {
      description: "عرض الأجهزة المحلية التي تواصل معها الجهاز",
      output: [
        "Interface: 192.168.1.10 --- 0x8",
        "  Internet Address      Physical Address      Type",
        "  192.168.1.1           80-a1-d7-44-10-01     dynamic",
        "  192.168.1.22          34-2e-b7-91-20-ac     dynamic",
        "  192.168.1.35          9c-b6-d0-52-77-11     dynamic"
      ]
    },
    "route print": {
      description: "عرض جدول التوجيه",
      output: [
        "IPv4 Route Table",
        "Network Destination        Netmask          Gateway       Interface  Metric",
        "0.0.0.0                    0.0.0.0          192.168.1.1   192.168.1.10     35",
        "127.0.0.0                  255.0.0.0        On-link       127.0.0.1       331",
        "192.168.1.0                255.255.255.0    On-link       192.168.1.10    291"
      ]
    },
    "nslookup dropbox.com": {
      description: "فحص اسم نطاق خدمة Dropbox",
      output: [
        "Server:  dns.google",
        "Address: 8.8.8.8",
        "",
        "Non-authoritative answer:",
        "Name:    dropbox.com",
        "Addresses: 162.125.6.1",
        "           2620:100:601b:1::a27d:801"
      ]
    },
    "nslookup wetransfer.com": {
      description: "فحص اسم نطاق خدمة WeTransfer",
      output: [
        "Server:  dns.google",
        "Address: 8.8.8.8",
        "",
        "Non-authoritative answer:",
        "Name:    wetransfer.com",
        "Addresses: 185.199.108.133",
        "           185.199.109.133"
      ]
    },
    "tracert 162.125.6.1": {
      description: "تتبع المسار إلى عنوان Dropbox الظاهر في netstat",
      output: [
        "Tracing route to 162.125.6.1 over a maximum of 30 hops",
        "  1    <1 ms    <1 ms    <1 ms  192.168.1.1",
        "  2     8 ms     7 ms     8 ms  isp-gateway.example",
        "  3    18 ms    19 ms    18 ms  backbone.example",
        "  4    31 ms    30 ms    32 ms  162.125.6.1",
        "Trace complete."
      ]
    },
    "ping 162.125.6.1": {
      description: "اختبار وصول إلى عنوان Dropbox",
      output: [
        "Pinging 162.125.6.1 with 32 bytes of data:",
        "Reply from 162.125.6.1: bytes=32 time=31ms TTL=54",
        "Reply from 162.125.6.1: bytes=32 time=29ms TTL=54",
        "Reply from 162.125.6.1: bytes=32 time=30ms TTL=54",
        "Ping statistics for 162.125.6.1: Sent = 3, Received = 3, Lost = 0"
      ]
    },
    "tasklist /fi \"imagename eq dropbox.exe\"": {
      description: "فحص وجود عملية Dropbox على الجهاز",
      output: [
        "Image Name                     PID Session Name        Mem Usage",
        "========================= ======== ================ ===========",
        "Dropbox.exe                   4812 Console             94,380 K"
      ]
    }
  },

  recoveredFiles: [
    {
      name: "deleted_clients_2025.xlsx",
      deletedDate: "27/04/2026 - 12:12 AM",
      status: "Successfully Recovered",
      originalPath: "C:\\Users\\Mohammad\\Documents\\Clients_2025\\",
      important: true,
      content: "Client Name | Account Number | Investment Value | Notes\nAhmed Al-Farsi | ACC-10291 | 450,000 SAR | Premium Client\nSara Al-Masri | ACC-10292 | 280,000 SAR | Regular\nKhalid Nasser | ACC-10293 | 710,000 SAR | VIP\n... (977 more records)"
    },
    {
      name: "upload_confirmation.txt",
      deletedDate: "27/04/2026 - 12:18 AM",
      status: "Partially Recovered",
      originalPath: "C:\\Users\\Mohammad\\Downloads\\",
      important: true,
      content: "تأكيد رفع: compressed_clients.zip\nتم الرفع بنجاح\nالوجهة: consultant.office2026@gmail.com"
    },
    {
      name: "shopping_list.txt",
      deletedDate: "20/04/2026 - 10:00 AM",
      status: "Successfully Recovered",
      originalPath: "C:\\Users\\Mohammad\\Desktop\\",
      important: false,
      content: "قائمة التسوق:\n- حليب\n- خبز\n- خضروات"
    },
    {
      name: "meeting_recording_notes.txt",
      deletedDate: "26/04/2026 - 08:35 PM",
      status: "Partially Recovered",
      originalPath: "C:\\Users\\Mohammad\\Documents\\Meetings\\",
      important: false,
      content: "ملاحظات اجتماع داخلي عامة حول تحسين خدمة العملاء. لا تظهر فيها أسماء ملفات القضية."
    }
  ],

  mobileEvidence: {
    contact: "Rami Consultant",
    date: "26/04/2026",
    messages: [
      { sender: "Rami", time: "08:45 PM", text: "هل الملفات جاهزة؟", important: true },
      { sender: "Mohammad", time: "08:47 PM", text: "نعم، سأرسلها الليلة بعد أن أنسخها.", important: true },
      { sender: "Rami", time: "08:48 PM", text: "تأكد أن لا يظهر اسم الشركة.", important: true },
      { sender: "Mohammad", time: "08:50 PM", text: "سأضغطها وأرسلها من بريدي الشخصي.", important: true },
      { sender: "Rami", time: "08:51 PM", text: "ممتاز. سنكون بانتظارك.", important: false },
      { sender: "Mohammad", time: "09:00 PM", text: "سيكون الأمر جاهزاً بحلول منتصف الليل.", important: true }
    ]
  },

  timeline: [
    { date: "23/04/2026", event: "تقديم طلب الاستقالة", type: "normal" },
    { date: "24/04/2026", event: "استلام تأكيد قبول الاستقالة", type: "normal" },
    { date: "24/04/2026", event: "فتح ملف client_database.xlsx وتعديله", type: "suspicious" },
    { date: "25/04/2026", event: "إنشاء .clients_backup.zip في الملفات المخفية", type: "suspicious" },
    { date: "25/04/2026", event: "استقبال رسالة من consultant.office2026", type: "suspicious" },
    { date: "26/04/2026", event: "تعديل ملفات العملاء والتقارير المالية", type: "suspicious" },
    { date: "26/04/2026", event: "إنشاء compressed_clients.zip", type: "suspicious" },
    { date: "26/04/2026", event: "محادثة مع Rami Consultant عبر الهاتف", type: "suspicious" },
    { date: "26/04/2026", event: "توصيل USB وحفظ الملفات عليه", type: "suspicious" },
    { date: "26/04/2026", event: "إرسال الملفات بالبريد الإلكتروني الشخصي", type: "suspicious" },
    { date: "27/04/2026", event: "حذف الملفات والبحث عن طريقة محو الأثر", type: "suspicious" },
    { date: "28/04/2026", event: "آخر يوم عمل للموظف", type: "normal" },
    { date: "10/05/2026", event: "تقديم الشكوى الرسمية من الشركة", type: "action" }
  ]
};


