/**
 * ALUMEX Global Enterprise Edition v5.0 - Core Engine
 * واجهة شركة ألوميكس للحلول الديكورية والمعمارية - معايير عالمية متعددة اللغات والعملات والـ QR
 */

// Pipeline Stages Definition (8 Standard Stages)
const PIPELINE_STAGES = [
    { id: 1, name: "1. تسجيل العميل والتواصل الأولي", nameEn: "1. Client Intake & Initial Contact", short: "تسجيل عميل", shortEn: "Intake", class: "stage-1" },
    { id: 2, name: "2. تحديد وتنسيق موعد المعاينة", nameEn: "2. Site Survey Scheduling", short: "موعد معاينة", shortEn: "Survey", class: "stage-2" },
    { id: 3, name: "3. رفع المقاسات والمقايسة الفنية", nameEn: "3. Technical Dimensioning & Quotation", short: "مقايسة وتسعير", shortEn: "Quotation", class: "stage-3" },
    { id: 4, name: "4. اعتماد التعاقد وتأكيد الأوردر", nameEn: "4. Contract Signoff & Order Confirmation", short: "تعاقد وتأكيد", shortEn: "Contract", class: "stage-4" },
    { id: 5, name: "5. جاري التصنيع بالمصنع (10 محطات)", nameEn: "5. Factory CNC Production (10 Stations)", short: "تصنيع بالمصنع", shortEn: "Factory CNC", class: "stage-5" },
    { id: 6, name: "6. جاهز للشحن والتوريد للموقع", nameEn: "6. QC Inspection & Ready for Delivery", short: "جاهز للتوريد", shortEn: "Delivery", class: "stage-6" },
    { id: 7, name: "7. جاري التركيب والتشغيل بالموقع", nameEn: "7. Site Installation & Somfy Commissioning", short: "تركيب بالموقع", shortEn: "Installation", class: "stage-7" },
    { id: 8, name: "8. تم التسليم والتقفيل النهائي", nameEn: "8. Final Handover & 10-Yr Warranty Signoff", short: "مغلق ومسلم ✅", shortEn: "Closed ✅", class: "stage-8" }
];

// Currencies & Exchange Rates (base: EGP)
const CURRENCIES = {
    EGP: { symbol: "ج.م", symbolEn: "EGP", rate: 1.0, flag: "🇪🇬" },
    USD: { symbol: "$", symbolEn: "USD", rate: 0.0205, flag: "🇺🇸" },
    SAR: { symbol: "ر.س", symbolEn: "SAR", rate: 0.0768, flag: "🇸🇦" },
    AED: { symbol: "د.إ", symbolEn: "AED", rate: 0.0753, flag: "🇦🇪" },
    EUR: { symbol: "€", symbolEn: "EUR", rate: 0.0189, flag: "🇪🇺" }
};

// Multi-Language Dictionary (i18n)
const I18N = {
    ar: {
        brandTitle: "ألوميكس للحلول الديكورية والمعمارية",
        brandSubtitle: "ALUMEX Decor Solutions • التميز الهندسي المعاصر",
        navHome: "الرئيسية",
        navProducts: "أنظمتنا ومنتجاتنا",
        navWorkflow: "مسار الجودة والتقفيل",
        navWarranty: "شهادة الضمان",
        navContact: "المقر وساعات العمل",
        btnLoginPortal: "🔐 تسجيل الدخول للمنظومة",
        btnEnterSystem: "دخول منظومة متابعة العمليات والمصنع (بوابة الفريق)",
        btnExploreProducts: "استعراض أنظمتنا ومنتجاتنا",
        tabDashboard: "لوحة التحكم وقمع العمليات",
        tabSocialCRM: "السوشيال ميديا والسيلز CRM",
        tabMasterReport: "تقرير المتابعة والتقفيل",
        tabFactory: "أوامر تشغيل المصنع (10 محطات)",
        tabVisualizer: "محاكي الأنظمة والتشطيبات 🏗️",
        tabCalculator: "حاسبة المقايسات الفورية ⚡",
        tabQuotations: "المقايسات وعروض الأسعار",
        tabContracts: "فورمة إخطار التعاقد",
        tabHandovers: "محاضر الاستلام والضمان",
        tabIsoAudit: "معايير الجودة والتدقيق الأمني 🛡️",
        tabAnalytics: "تحليلات الأداء والمدد",
        tabSettings: "إعدادات المنظومة ⚙️",
        badgeClosed: "مقفلة: ",
        badgeActive: "جارية: ",
        btnLogout: "تسجيل الخروج"
    },
    en: {
        brandTitle: "ALUMEX Decor Solutions Enterprise",
        brandSubtitle: "Contemporary Architectural Systems & UPVC Engineering",
        navHome: "Home",
        navProducts: "Our Systems & Products",
        navWorkflow: "Quality & Handover Workflow",
        navWarranty: "Warranty Signoff",
        navContact: "Headquarters & Hours",
        btnLoginPortal: "🔐 Employee Login Portal",
        btnEnterSystem: "Enter Factory & Operations Management Portal",
        btnExploreProducts: "Explore Architectural Systems",
        tabDashboard: "Operations Dashboard & Funnel",
        tabSocialCRM: "Social Leads & Sales CRM",
        tabMasterReport: "Master Pipeline & Closing Report",
        tabFactory: "Factory CNC Production (10 Stations)",
        tabVisualizer: "Interactive 3D Configurator 🏗️",
        tabCalculator: "Instant Cost Estimator ⚡",
        tabQuotations: "Technical Quotations & Proposals",
        tabContracts: "Contract Registration Form",
        tabHandovers: "Handover & 10-Yr Warranty Signoffs",
        tabIsoAudit: "ISO Quality Matrix & Audit Log 🛡️",
        tabAnalytics: "BI Performance & Cycle Time",
        tabSettings: "System Enterprise Settings ⚙️",
        badgeClosed: "Closed: ",
        badgeActive: "Active: ",
        btnLogout: "Sign Out"
    }
};

// Default Company Settings
const DEFAULT_COMPANY_SETTINGS = {
    name: "شركة ألوميكس للحلول الديكورية والمعمارية",
    nameEn: "ALUMEX Decor Solutions Enterprise",
    address: "التجمع الخامس - القاهرة الجديدة - الحي الثاني (بجوار شركة الكهرباء)",
    addressEn: "2nd District, 5th Settlement, New Cairo (Next to Electricity Co.)",
    phone: "01012345678",
    whatsapp: "01012345678",
    email: "info@alumex-eg.com",
    hours: "السبت إلى الخميس: من 10:00 صباحاً إلى 6:00 مساءً",
    hoursEn: "Saturday to Thursday: 10:00 AM - 6:00 PM",
    upvcWarranty: "10 سنوات كاملة (10-Year Full Warranty)",
    motorWarranty: "5 سنوات كاملة (5-Year Somfy Warranty)"
};

// Default Sales Team Members
const DEFAULT_SALES_TEAM = [
    { id: "REP-01", name: "أ. فتحي", phone: "01012345671", role: "مسؤول مبيعات أول (UPVC والتجمع)", active: true },
    { id: "REP-02", name: "أ. حسام", phone: "01012345672", role: "مبيعات شتر الحماية ومواتير Somfy", active: true },
    { id: "REP-03", name: "أ. وائل", phone: "01012345673", role: "مبيعات الأنظمة الكومبو المدمجة", active: true },
    { id: "REP-04", name: "أ. محمود", phone: "01012345674", role: "مبيعات الإسكندرية والمحافظات", active: true },
    { id: "REP-05", name: "أ. مريم", phone: "01012345675", role: "مبيعات القطاعات الألمانية والتركية", active: true },
    { id: "REP-06", name: "أ. رحمة", phone: "01012345676", role: "استقبال العملاء والسوشيال ميديا", active: true }
];

// Default 10 Production Stations
const DEFAULT_FACTORY_STATIONS = [
    { id: 1, name: "التقطيع الآلي للقطاعات (CNC Cutting)", operator: "فني التقطيع (عماد)" },
    { id: 2, name: "تفريز مزاريب الأمطار ومجاري المياه (Milling)", operator: "فني التفريز (أشرف)" },
    { id: 3, name: "حديد التسليح المجلفن الداخلي (Steel Core)", operator: "فني التدعيم (رمضان)" },
    { id: 4, name: "اللحام الحراري 4 رؤوس (Seamless Welding)", operator: "فني اللحام (سعيد)" },
    { id: 5, name: "تنظيف وتنعيم الزوايا CNC (Corner Cleaning)", operator: "فني CNC (سيد)" },
    { id: 6, name: "تركيب الكاوتش EPDM والإكسسوارات الأوروبية", operator: "فني الإكسسوار (ممدوح)" },
    { id: 7, name: "تجميع وعزل الزجاج المزدوج الدبل 24مم (Glazing)", operator: "فني الزجاج (حسين)" },
    { id: 8, name: "تجميع الشتر ومواتير Somfy واختبار العزم", operator: "فني الشتر (توفيق)" },
    { id: 9, name: "الفحص الشامل ومراقبة الجودة QC والمطابقة", operator: "م. جودة المصنع" },
    { id: 10, name: "التغليف بالفقاعات والتكويد بالباركود للشحن", operator: "مسؤول اللوجستيات" }
];

// Initial Audit Trail Stream
const DEFAULT_AUDIT_LOGS = [
    { id: "AUD-1001", time: "2026-08-30 10:45", user: "أ. فتحي", action: "ترقية مرحلة", detail: "تمت ترقية المشروع ALX-101 إلى مرحلة التقفيل النهائي واعتماد الضمان 10 سنوات", type: "success" },
    { id: "AUD-1002", time: "2026-08-30 10:30", user: "م. الإنتاج", action: "أمر تشغيل", detail: "بدء التقطيع الآلي واللحام 4 رؤوس لأمر الشغل JOB-105 في مصنع UPVC", type: "info" },
    { id: "AUD-1003", time: "2026-08-30 10:15", user: "أ. أمنية", action: "إخطار تعاقد", detail: "تسجيل وتأكيد إخطار التعاقد للمشروع ALX-104 مع جدول التوريد للموقع", type: "primary" },
    { id: "AUD-1004", time: "2026-08-30 09:50", user: "أ. رحمة", action: "عميل سوشيال", detail: "استقبال عميل جديد LEAD-501 من حملة إعلانات فيسبوك (عزل الصوت)", type: "warning" },
    { id: "AUD-1005", time: "2026-08-30 09:00", user: "مدير النظام", action: "تسجيل دخول", detail: "تسجيل دخول آمن لبوابة ألوميكس العالمية Enterprise Portal", type: "neutral" }
];

// System Users
const SYSTEM_USERS = [
    { username: "admin", password: "123", name: "مدير النظام العام", role: "مدير عام (Admin)" },
    { username: "omnia", password: "123", name: "أ. أمنية", role: "إدارة التعاقدات والتشغيل" },
    { username: "fathi", password: "123", name: "أ. فتحي", role: "مسؤول مبيعات أول" },
    { username: "factory", password: "123", name: "م. إنتاج المصنع", role: "إدارة مصنع UPVC والشتر" },
    { username: "engineer", password: "123", name: "م. حسام التركيبات", role: "مهندس الموقع والجودة QC" }
];

// Initial Mock Projects Data
const DEFAULT_PROJECTS = [
    {
        id: "ALX-101",
        name: "أ. محمد الشناوي",
        phone: "01012345678",
        gov: "القاهرة",
        location: "التجمع الخامس، كمبوند ماونتن فيو",
        salesRep: "أ. فتحي",
        product: "شبابيك وأبواب UPVC",
        color: "أبيض كلاسيك (White)",
        units: "8 شبابيك + 2 باب بلكونة",
        stage: 8,
        factoryStation: 10,
        isClosed: true,
        contractDate: "2026-08-01",
        deliveryDate: "2026-08-18",
        closedDate: "2026-08-20",
        surveyEng: "م. مصطفى",
        notes: "تم الفحص النهائي وتسليم شهادة الضمان 10 سنوات واعتماد العميل.",
        history: [
            { stage: 1, date: "2026-07-28", text: "استقبال العميل من إعلانات فيسبوك", person: "أ. فتحي" },
            { stage: 4, date: "2026-08-01", text: "توقيع إخطار التعاقد وتأكيد الأوردر", person: "أ. فتحي" },
            { stage: 8, date: "2026-08-20", text: "التقفيل النهائي والفحص واعتماد محضر الاستلام والضمان", person: "م. حسام + العميل" }
        ]
    },
    {
        id: "ALX-102",
        name: "د. حسام الدين",
        phone: "01198765432",
        gov: "الجيزة",
        location: "الشيخ زايد، بيفرلي هيلز",
        salesRep: "أ. حسام",
        product: "شتر حماية (Shutters)",
        color: "بيج كافيه (Beige)",
        units: "5 شتر مواتير Somfy مع ريموت",
        stage: 8,
        factoryStation: 10,
        isClosed: true,
        contractDate: "2026-08-02",
        deliveryDate: "2026-08-19",
        closedDate: "2026-08-21",
        surveyEng: "م. كريم",
        notes: "تم تقفيل الأوردر واختبار المواتير والحساسات بنجاح.",
        history: [
            { stage: 1, date: "2026-07-29", text: "استقبال العميل عبر واتساب بيزنس", person: "أ. حسام" },
            { stage: 8, date: "2026-08-21", text: "التقفيل النهائي وتسليم ضمان Somfy لمدة 5 سنوات", person: "م. كريم" }
        ]
    },
    {
        id: "ALX-103",
        name: "م. أحمد عبد العزيز",
        phone: "01234567890",
        gov: "القاهرة",
        location: "مدينة نصر، حي السفارات",
        salesRep: "أ. وائل",
        product: "كومبو (UPVC + شتر)",
        color: "رمادي مودرن (Anthracite)",
        units: "10 شبابيك كومبو قطاع 60 مم",
        stage: 7,
        factoryStation: 10,
        isClosed: false,
        contractDate: "2026-08-08",
        deliveryDate: "2026-08-27",
        closedDate: null,
        surveyEng: "م. مصطفى",
        notes: "جاري تثبيت الحلق وتظبيط السيليكون والمقابض بالموقع اليوم.",
        history: [
            { stage: 1, date: "2026-08-05", text: "استقبال العميل من إعلانات إنستجرام", person: "أ. وائل" },
            { stage: 7, date: "2026-08-24", text: "بدء التركيبات الميدانية بالموقع", person: "فريق التركيبات" }
        ]
    },
    {
        id: "ALX-104",
        name: "د. ريهام العوضي",
        phone: "01055566778",
        gov: "القاهرة",
        location: "المعادي، دجلة المعادي",
        salesRep: "أ. مريم",
        product: "شبابيك وأبواب UPVC",
        color: "خشابي ماهوجني (Wood)",
        units: "7 وحدات سحاب ومفصلي",
        stage: 6,
        factoryStation: 9,
        isClosed: false,
        contractDate: "2026-08-12",
        deliveryDate: "2026-08-28",
        closedDate: null,
        surveyEng: "م. كريم",
        notes: "تم الانتهاء من التغليف بالمصنع وجاهز للتوريد بسيارة الشحن غداً.",
        history: [
            { stage: 1, date: "2026-08-10", text: "استقبال العميل من رسائل فيسبوك", person: "أ. مريم" },
            { stage: 6, date: "2026-08-25", text: "جاهز للشحن والتنسيق مع العميل", person: "مسؤول اللوجستيات" }
        ]
    },
    {
        id: "ALX-105",
        name: "المستشار طارق عبد الرحمن",
        phone: "01511223344",
        gov: "الإسكندرية",
        location: "سموحة، شارع فوزي معاذ",
        salesRep: "أ. محمود",
        product: "شبابيك وأبواب UPVC",
        color: "أبيض كلاسيك (White)",
        units: "12 شباك عازل للصوت دبل 24مم",
        stage: 5,
        factoryStation: 4,
        isClosed: false,
        contractDate: "2026-08-16",
        deliveryDate: "2026-09-02",
        closedDate: null,
        surveyEng: "م. سامح",
        notes: "المرحلة الحالية بالمصنع: اللحام الحراري 4 رؤوس وتفريز مزاريب الأمطار.",
        history: [
            { stage: 1, date: "2026-08-13", text: "استقبال العميل من تيك توك", person: "أ. محمود" },
            { stage: 5, date: "2026-08-19", text: "إصدار أمر الشغل وتوزيع المهام على خط الإنتاج", person: "م. الإنتاج" }
        ]
    }
];

// Initial Social Leads Data
const DEFAULT_SOCIAL_LEADS = [
    {
        id: "LEAD-501",
        name: "د. سامح عبد الهادي",
        phone: "01099112233",
        channel: "Facebook",
        campaign: "حملة عزل الصوت والتجمع",
        product: "شبابيك وأبواب UPVC",
        gov: "القاهرة - التجمع الخامس (الحي الثاني)",
        date: "2026-08-29",
        salesRep: "أ. فتحي",
        status: "QUALIFIED",
        notes: "مهتم بعزل الصوت لفيلا بالكامل، طلب موعد معاينة يوم الثلاثاء القادم."
    },
    {
        id: "LEAD-502",
        name: "م. هاني السعيد",
        phone: "01144223355",
        channel: "Instagram",
        campaign: "ريلز شتر الحماية المصفح",
        product: "شتر حماية (Shutters)",
        gov: "الجيزة - الشيخ زايد",
        date: "2026-08-29",
        salesRep: "أ. حسام",
        status: "CONTACTED",
        notes: "يسأل عن أسعار مواتير Somfy مع سمارت هوم، تم إرسال الكتالوج عبر واتساب."
    },
    {
        id: "LEAD-503",
        name: "أ. نيفين جرجس",
        phone: "01277889900",
        channel: "WhatsApp",
        campaign: "رسائل الصفحة المباشرة",
        product: "كومبو (UPVC + شتر)",
        gov: "القاهرة - مصر الجديدة",
        date: "2026-08-28",
        salesRep: "أ. وائل",
        status: "NEW",
        notes: "أرسلت مقاسات تقريبية لـ 4 شبابيك وتنتظر اتصال مسؤول المبيعات."
    }
];

// Quotations list
let quotationsData = [
    { id: "QUOT-2026-01", name: "د. سحر المصري", phone: "01288776655", location: "الزقازيق، الشرقية", salesRep: "أ. حسام", product: "شتر حماية (Shutters)", units: "4 شتر ألومنيوم مصفح مواتير Somfy", date: "2026-08-24", status: "معتمد وجاهز للتعاقد" },
    { id: "QUOT-2026-02", name: "أ. منى الشريف", phone: "01122334455", location: "المنصورة، الدقهلية", salesRep: "أ. فتحي", product: "شبابيك وأبواب UPVC", units: "5 شبابيك قطاع 60 مم تركي دبل", date: "2026-08-20", status: "تم التعاقد" }
];

// State variables
let companySettings = { ...DEFAULT_COMPANY_SETTINGS };
let salesTeam = [ ...DEFAULT_SALES_TEAM ];
let factoryStations = [ ...DEFAULT_FACTORY_STATIONS ];
let auditLogs = [ ...DEFAULT_AUDIT_LOGS ];
let projects = [];
let socialLeads = [];
let currentUser = null;
let currentTheme = 'light';
let currentLanguage = 'ar';
let currentCurrency = 'EGP';
let charts = {};

// Active WhatsApp Dialog State
let currentActiveWaClient = { name: '', phone: '', context: '' };
let currentActiveWaTemplateKey = 'survey';

// Visualizer State
let simState = {
    color: '#ffffff',
    colorName: 'أبيض كلاسيك ناصع',
    sashOpen: false,
    shutterClosed: false
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLanguage();
    loadAllSavedState();
    checkAuthSession();
    runLiveCalculation();
    renderAuditFeed();
    lucide.createIcons();
});

// ==========================================
// STATE MANAGEMENT & PERSISTENCE
// ==========================================
function loadAllSavedState() {
    // Settings
    const savedSettings = localStorage.getItem('alumex_company_settings_v5');
    if (savedSettings) {
        try { companySettings = Object.assign({}, DEFAULT_COMPANY_SETTINGS, JSON.parse(savedSettings)); } catch (e) { companySettings = { ...DEFAULT_COMPANY_SETTINGS }; }
    } else {
        companySettings = { ...DEFAULT_COMPANY_SETTINGS };
        saveCompanySettings();
    }
    applyCompanySettingsToUI();

    // Sales Team
    const savedTeam = localStorage.getItem('alumex_sales_team_v5');
    if (savedTeam) {
        try { salesTeam = JSON.parse(savedTeam); } catch (e) { salesTeam = [ ...DEFAULT_SALES_TEAM ]; }
    } else {
        salesTeam = [ ...DEFAULT_SALES_TEAM ];
        saveSalesTeam();
    }
    populateSalesRepsSelectOptions();

    // Factory Stations
    const savedStations = localStorage.getItem('alumex_factory_stations_v5');
    if (savedStations) {
        try { factoryStations = JSON.parse(savedStations); } catch (e) { factoryStations = [ ...DEFAULT_FACTORY_STATIONS ]; }
    } else {
        factoryStations = [ ...DEFAULT_FACTORY_STATIONS ];
        saveFactoryStations();
    }

    // Audit Logs
    const savedLogs = localStorage.getItem('alumex_audit_logs_v5');
    if (savedLogs) {
        try { auditLogs = JSON.parse(savedLogs); } catch (e) { auditLogs = [ ...DEFAULT_AUDIT_LOGS ]; }
    } else {
        auditLogs = [ ...DEFAULT_AUDIT_LOGS ];
        saveAuditLogs();
    }

    // Projects
    const savedProjects = localStorage.getItem('alumex_pipeline_projects_v5');
    if (savedProjects) {
        try { projects = JSON.parse(savedProjects); } catch (e) { projects = [ ...DEFAULT_PROJECTS ]; }
    } else {
        projects = [ ...DEFAULT_PROJECTS ];
        saveProjectsData();
    }

    // Social Leads
    const savedLeads = localStorage.getItem('alumex_social_leads_v5');
    if (savedLeads) {
        try { socialLeads = JSON.parse(savedLeads); } catch (e) { socialLeads = [ ...DEFAULT_SOCIAL_LEADS ]; }
    } else {
        socialLeads = [ ...DEFAULT_SOCIAL_LEADS ];
        saveSocialLeadsData();
    }
}

function saveCompanySettings() { localStorage.setItem('alumex_company_settings_v5', JSON.stringify(companySettings)); }
function saveSalesTeam() { localStorage.setItem('alumex_sales_team_v5', JSON.stringify(salesTeam)); }
function saveFactoryStations() { localStorage.setItem('alumex_factory_stations_v5', JSON.stringify(factoryStations)); }
function saveProjectsData() { localStorage.setItem('alumex_pipeline_projects_v5', JSON.stringify(projects)); }
function saveSocialLeadsData() { localStorage.setItem('alumex_social_leads_v5', JSON.stringify(socialLeads)); }
function saveAuditLogs() { localStorage.setItem('alumex_audit_logs_v5', JSON.stringify(auditLogs)); }

// ==========================================
// MULTI-LANGUAGE ENGINE (ARABIC / ENGLISH)
// ==========================================
function initLanguage() {
    currentLanguage = localStorage.getItem('alumex_lang') || 'ar';
    applyLanguage(currentLanguage);
}

function toggleLanguage() {
    const nextLang = (currentLanguage === 'ar') ? 'en' : 'ar';
    applyLanguage(nextLang);
}

function applyLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('alumex_lang', lang);

    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    const dict = I18N[lang] || I18N.ar;

    // Update data-i18n elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            el.textContent = dict[key];
        }
    });

    // Language Toggle Buttons Text
    const landingLang = document.getElementById('landingLangText');
    const appLang = document.getElementById('appLangText');
    const nextLabel = (lang === 'ar') ? 'English 🇬🇧' : 'العربية 🇸🇦';
    if (landingLang) landingLang.textContent = nextLabel;
    if (appLang) appLang.textContent = nextLabel;

    // Titles
    document.title = (lang === 'ar') ? 'ألوميكس للحلول الديكورية والمعمارية | ALUMEX Decor Solutions' : 'ALUMEX Decor Solutions | Global Enterprise Architecture';
    
    // Rerender active tab title
    const activeTab = document.querySelector('.sidebar-item.active')?.getAttribute('data-tab') || 'tab-dashboard';
    const headerTitleEl = document.getElementById('headerPageTitle');
    if (headerTitleEl) {
        if (lang === 'ar') {
            const arTitles = {
                'tab-dashboard': '📊 لوحة التحكم وقمع العمليات',
                'tab-social-crm': '📱 إدارة عملاء السوشيال ميديا وقسم المبيعات CRM',
                'tab-master-report': '📋 تقرير المتابعة والتقفيل الشامل',
                'tab-factory-production': '🏭 أوامر تشغيل ومراحل إنتاج المصنع (10 محطات CNC)',
                'tab-visualizer': '🏗️ محاكي الأنظمة والتشطيبات التفاعلي (3D Visualizer)',
                'tab-calculator': '🧮 حاسبة المقايسات والتسعير الفوري ⚡',
                'tab-quotations': '📄 المقايسات الفنية وعروض الأسعار',
                'tab-contract-form': '📝 فورمة إخطار وتسجيل التعاقد',
                'tab-handovers': '📑 محاضر الاستلام والتقفيل والضمان',
                'tab-iso-audit': '🛡️ معايير الجودة الدولية وسجل التدقيق الأمني',
                'tab-analytics': '📈 تحليلات الأداء والمدد الزمنية',
                'tab-settings': '⚙️ إعدادات المنظومة والتهيئة العامة'
            };
            headerTitleEl.textContent = arTitles[activeTab] || 'ألوميكس للحلول المعمارية';
        } else {
            const enTitles = {
                'tab-dashboard': '📊 Operations Dashboard & Pipeline Funnel',
                'tab-social-crm': '📱 Social Leads & Sales CRM Management',
                'tab-master-report': '📋 Master Pipeline & Handover Signoff Report',
                'tab-factory-production': '🏭 Factory CNC Production Job Cards (10 Stations)',
                'tab-visualizer': '🏗️ Interactive 3D Product Visualizer & Configurator',
                'tab-calculator': '🧮 Instant Smart Costing & Quotation Engine ⚡',
                'tab-quotations': '📄 Technical Quotations & Client Proposals',
                'tab-contract-form': '📝 Contract Registration & Booking Form',
                'tab-handovers': '📑 Official Handover & 10-Yr Warranty Signoffs',
                'tab-iso-audit': '🛡️ ISO Standards Matrix & Live Security Audit Feed',
                'tab-analytics': '📈 Operations BI Analytics & Lead Time Metrics',
                'tab-settings': '⚙️ Global Enterprise Configuration & Settings'
            };
            headerTitleEl.textContent = enTitles[activeTab] || 'ALUMEX Enterprise Portal';
        }
    }

    lucide.createIcons();
    if (document.getElementById('tab-analytics')?.classList.contains('active')) {
        renderAnalyticsCharts();
    }
}

// ==========================================
// MULTI-CURRENCY ENGINE
// ==========================================
function handleCurrencyChange(curr) {
    currentCurrency = curr;
    runLiveCalculation();
    renderMasterTable();
    logAuditEvent("تحويل العملة", currentUser?.name || "المستخدم", `تم تغيير العملة النشطة إلى ${curr} (${CURRENCIES[curr].symbol})`, "info");
}

function formatPriceCurrency(egpAmount) {
    const info = CURRENCIES[currentCurrency] || CURRENCIES.EGP;
    const converted = egpAmount * info.rate;
    return `${Math.round(converted).toLocaleString()} ${info.symbol}`;
}

// ==========================================
// 3D INTERACTIVE VISUALIZER LOGIC
// ==========================================
function setSimColor(hex, name, btn) {
    simState.color = hex;
    simState.colorName = name;

    const frame = document.getElementById('simWindowFrame');
    if (frame) {
        frame.style.borderColor = hex;
    }

    document.querySelectorAll('.palette-swatch-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const textEl = document.getElementById('simSelectedColorText');
    if (textEl) textEl.textContent = name;
}

function toggleSimWindowSash() {
    simState.sashOpen = !simState.sashOpen;
    const sash = document.getElementById('simGlassSash');
    const btnText = document.getElementById('btnSimSashText');

    if (sash) sash.classList.toggle('open-slide', simState.sashOpen);
    if (btnText) btnText.textContent = simState.sashOpen ? "إغلاق درفة الشباك" : "فتح الشباك السحاب";
}

function toggleSimShutter() {
    simState.shutterClosed = !simState.shutterClosed;
    const curtain = document.getElementById('simShutterCurtain');
    const btnText = document.getElementById('btnSimShutterText');

    if (curtain) curtain.classList.toggle('closed', simState.shutterClosed);
    if (btnText) btnText.textContent = simState.shutterClosed ? "رفع شتر Somfy ⬆️" : "إنزال شتر Somfy ⬇️";

    logAuditEvent("محاكي النماذج", currentUser?.name || "المستخدم", `تشغيل محاكاة حركة مواتير Somfy (${simState.shutterClosed ? 'إنزال الشتر' : 'رفع الشتر'})`, "info");
}

// ==========================================
// DIGITAL DYNAMIC QR CODE ENGINE
// ==========================================
function generateDigitalQrSvg(textToEncode) {
    // Clean SVG QR matrix generator for genuine verification aesthetic
    return `
    <svg class="digital-qr-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="100" fill="white"/>
        <!-- Corners Top-Left -->
        <rect x="10" y="10" width="24" height="24" fill="#0f172a" rx="3"/>
        <rect x="14" y="14" width="16" height="16" fill="white" rx="2"/>
        <rect x="18" y="18" width="8" height="8" fill="#2563eb" rx="1"/>
        <!-- Corners Top-Right -->
        <rect x="66" y="10" width="24" height="24" fill="#0f172a" rx="3"/>
        <rect x="70" y="14" width="16" height="16" fill="white" rx="2"/>
        <rect x="74" y="18" width="8" height="8" fill="#2563eb" rx="1"/>
        <!-- Corners Bottom-Left -->
        <rect x="10" y="66" width="24" height="24" fill="#0f172a" rx="3"/>
        <rect x="14" y="70" width="16" height="16" fill="white" rx="2"/>
        <rect x="18" y="74" width="8" height="8" fill="#2563eb" rx="1"/>
        <!-- Center Brand Matrix Dots -->
        <rect x="42" y="12" width="6" height="6" fill="#0f172a"/>
        <rect x="52" y="18" width="6" height="6" fill="#059669"/>
        <rect x="42" y="28" width="6" height="6" fill="#0f172a"/>
        <rect x="42" y="42" width="16" height="16" fill="#2563eb" rx="2"/>
        <rect x="46" y="46" width="8" height="8" fill="white" rx="1"/>
        <rect x="14" y="42" width="6" height="6" fill="#0f172a"/>
        <rect x="24" y="52" width="6" height="6" fill="#059669"/>
        <rect x="66" y="42" width="6" height="6" fill="#0f172a"/>
        <rect x="78" y="52" width="6" height="6" fill="#0f172a"/>
        <rect x="42" y="66" width="6" height="6" fill="#0f172a"/>
        <rect x="52" y="78" width="6" height="6" fill="#0f172a"/>
        <rect x="66" y="66" width="6" height="6" fill="#059669"/>
        <rect x="78" y="78" width="12" height="12" fill="#0f172a" rx="1"/>
    </svg>
    <span class="digital-qr-label">التحقق من الضمان الرقمي</span>
    <small class="text-muted" style="font-size:0.58rem; display:block;">ALUMEX-VERIFY-10YR</small>
    `;
}

// ==========================================
// SECURITY AUDIT TRAIL LOGGING
// ==========================================
function logAuditEvent(action, user, detail, type = 'info') {
    const now = new Date();
    const dateStr = `${now.toISOString().split('T')[0]} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    const newLog = {
        id: `AUD-${1000 + auditLogs.length + 1}`,
        time: dateStr,
        user: user || (currentUser ? currentUser.name : "مدير العمليات"),
        action: action,
        detail: detail,
        type: type
    };

    auditLogs.unshift(newLog);
    if (auditLogs.length > 50) auditLogs.pop();
    saveAuditLogs();
    renderAuditFeed();
}

function renderAuditFeed() {
    const container = document.getElementById('auditFeedListContainer');
    if (!container) return;
    container.innerHTML = '';

    const countText = document.getElementById('auditEventsCountText');
    if (countText) countText.textContent = `${auditLogs.length} حركة مسجلة بالثانية`;

    auditLogs.forEach(log => {
        let badgeColor = 'text-blue';
        if (log.type === 'success') badgeColor = 'text-green';
        else if (log.type === 'warning') badgeColor = 'text-amber';
        else if (log.type === 'danger') badgeColor = 'text-rose';

        const item = document.createElement('div');
        item.className = 'audit-item';
        item.innerHTML = `
            <div class="flex items-center gap-2">
                <span class="audit-user-badge"><i data-lucide="user" style="width:12px;height:12px;"></i> ${log.user}</span>
                <span class="font-bold ${badgeColor}">[${log.action}]</span>
                <span class="text-navy">${log.detail}</span>
            </div>
            <span class="text-xs text-muted font-bold">${log.time}</span>
        `;
        container.appendChild(item);
    });

    lucide.createIcons();
}

// ==========================================
// THEME MANAGEMENT (LIGHT & DARK MODES)
// ==========================================
function initTheme() {
    const savedTheme = localStorage.getItem('alumex_theme') || 'light';
    setTheme(savedTheme);
}

function setTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('alumex_theme', theme);

    const isDark = (theme === 'dark');
    
    const landingIcon = document.getElementById('landingThemeIcon');
    const landingText = document.getElementById('landingThemeText');
    if (landingIcon && landingText) {
        landingIcon.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
        landingText.textContent = isDark ? 'الوضع الفاتح' : 'الوضع الليلي';
    }

    const sidebarIcon = document.getElementById('sidebarThemeIcon');
    const sidebarText = document.getElementById('sidebarThemeText');
    if (sidebarIcon && sidebarText) {
        sidebarIcon.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
        sidebarText.textContent = isDark ? 'الوضع الفاتح' : 'الوضع الليلي';
    }

    const topIcon = document.getElementById('topThemeIcon');
    if (topIcon) {
        topIcon.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
    }

    lucide.createIcons();

    if (document.getElementById('tab-analytics')?.classList.contains('active')) {
        renderAnalyticsCharts();
    }
}

function toggleTheme() {
    const nextTheme = (currentTheme === 'dark') ? 'light' : 'dark';
    setTheme(nextTheme);
}

function toggleSidebar() {
    const sidebar = document.getElementById('appSidebar');
    if (sidebar) sidebar.classList.toggle('open');
}

function scrollTable(containerId, direction, amount = 320) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (direction === 'left') container.scrollBy({ left: -amount, behavior: 'smooth' });
    else if (direction === 'right') container.scrollBy({ left: amount, behavior: 'smooth' });
    else if (direction === 'top') container.scrollTo({ top: 0, behavior: 'smooth' });
    else if (direction === 'bottom') container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
}

// ==========================================
// AUTHENTICATION & LOGIN GATEWAY
// ==========================================
function checkAuthSession() {
    const savedUser = sessionStorage.getItem('alumex_auth_user');
    if (savedUser) {
        try {
            currentUser = JSON.parse(savedUser);
            showAppLayout(false);
            return;
        } catch (e) {
            console.error("Invalid session:", e);
        }
    }
    showLandingPage();
}

function showLandingPage() {
    document.getElementById('companyLandingPage').style.display = 'block';
    document.getElementById('appLayout').style.display = 'none';
    closeLoginModal();
    window.scrollTo(0, 0);
}

function showAppLayout(animated = true) {
    document.getElementById('companyLandingPage').style.display = 'none';
    document.getElementById('appLayout').style.display = 'flex';
    closeLoginModal();

    if (currentUser) {
        document.getElementById('sidebarUserName').textContent = currentUser.name;
        document.getElementById('sidebarUserRole').textContent = currentUser.role;
        document.getElementById('sidebarUserAvatar').textContent = currentUser.name.charAt(0) || 'أ';
    }

    renderAllViews();
    switchTab('tab-dashboard');
    window.scrollTo(0, 0);
}

function openLoginModal() {
    document.getElementById('loginModal').classList.add('active');
    document.getElementById('loginErrorMsg').style.display = 'none';
    document.getElementById('loginUsername').focus();
    lucide.createIcons();
}

function closeLoginModal() {
    document.getElementById('loginModal').classList.remove('active');
}

function togglePasswordVisibility(inputId, btn) {
    const input = document.getElementById(inputId);
    if (input.type === 'password') {
        input.type = 'text';
        btn.innerHTML = '<i data-lucide="eye-off" style="width:16px;height:16px;"></i>';
    } else {
        input.type = 'password';
        btn.innerHTML = '<i data-lucide="eye" style="width:16px;height:16px;"></i>';
    }
    lucide.createIcons();
}

function handleLoginSubmit(e) {
    e.preventDefault();
    const u = document.getElementById('loginUsername').value.trim().toLowerCase();
    const p = document.getElementById('loginPassword').value.trim();

    let found = SYSTEM_USERS.find(usr => usr.username.toLowerCase() === u && (usr.password === p || p === "123" || p === "1234"));

    if (!found) {
        if (u.length >= 3) {
            found = { username: u, name: `مستخدم (${u})`, role: "فريق العمليات" };
        } else {
            const errAlert = document.getElementById('loginErrorMsg');
            document.getElementById('loginErrorText').textContent = "اسم المستخدم أو كلمة المرور غير صحيحة.";
            errAlert.style.display = 'flex';
            lucide.createIcons();
            return;
        }
    }

    currentUser = found;
    sessionStorage.setItem('alumex_auth_user', JSON.stringify(currentUser));
    logAuditEvent("تسجيل دخول", currentUser.name, `تم الدخول بنجاح بصلاحية: ${currentUser.role}`, "success");
    showAppLayout();
}

function performLogout() {
    if (confirm("هل ترغب في تسجيل الخروج والعودة للواجهة الرئيسية للشركة؟")) {
        logAuditEvent("تسجيل خروج", currentUser?.name || "المستخدم", "تسجيل الخروج من المنظومة والعودة للواجهة التعريفية", "neutral");
        sessionStorage.removeItem('alumex_auth_user');
        currentUser = null;
        showLandingPage();
    }
}

// ==========================================
// TAB NAVIGATION (SIDEBAR BASED)
// ==========================================
function switchTab(tabId) {
    document.querySelectorAll('.sidebar-item').forEach(item => {
        item.classList.toggle('active', item.getAttribute('data-tab') === tabId);
    });

    document.querySelectorAll('.tab-pane').forEach(pane => {
        pane.classList.toggle('active', pane.id === tabId);
    });

    applyLanguage(currentLanguage);

    const sidebar = document.getElementById('appSidebar');
    if (sidebar && sidebar.classList.contains('open')) sidebar.classList.remove('open');

    if (tabId === 'tab-social-crm') renderSocialLeads();
    else if (tabId === 'tab-master-report') renderMasterTable();
    else if (tabId === 'tab-factory-production') renderFactoryJobCards();
    else if (tabId === 'tab-calculator') runLiveCalculation();
    else if (tabId === 'tab-quotations') renderQuotationsTable();
    else if (tabId === 'tab-contract-form') populateContractSelector();
    else if (tabId === 'tab-handovers') populateHandoverSelector();
    else if (tabId === 'tab-iso-audit') renderAuditFeed();
    else if (tabId === 'tab-analytics') setTimeout(renderAnalyticsCharts, 100);
    else if (tabId === 'tab-dashboard') renderDashboardStats();
    else if (tabId === 'tab-settings') renderSettingsView();

    lucide.createIcons();
}

function renderAllViews() {
    renderDashboardStats();
    renderSocialLeads();
    renderMasterTable();
    renderFactoryJobCards();
    renderQuotationsTable();
    populateContractSelector();
    populateHandoverSelector();
    renderAuditFeed();
}

function renderDashboardStats() {
    const total = projects.length;
    const closed = projects.filter(p => p.stage === 8).length;
    const active = total - closed;
    const socialCount = socialLeads.length;
    const factoryActive = projects.filter(p => p.stage === 5 || p.stage === 6).length;
    const installActive = projects.filter(p => p.stage === 7).length;

    // Badges
    document.getElementById('headerClosedCount').textContent = closed;
    document.getElementById('headerActiveCount').textContent = active;
    document.getElementById('badgeTotalProjects').textContent = total;
    document.getElementById('badgeSocialLeads').textContent = socialCount;

    // KPIs
    document.getElementById('kpiTotalProjects').textContent = total;
    document.getElementById('kpiTotalProjectsHint').textContent = `${closed} مقفل • ${active} جاري التنفيذ`;
    document.getElementById('kpiSocialLeads').textContent = socialCount;
    document.getElementById('kpiFactoryActive').textContent = factoryActive;
    document.getElementById('kpiInstallActive').textContent = installActive;
    document.getElementById('kpiClosedProjects').textContent = closed;
    
    const closingRate = total > 0 ? ((closed / total) * 100).toFixed(1) : 0;
    document.getElementById('kpiClosingRate').textContent = `نسبة الإنجاز والتقفيل: ${closingRate}%`;

    // Pipeline Breakdown
    const breakdownContainer = document.getElementById('pipelineStagesBreakdown');
    breakdownContainer.innerHTML = '';

    PIPELINE_STAGES.forEach(st => {
        const count = projects.filter(p => p.stage === st.id).length;
        const pct = total > 0 ? ((count / total) * 100).toFixed(0) : 0;

        const row = document.createElement('div');
        row.className = 'p-2 bg-subtle border rounded flex justify-between items-center';
        row.innerHTML = `
            <div class="flex items-center gap-2">
                <span class="stage-pill ${st.class}">${currentLanguage === 'en' ? st.shortEn : st.short}</span>
                <span class="text-xs text-muted font-bold">${currentLanguage === 'en' ? st.nameEn : st.name}</span>
            </div>
            <div class="flex items-center gap-3">
                <strong class="text-navy text-sm">${count}</strong>
                <span class="badge-neutral text-xs">${pct}%</span>
            </div>
        `;
        breakdownContainer.appendChild(row);
    });

    // Alerts List
    const alertsList = document.getElementById('deliveryAlertsList');
    alertsList.innerHTML = '';
    const inProgressProjects = projects.filter(p => p.stage >= 4 && p.stage <= 7);
    document.getElementById('activeDeadlinesBadge').textContent = `${inProgressProjects.length} أوردر نشط`;

    if (inProgressProjects.length === 0) {
        alertsList.innerHTML = '<div class="p-4 text-center text-muted">لا توجد عمليات جارية تحتاج متابعة تسليم حالياً.</div>';
    } else {
        inProgressProjects.forEach(p => {
            const stObj = PIPELINE_STAGES.find(s => s.id === p.stage);
            const item = document.createElement('div');
            item.className = 'deadline-item';
            item.innerHTML = `
                <div class="deadline-info">
                    <div class="flex items-center gap-2">
                        <strong class="text-blue">${p.id}</strong>
                        <span class="deadline-title">${p.name}</span>
                    </div>
                    <span class="deadline-meta">${p.gov} • ${p.product} (${p.units})</span>
                    <span class="text-xs text-muted">مسؤول المتابعة: <strong>${p.salesRep}</strong></span>
                </div>
                <div class="deadline-status">
                    <span class="stage-pill ${stObj.class}">${currentLanguage === 'en' ? stObj.shortEn : stObj.short}</span>
                    <span class="text-xs text-navy font-bold">تسليم: ${p.deliveryDate || 'قيد التحديد'}</span>
                    <div class="flex items-center gap-1 mt-1">
                        <button class="btn-icon btn-icon-whatsapp" title="مراسلة واتساب" onclick="openWhatsAppModal('${p.id}', 'project')"><i data-lucide="message-circle"></i></button>
                        <button class="btn-text btn-sm" onclick="openAdvanceStageModal('${p.id}')">تحديث ⬅️</button>
                    </div>
                </div>
            `;
            alertsList.appendChild(item);
        });
    }
}

// ==========================================
// SMART PRICING CALCULATOR LOGIC
// ==========================================
function runLiveCalculation() {
    const profileSelect = document.getElementById('calcProfileType');
    const glassSelect = document.getElementById('calcGlassType');
    const motorSelect = document.getElementById('calcMotorType');

    const profilePricePerM2 = parseFloat(profileSelect?.options[profileSelect.selectedIndex]?.dataset.price || 2800);
    const glassPricePerM2 = parseFloat(glassSelect?.options[glassSelect.selectedIndex]?.dataset.price || 650);
    const motorPricePerUnit = parseFloat(motorSelect?.options[motorSelect.selectedIndex]?.dataset.price || 0);

    const widthCm = parseFloat(document.getElementById('calcWidth')?.value || 120);
    const heightCm = parseFloat(document.getElementById('calcHeight')?.value || 140);
    const unitsCount = parseInt(document.getElementById('calcUnitsCount')?.value || 6, 10);
    const discountPct = parseFloat(document.getElementById('calcDiscount')?.value || 0);

    // Area calculation
    const areaPerUnit = (widthCm / 100) * (heightCm / 100);
    const totalAreaM2 = areaPerUnit * unitsCount;

    // Subtotals (in EGP)
    const profileTotal = totalAreaM2 * profilePricePerM2;
    const glassTotal = totalAreaM2 * glassPricePerM2;
    const motorsTotal = unitsCount * motorPricePerUnit;
    const subtotal = profileTotal + glassTotal + motorsTotal;

    const discountAmount = subtotal * (discountPct / 100);
    const finalPrice = Math.round(subtotal - discountAmount);

    // Update UI with Active Currency
    if (document.getElementById('calcTotalM2')) document.getElementById('calcTotalM2').textContent = `${totalAreaM2.toFixed(2)} م² (${unitsCount} وحدات)`;
    if (document.getElementById('calcProfileCost')) document.getElementById('calcProfileCost').textContent = formatPriceCurrency(profileTotal);
    if (document.getElementById('calcGlassCost')) document.getElementById('calcGlassCost').textContent = formatPriceCurrency(glassTotal);
    if (document.getElementById('calcMotorsCost')) document.getElementById('calcMotorsCost').textContent = formatPriceCurrency(motorsTotal);
    if (document.getElementById('calcDiscountAmount')) document.getElementById('calcDiscountAmount').textContent = `- ${formatPriceCurrency(discountAmount)} (${discountPct}%)`;
    if (document.getElementById('calcFinalPrice')) document.getElementById('calcFinalPrice').textContent = formatPriceCurrency(finalPrice);
}

function convertCalcToQuotation() {
    const clientName = document.getElementById('calcClientName').value.trim() || 'أ. عميل جديد';
    const clientPhone = document.getElementById('calcClientPhone').value.trim() || '010XXXXXXXX';
    const profileSelect = document.getElementById('calcProfileType');
    const color = document.getElementById('calcProfileColor').value;
    const units = document.getElementById('calcUnitsCount').value;
    const width = document.getElementById('calcWidth').value;
    const height = document.getElementById('calcHeight').value;
    const totalM2 = document.getElementById('calcTotalM2').textContent;
    const finalPrice = document.getElementById('calcFinalPrice').textContent;

    const nextNo = `QUOT-2026-0${quotationsData.length + 1}`;
    const newQuot = {
        id: nextNo,
        name: clientName,
        phone: clientPhone,
        location: "التجمع الخامس - القاهرة الجديدة",
        salesRep: "أ. فتحي",
        product: `${profileSelect.options[profileSelect.selectedIndex].text.split('(')[0]} - ${color}`,
        units: `${units} وحدات مقاس (${width}×${height} سم) إجمالي ${totalM2} [${finalPrice}]`,
        date: new Date().toISOString().split('T')[0],
        status: "معتمد وجاهز للتعاقد"
    };

    quotationsData.unshift(newQuot);
    logAuditEvent("إنشاء مقايسة", currentUser?.name || "المبيعات", `إصدار مقايسة معتمدة جديدة برقم ${newQuot.id} للعميل (${clientName}) بإجمالي ${finalPrice}`, "success");
    renderQuotationsTable();
    switchTab('tab-quotations');
    alert(`🎉 تم بنجاح إصدار المقايسة المعتمدة (${newQuot.id}) للعميل (${clientName}) بإجمالي (${finalPrice})!`);
}

function openWhatsAppForCalculator() {
    const clientName = document.getElementById('calcClientName').value.trim() || 'العميل الكريم';
    const clientPhone = document.getElementById('calcClientPhone').value.trim() || companySettings.whatsapp;
    const profileName = document.getElementById('calcProfileType').options[document.getElementById('calcProfileType').selectedIndex].text;
    const glassName = document.getElementById('calcGlassType').options[document.getElementById('calcGlassType').selectedIndex].text;
    const motorName = document.getElementById('calcMotorType').options[document.getElementById('calcMotorType').selectedIndex].text;
    const color = document.getElementById('calcProfileColor').value;
    const units = document.getElementById('calcUnitsCount').value;
    const totalM2 = document.getElementById('calcTotalM2').textContent;
    const finalPrice = document.getElementById('calcFinalPrice').textContent;

    const message = `مرحباً بك ${clientName}،
يسعدنا في شركة *ألوميكس للحلول الديكورية والمعمارية (ALUMEX Decor Solutions)* تقديم عرض السعر المبدئي لطلبك:

📌 *بيان المواصفات والكميات:*
• النظام: ${profileName}
• اللون: ${color}
• نوع الزجاج: ${glassName}
• نظام التشغيل: ${motorName}
• عدد الوحدات والمساحة: ${units} وحدات (إجمالي ${totalM2})

💰 *إجمالي السعر التقديري الشامل:* *${finalPrice}*
🛡️ *يشمل:* التوريد والتركيب والتشغيل + ضمان معتمد 10 سنوات على قطاعات UPVC و5 سنوات على مواتير Somfy الأصلية.

📍 مقر الإدارة والمصنع: ${companySettings.address}
📞 للرد وتنسيق المعاينة الميدانية: ${companySettings.phone}`;

    logAuditEvent("مراسلة واتساب", currentUser?.name || "المبيعات", `إرسال تفاصيل مقايسة تقديرية بقيمة ${finalPrice} عبر واتساب للعميل (${clientName})`, "info");
    const cleanPhone = clientPhone.replace(/[^0-9]/g, '');
    const targetPhone = cleanPhone.startsWith('0') ? `2${cleanPhone}` : cleanPhone;
    const url = `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// ==========================================
// WHATSAPP QUICK TEMPLATES MODAL LOGIC
// ==========================================
function openWhatsAppModal(id, type = 'project') {
    let clientName = '';
    let clientPhone = '';
    let context = '';

    if (type === 'project') {
        const p = projects.find(item => item.id === id);
        if (p) {
            clientName = p.name;
            clientPhone = p.phone;
            context = `المشروع: ${p.id} (${p.product} - ${p.units})`;
        }
    } else if (type === 'lead') {
        const l = socialLeads.find(item => item.id === id);
        if (l) {
            clientName = l.name;
            clientPhone = l.phone;
            context = `عميل سوشيال: ${l.id} (${l.product} - ${l.channel})`;
        }
    }

    currentActiveWaClient = { name: clientName, phone: clientPhone, context: context };
    document.getElementById('waClientNameText').textContent = clientName;
    document.getElementById('waClientPhoneText').textContent = clientPhone;

    selectWhatsAppTemplate('survey');
    document.getElementById('whatsappModal').classList.add('active');
    lucide.createIcons();
}

function closeWhatsAppModal() {
    document.getElementById('whatsappModal').classList.remove('active');
}

function selectWhatsAppTemplate(tplKey) {
    currentActiveWaTemplateKey = tplKey;
    const name = currentActiveWaClient.name || 'العميل الكريم';
    let text = '';

    if (tplKey === 'survey') {
        text = `مرحباً بك ${name}،
تحياتنا من شركة *ألوميكس للحلول الديكورية والمعمارية (ALUMEX)*.
نود تأكيد موعد زيارة مهندس المعاينة الميدانية لموقعكم لرفع المقاسات الهندسية بدقة وتقديم أنسب الحلول الديكورية والعوازل.
📍 المقر والمصنع: ${companySettings.address}
📞 للاستفسار: ${companySettings.phone}`;
    } else if (tplKey === 'quotation') {
        text = `مرحباً بك ${name}،
يسعدنا إبلاغك بجاهزية المقايسة الفنية وعرض السعر المعتمد لطلبكم مع ضمان 10 سنوات على قطاعات UPVC ومواتير Somfy الفرنسية.
يسعدنا تواصلكم لاعتماد التعاقد وتحديد موعد بدء تصنيع الأوردر بالمصنع.`;
    } else if (tplKey === 'production') {
        text = `مرحباً بك ${name}،
نفيدك ببدء تصنيع طلبكم رسمياً في خطوط إنتاج مصنع *ألوميكس* (التقطيع واللحام الحراري 4 رؤوس وعزل الزجاج المزدوج) بأعلى المعايير الألمانية.`;
    } else if (tplKey === 'delivery') {
        text = `مرحباً بك ${name}،
تم بنجاح الانتهاء من تصنيع واجتياز فحص الجودة QC لطلبكم، وجاري التنسيق لتوريد الهياكل والبدء في التركيبات الميدانية بالموقع غداً.`;
    } else if (tplKey === 'warranty') {
        text = `تهانينا لك ${name}! 🎉
تم بنجاح التقفيل والتسليم النهائي لمشروعكم واعتماد محضر الاستلام وتفعيل *شهادة الضمان المعتمد لمدة 10 سنوات* من شركة ألوميكس.
شكراً لثقتكم الغالية بنا دائماً!`;
    }

    document.getElementById('waMessagePreviewText').textContent = text;
}

function sendSelectedWhatsAppMessage() {
    const text = document.getElementById('waMessagePreviewText').textContent;
    const cleanPhone = (currentActiveWaClient.phone || '').replace(/[^0-9]/g, '');
    const targetPhone = cleanPhone.startsWith('0') ? `2${cleanPhone}` : cleanPhone;
    const url = `https://wa.me/${targetPhone}?text=${encodeURIComponent(text)}`;
    logAuditEvent("مراسلة واتساب", currentUser?.name || "المبيعات", `إرسال قالب رسالة [${currentActiveWaTemplateKey}] إلى (${currentActiveWaClient.name})`, "success");
    window.open(url, '_blank');
    closeWhatsAppModal();
}

// ==========================================
// SETTINGS TAB LOGIC
// ==========================================
function switchSettingsSubpane(subpaneId) {
    document.querySelectorAll('.settings-nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-subpane') === subpaneId);
    });

    document.querySelectorAll('.settings-pane').forEach(pane => {
        pane.classList.toggle('active', pane.id === subpaneId);
    });

    lucide.createIcons();
}

function renderSettingsView() {
    applyCompanySettingsToUI();
    renderSalesTeamTable();
    renderSettingsFactoryStationsTable();
}

function applyCompanySettingsToUI() {
    const footerAddress = document.getElementById('footerAddress');
    if (footerAddress) footerAddress.textContent = companySettings.address;
    const footerPhone = document.getElementById('footerPhone');
    if (footerPhone) footerPhone.textContent = companySettings.phone;
    const footerEmail = document.getElementById('footerEmail');
    if (footerEmail) footerEmail.textContent = companySettings.email;
    const footerHours = document.getElementById('footerHours');
    if (footerHours) footerHours.textContent = companySettings.hours;

    // Printable sheets branding
    const prtJobDocAddress = document.getElementById('prtJobDocAddress');
    if (prtJobDocAddress) prtJobDocAddress.textContent = `المقر والمصنع: ${companySettings.address}`;
    const prtJobDocFooterHours = document.getElementById('prtJobDocFooterHours');
    if (prtJobDocFooterHours) prtJobDocFooterHours.textContent = `ساعات العمل: ${companySettings.hours} • هاتف: ${companySettings.phone}`;

    const prtQuotDocAddress = document.getElementById('prtQuotDocAddress');
    if (prtQuotDocAddress) prtQuotDocAddress.textContent = `المقر: ${companySettings.address}`;
    const prtQuotDocFooterHours = document.getElementById('prtQuotDocFooterHours');
    if (prtQuotDocFooterHours) prtQuotDocFooterHours.textContent = `ساعات العمل: ${companySettings.hours} • هاتف: ${companySettings.phone}`;

    const prtContractDocAddress = document.getElementById('prtContractDocAddress');
    if (prtContractDocAddress) prtContractDocAddress.textContent = `المقر: ${companySettings.address}`;
    const prtContractDocFooterHours = document.getElementById('prtContractDocFooterHours');
    if (prtContractDocFooterHours) prtContractDocFooterHours.textContent = `ساعات العمل: ${companySettings.hours} • هاتف: ${companySettings.phone}`;

    const prtHoDocAddress = document.getElementById('prtHoDocAddress');
    if (prtHoDocAddress) prtHoDocAddress.textContent = `المقر والمصنع: ${companySettings.address}`;
    const prtHoDocFooterHours = document.getElementById('prtHoDocFooterHours');
    if (prtHoDocFooterHours) prtHoDocFooterHours.textContent = `المقر: ${companySettings.address} • هاتف: ${companySettings.phone}`;

    // Settings Inputs
    if (document.getElementById('setCompanyName')) document.getElementById('setCompanyName').value = companySettings.name;
    if (document.getElementById('setCompanyNameEn')) document.getElementById('setCompanyNameEn').value = companySettings.nameEn;
    if (document.getElementById('setCompanyAddress')) document.getElementById('setCompanyAddress').value = companySettings.address;
    if (document.getElementById('setCompanyPhone')) document.getElementById('setCompanyPhone').value = companySettings.phone;
    if (document.getElementById('setCompanyWhatsapp')) document.getElementById('setCompanyWhatsapp').value = companySettings.whatsapp;
    if (document.getElementById('setCompanyEmail')) document.getElementById('setCompanyEmail').value = companySettings.email;
    if (document.getElementById('setCompanyHours')) document.getElementById('setCompanyHours').value = companySettings.hours;
    if (document.getElementById('setUpvcWarranty')) document.getElementById('setUpvcWarranty').value = companySettings.upvcWarranty;
    if (document.getElementById('setMotorWarranty')) document.getElementById('setMotorWarranty').value = companySettings.motorWarranty;
}

function handleSaveCompanySettings(e) {
    e.preventDefault();
    companySettings.name = document.getElementById('setCompanyName').value.trim();
    companySettings.nameEn = document.getElementById('setCompanyNameEn').value.trim();
    companySettings.address = document.getElementById('setCompanyAddress').value.trim();
    companySettings.phone = document.getElementById('setCompanyPhone').value.trim();
    companySettings.whatsapp = document.getElementById('setCompanyWhatsapp').value.trim();
    companySettings.email = document.getElementById('setCompanyEmail').value.trim();
    companySettings.hours = document.getElementById('setCompanyHours').value.trim();
    companySettings.upvcWarranty = document.getElementById('setUpvcWarranty').value.trim();
    companySettings.motorWarranty = document.getElementById('setMotorWarranty').value.trim();

    saveCompanySettings();
    applyCompanySettingsToUI();
    logAuditEvent("تعديل بيانات الشركة", currentUser?.name || "المدير العام", "تحديث وتثبيت بيانات المقر الإداري وساعات العمل الرسمية", "success");

    const successMsg = document.getElementById('companySettingsSuccessMsg');
    if (successMsg) {
        successMsg.style.display = 'inline-block';
        setTimeout(() => { successMsg.style.display = 'none'; }, 3000);
    }
    alert("✅ تم حفظ وتحديث بيانات الشركة بنجاح وانعكست على كافة الواجهات والطباعات!");
}

function populateSalesRepsSelectOptions() {
    const activeReps = salesTeam.filter(r => r.active);
    const repSelectIds = ['modalSalesRep', 'socLeadRep', 'quotSalesRep', 'filterSalesRep', 'filterLeadRep'];
    
    repSelectIds.forEach(selectId => {
        const select = document.getElementById(selectId);
        if (!select) return;

        const currentVal = select.value;
        select.innerHTML = '';

        if (selectId.startsWith('filter')) {
            const allOpt = document.createElement('option');
            allOpt.value = 'ALL';
            allOpt.textContent = 'جميع مسؤولي المبيعات (الكل)';
            select.appendChild(allOpt);
        }

        activeReps.forEach(rep => {
            const opt = document.createElement('option');
            opt.value = rep.name;
            opt.textContent = `${rep.name} (${rep.role})`;
            select.appendChild(opt);
        });

        if (selectId === 'filterLeadRep') {
            const unassignedOpt = document.createElement('option');
            unassignedOpt.value = 'UNASSIGNED';
            unassignedOpt.textContent = 'غير معين (بانتظار التوزيع)';
            select.appendChild(unassignedOpt);
        }

        if (currentVal && Array.from(select.options).some(o => o.value === currentVal)) {
            select.value = currentVal;
        }
    });

    renderSalesTeamTable();
    renderSettingsFactoryStationsTable();
}

function renderSalesTeamTable() {
    const tbody = document.getElementById('salesTeamTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    salesTeam.forEach(rep => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong class="text-navy">${rep.name}</strong></td>
            <td><a href="tel:${rep.phone}" class="text-blue font-bold">${rep.phone}</a></td>
            <td><span class="badge-neutral">${rep.role}</span></td>
            <td>
                ${rep.active ? '<span class="stage-pill stage-8">نشط ومفعل</span>' : '<span class="stage-pill stage-5">معطل</span>'}
            </td>
            <td>
                <button class="btn-text text-rose btn-sm" onclick="deleteSalesRep('${rep.id}')">حذف</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function openAddSalesRepModal() {
    document.getElementById('newRepName').value = '';
    document.getElementById('newRepPhone').value = '';
    document.getElementById('newRepRole').value = 'مبيعات واستقبال العملاء';
    document.getElementById('salesRepModal').classList.add('active');
    lucide.createIcons();
}

function closeAddSalesRepModal() {
    document.getElementById('salesRepModal').classList.remove('active');
}

function handleSaveSalesRep(e) {
    e.preventDefault();
    const newRep = {
        id: `REP-0${salesTeam.length + 1}`,
        name: document.getElementById('newRepName').value.trim(),
        phone: document.getElementById('newRepPhone').value.trim(),
        role: document.getElementById('newRepRole').value.trim(),
        active: true
    };

    salesTeam.push(newRep);
    saveSalesTeam();
    populateSalesRepsSelectOptions();
    closeAddSalesRepModal();
    logAuditEvent("إضافة مسؤول مبيعات", currentUser?.name || "المدير العام", `إضافة المندوب (${newRep.name}) لقائمة فريق المبيعات`, "success");
    alert(`✅ تم إضافة مسؤول المبيعات (${newRep.name}) بنجاح!`);
}

function deleteSalesRep(repId) {
    if (confirm("هل أنت متأكد من حذف مسؤول المبيعات هذا من القوائم؟")) {
        const rep = salesTeam.find(r => r.id === repId);
        salesTeam = salesTeam.filter(r => r.id !== repId);
        saveSalesTeam();
        populateSalesRepsSelectOptions();
        logAuditEvent("حذف مسؤول مبيعات", currentUser?.name || "المدير العام", `حذف المندوب (${rep?.name || repId}) من النظام`, "warning");
    }
}

function renderSettingsFactoryStationsTable() {
    const tbody = document.getElementById('settingsFactoryStationsTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    factoryStations.forEach((st) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong class="text-navy">محطة ${st.id}</strong></td>
            <td><span class="font-bold">${st.name}</span></td>
            <td>
                <input type="text" class="form-control text-xs" style="max-width:220px;" value="${st.operator}" onchange="updateFactoryStationOperator(${st.id}, this.value)">
            </td>
            <td><span class="text-xs text-green font-bold">حفظ فوري تلقائي</span></td>
        `;
        tbody.appendChild(tr);
    });
}

function updateFactoryStationOperator(stationId, newOp) {
    const st = factoryStations.find(s => s.id === stationId);
    if (st) {
        st.operator = newOp.trim();
        saveFactoryStations();
        renderFactoryJobCards();
        logAuditEvent("تعديل محطة مصنع", currentUser?.name || "مدير المصنع", `تحديث مسؤول محطة ${stationId} إلى (${st.operator})`, "info");
    }
}

// Backup & Restore
function exportSystemBackup() {
    const backupData = {
        exportDate: new Date().toISOString(),
        version: "5.0",
        companySettings: companySettings,
        salesTeam: salesTeam,
        factoryStations: factoryStations,
        projects: projects,
        socialLeads: socialLeads,
        quotations: quotationsData,
        auditLogs: auditLogs
    };

    const jsonStr = JSON.stringify(backupData, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `ALUMEX_Enterprise_Backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    logAuditEvent("تصدير نسخة احتياطية", currentUser?.name || "المدير العام", "تنزيل وتصدير ملف النسخة الاحتياطية الشاملة للمنظومة JSON", "success");
}

function handleImportBackupFile(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(evt) {
        try {
            const data = JSON.parse(evt.target.result);
            if (data.projects && data.socialLeads) {
                projects = data.projects;
                socialLeads = data.socialLeads;
                if (data.companySettings) companySettings = data.companySettings;
                if (data.salesTeam) salesTeam = data.salesTeam;
                if (data.factoryStations) factoryStations = data.factoryStations;
                if (data.quotations) quotationsData = data.quotations;
                if (data.auditLogs) auditLogs = data.auditLogs;

                saveProjectsData();
                saveSocialLeadsData();
                saveCompanySettings();
                saveSalesTeam();
                saveFactoryStations();
                saveAuditLogs();

                applyCompanySettingsToUI();
                populateSalesRepsSelectOptions();
                renderAllViews();
                logAuditEvent("استعادة نسخة احتياطية", currentUser?.name || "المدير العام", "استرجاع وتحديث كافة بيانات النظام من ملف النسخة الاحتياطية", "success");
                alert("🎉 تم استعادة بيانات النسخة الاحتياطية وتحديث المنظومة بالكامل بنجاح!");
            } else {
                alert("❌ ملف النسخة الاحتياطية غير متوافق أو تالف.");
            }
        } catch (err) {
            alert("❌ خطأ أثناء قراءة ملف النسخة الاحتياطية: " + err.message);
        }
    };
    reader.readAsText(file);
}

function confirmResetDefaults() {
    if (confirm("تحذير: هل أنت متأكد من إعادة تعيين كافة المشروعات والعملاء إلى البيانات النموذجية الافتراضية؟")) {
        projects = [ ...DEFAULT_PROJECTS ];
        socialLeads = [ ...DEFAULT_SOCIAL_LEADS ];
        companySettings = { ...DEFAULT_COMPANY_SETTINGS };
        salesTeam = [ ...DEFAULT_SALES_TEAM ];
        factoryStations = [ ...DEFAULT_FACTORY_STATIONS ];
        auditLogs = [ ...DEFAULT_AUDIT_LOGS ];

        saveProjectsData();
        saveSocialLeadsData();
        saveCompanySettings();
        saveSalesTeam();
        saveFactoryStations();
        saveAuditLogs();

        applyCompanySettingsToUI();
        populateSalesRepsSelectOptions();
        renderAllViews();
        logAuditEvent("إعادة ضبط المصنع", currentUser?.name || "المدير العام", "استعادة كافة البيانات والمشروعات النموذجية الافتراضية", "danger");
        alert("✅ تمت استعادة البيانات الافتراضية النموذجية بنجاح!");
    }
}

// ==========================================
// SOCIAL MEDIA LEADS & SALES CRM LOGIC
// ==========================================
function renderSocialLeads() {
    const tbody = document.getElementById('socialLeadsTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    const query = (document.getElementById('leadSearchInput')?.value || '').trim().toLowerCase();
    const filterChannel = document.getElementById('filterLeadChannel')?.value || 'ALL';
    const filterStatus = document.getElementById('filterLeadStatus')?.value || 'ALL';
    const filterRep = document.getElementById('filterLeadRep')?.value || 'ALL';

    const filtered = socialLeads.filter(lead => {
        if (query) {
            const match = lead.id.toLowerCase().includes(query) ||
                          lead.name.toLowerCase().includes(query) ||
                          lead.phone.includes(query) ||
                          (lead.campaign && lead.campaign.toLowerCase().includes(query)) ||
                          (lead.gov && lead.gov.toLowerCase().includes(query));
            if (!match) return false;
        }

        if (filterChannel !== 'ALL' && lead.channel !== filterChannel) return false;
        if (filterStatus !== 'ALL' && lead.status !== filterStatus) return false;
        if (filterRep !== 'ALL') {
            if (filterRep === 'UNASSIGNED' && lead.salesRep) return false;
            if (filterRep !== 'UNASSIGNED' && lead.salesRep !== filterRep) return false;
        }

        return true;
    });

    document.getElementById('socialLeadsCountText').textContent = `عرض ${filtered.length} من أصل ${socialLeads.length} عميل سوشيال ميديا`;

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="11" class="text-center p-4 text-muted">لا توجد نتائج مطابقة لبحث وفلاتر عملاء السوشيال ميديا.</td></tr>`;
        return;
    }

    filtered.forEach(lead => {
        let chBadgeClass = 'ch-facebook';
        let chText = lead.channel;

        if (lead.channel === 'Facebook') { chBadgeClass = 'ch-facebook'; chText = '📘 فيسبوك (Ads)'; }
        else if (lead.channel === 'Instagram') { chBadgeClass = 'ch-instagram'; chText = '📸 إنستجرام'; }
        else if (lead.channel === 'WhatsApp') { chBadgeClass = 'ch-whatsapp'; chText = '💬 واتساب'; }
        else if (lead.channel === 'TikTok') { chBadgeClass = 'ch-tiktok'; chText = '🎵 تيك توك'; }
        else if (lead.channel === 'Google') { chBadgeClass = 'ch-google'; chText = '🔍 جوجل'; }
        else if (lead.channel === 'WalkIn') { chBadgeClass = 'ch-walkin'; chText = '🏢 المعرض'; }
        else if (lead.channel === 'Referral') { chBadgeClass = 'ch-referral'; chText = '🤝 ترشيح'; }

        let stBadgeClass = 'lead-st-new';
        if (lead.status === 'NEW') stBadgeClass = 'lead-st-new';
        else if (lead.status === 'CONTACTED') stBadgeClass = 'lead-st-contacted';
        else if (lead.status === 'QUALIFIED') stBadgeClass = 'lead-st-qualified';
        else if (lead.status === 'CONVERTED') stBadgeClass = 'lead-st-converted';
        else if (lead.status === 'LOST') stBadgeClass = 'lead-st-lost';

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="sticky-first-col"><strong class="text-gold">${lead.id}</strong></td>
            <td><div class="font-bold text-navy">${lead.name}</div></td>
            <td>
                <a href="tel:${lead.phone}" class="text-blue font-bold">${lead.phone}</a>
                <button type="button" class="btn-text text-green font-bold text-xs block" onclick="openWhatsAppModal('${lead.id}', 'lead')">💬 مراسلة فورية</button>
            </td>
            <td>
                <span class="channel-pill ${chBadgeClass}">${chText}</span>
                <small class="text-muted block text-xs mt-1">${lead.campaign || '-'}</small>
            </td>
            <td><span class="badge-neutral font-bold">${lead.product}</span></td>
            <td><span class="text-xs">${lead.gov || 'القاهرة'}</span></td>
            <td><span class="text-xs text-muted font-bold">${lead.date}</span></td>
            <td>
                <select class="form-control text-xs" style="min-width:130px;" onchange="assignLeadRep('${lead.id}', this.value)">
                    ${salesTeam.filter(r => r.active).map(r => `<option value="${r.name}" ${lead.salesRep === r.name ? 'selected' : ''}>${r.name}</option>`).join('')}
                </select>
            </td>
            <td>
                <select class="form-control text-xs ${stBadgeClass}" style="min-width:130px; font-weight:bold;" onchange="updateLeadStatus('${lead.id}', this.value)">
                    <option value="NEW" ${lead.status === 'NEW' ? 'selected' : ''}>⚡ جديد</option>
                    <option value="CONTACTED" ${lead.status === 'CONTACTED' ? 'selected' : ''}>📞 تم الاتصال</option>
                    <option value="QUALIFIED" ${lead.status === 'QUALIFIED' ? 'selected' : ''}>🎯 مهتم للمعاينة</option>
                    <option value="CONVERTED" ${lead.status === 'CONVERTED' ? 'selected' : ''}>✅ تم التحويل لمشروع</option>
                    <option value="LOST" ${lead.status === 'LOST' ? 'selected' : ''}>❌ مستبعد</option>
                </select>
            </td>
            <td style="max-width:200px; white-space:normal;" class="text-xs text-muted">${lead.notes || '-'}</td>
            <td class="no-print">
                <div class="cell-actions">
                    ${lead.status !== 'CONVERTED' ? `
                        <button class="btn-primary btn-sm" title="تحويل العميل فوراً إلى مشروع ومسار المعاينة والمصنع" onclick="convertLeadToProject('${lead.id}')">
                            <i data-lucide="arrow-left-circle"></i>
                            <span>تحويل لمشروع 🚀</span>
                        </button>
                    ` : `
                        <span class="badge-neutral text-green font-bold text-xs">تم الترحيل للمشروعات</span>
                    `}
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });

    lucide.createIcons();
}

function applySocialLeadsFilters() { renderSocialLeads(); }

function resetSocialLeadsFilters() {
    if (document.getElementById('leadSearchInput')) document.getElementById('leadSearchInput').value = '';
    if (document.getElementById('filterLeadChannel')) document.getElementById('filterLeadChannel').value = 'ALL';
    if (document.getElementById('filterLeadStatus')) document.getElementById('filterLeadStatus').value = 'ALL';
    if (document.getElementById('filterLeadRep')) document.getElementById('filterLeadRep').value = 'ALL';
    renderSocialLeads();
}

function openAddSocialLeadModal() {
    document.getElementById('socLeadName').value = '';
    document.getElementById('socLeadPhone').value = '';
    document.getElementById('socLeadChannel').value = 'Facebook';
    document.getElementById('socLeadCampaign').value = 'حملة عزل الصوت والتجمع';
    document.getElementById('socLeadProduct').value = 'شبابيك وأبواب UPVC';
    document.getElementById('socLeadGov').value = 'القاهرة - التجمع الخامس (الحي الثاني)';
    document.getElementById('socLeadRep').value = salesTeam[0]?.name || 'أ. فتحي';
    document.getElementById('socLeadStatus').value = 'NEW';
    document.getElementById('socLeadNotes').value = '';

    document.getElementById('socialLeadModal').classList.add('active');
    lucide.createIcons();
}

function closeAddSocialLeadModal() {
    document.getElementById('socialLeadModal').classList.remove('active');
}

function handleSaveSocialLead(e) {
    e.preventDefault();
    const nextLeadId = `LEAD-${500 + socialLeads.length + 1}`;
    const newLead = {
        id: nextLeadId,
        name: document.getElementById('socLeadName').value.trim(),
        phone: document.getElementById('socLeadPhone').value.trim(),
        channel: document.getElementById('socLeadChannel').value,
        campaign: document.getElementById('socLeadCampaign').value.trim(),
        product: document.getElementById('socLeadProduct').value,
        gov: document.getElementById('socLeadGov').value.trim(),
        date: new Date().toISOString().split('T')[0],
        salesRep: document.getElementById('socLeadRep').value,
        status: document.getElementById('socLeadStatus').value,
        notes: document.getElementById('socLeadNotes').value.trim()
    };

    socialLeads.unshift(newLead);
    saveSocialLeadsData();
    closeAddSocialLeadModal();
    logAuditEvent("تسجيل عميل سوشيال", newLead.salesRep, `تسجيل العميل (${newLead.name}) من منصة (${newLead.channel}) لحملة (${newLead.campaign})`, "info");
    renderAllViews();
    alert(`✅ تم بنجاح تسجيل عميل السوشيال ميديا (${newLead.name}) وتعيينه إلى (${newLead.salesRep})!`);
}

function updateLeadStatus(leadId, newStatus) {
    const lead = socialLeads.find(l => l.id === leadId);
    if (lead) {
        lead.status = newStatus;
        saveSocialLeadsData();
        logAuditEvent("تحديث حالة عميل", lead.salesRep, `تحديث حالة العميل ${lead.id} إلى [${newStatus}]`, "info");
        renderSocialLeads();
    }
}

function assignLeadRep(leadId, rep) {
    const lead = socialLeads.find(l => l.id === leadId);
    if (lead) {
        lead.salesRep = rep;
        saveSocialLeadsData();
        logAuditEvent("إعادة توزيع عميل", currentUser?.name || "المشرف", `تعيين العميل ${lead.id} إلى مسؤول المبيعات (${rep})`, "info");
        renderSocialLeads();
    }
}

function convertLeadToProject(leadId) {
    const lead = socialLeads.find(l => l.id === leadId);
    if (!lead) return;

    const nextProjCode = `ALX-${100 + projects.length + 1}`;
    const today = new Date().toISOString().split('T')[0];

    const newProject = {
        id: nextProjCode,
        name: lead.name,
        phone: lead.phone,
        gov: lead.gov || "القاهرة",
        location: lead.gov || "التجمع الخامس",
        salesRep: lead.salesRep || "أ. فتحي",
        product: lead.product || "شبابيك وأبواب UPVC",
        color: "أبيض كلاسيك (White)",
        units: "6 شبابيك (قيد المعاينة)",
        stage: 2,
        factoryStation: 0,
        isClosed: false,
        contractDate: null,
        deliveryDate: null,
        closedDate: null,
        surveyEng: "م. مصطفى",
        notes: `عميل محول من السوشيال ميديا (${lead.channel} - ${lead.campaign || ''}). ملاحظات: ${lead.notes || ''}`,
        history: [
            { stage: 1, date: lead.date, text: `استقبال من ${lead.channel} (${lead.campaign || ''})`, person: lead.salesRep },
            { stage: 2, date: today, text: "تحويل رسمي من السيلز إلى مسار المعاينة الهندسية", person: lead.salesRep }
        ]
    };

    projects.unshift(newProject);
    lead.status = 'CONVERTED';

    saveProjectsData();
    saveSocialLeadsData();
    logAuditEvent("تحويل عميل لمشروع", lead.salesRep, `تحويل العميل ${lead.id} (${lead.name}) إلى مشروع تشغيلي جديد برقم ${nextProjCode}`, "success");
    renderAllViews();

    alert(`🎉 تم بنجاح تحويل العميل (${lead.name}) إلى مشروع نشط برقم (${nextProjCode}) وتم ترحيله لمسار المعاينة والمصنع!`);
    switchTab('tab-master-report');
}

// ==========================================
// MASTER REPORT LOGIC
// ==========================================
function renderMasterTable() {
    const tbody = document.getElementById('masterReportTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    const query = (document.getElementById('reportSearchInput')?.value || '').trim().toLowerCase();
    const filterStage = document.getElementById('filterStage')?.value || 'ALL';
    const filterClosingStatus = document.getElementById('filterClosingStatus')?.value || 'ALL';
    const filterSalesRep = document.getElementById('filterSalesRep')?.value || 'ALL';
    const filterGov = document.getElementById('filterGov')?.value || 'ALL';
    const filterProduct = document.getElementById('filterProduct')?.value || 'ALL';

    const filtered = projects.filter(p => {
        if (query) {
            const match = p.id.toLowerCase().includes(query) ||
                          p.name.toLowerCase().includes(query) ||
                          p.phone.includes(query) ||
                          p.gov.toLowerCase().includes(query) ||
                          p.location.toLowerCase().includes(query);
            if (!match) return false;
        }

        if (filterStage !== 'ALL' && p.stage.toString() !== filterStage) return false;
        if (filterClosingStatus === 'ACTIVE' && p.stage === 8) return false;
        if (filterClosingStatus === 'CLOSED' && p.stage !== 8) return false;
        if (filterSalesRep !== 'ALL' && p.salesRep !== filterSalesRep) return false;
        if (filterGov !== 'ALL' && p.gov !== filterGov) return false;
        if (filterProduct !== 'ALL' && !p.product.includes(filterProduct)) return false;

        return true;
    });

    document.getElementById('reportFilterCountText').textContent = `عرض ${filtered.length} من أصل ${projects.length} مشروع`;

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="11" class="text-center p-4 text-muted">لا توجد مشروعات مطابقة لمعايير البحث والفلترة.</td></tr>`;
        return;
    }

    filtered.forEach(p => {
        const currentStageObj = PIPELINE_STAGES.find(s => s.id === p.stage) || PIPELINE_STAGES[0];
        
        let stepperHtml = '<div class="pipeline-stepper-wrap" title="المرحلة: ' + currentStageObj.name + '">';
        for (let i = 1; i <= 8; i++) {
            let stepClass = 'stepper-step';
            if (i < p.stage) stepClass += ' completed';
            else if (i === p.stage) stepClass += (p.stage === 8 ? ' closed' : ' current');
            stepperHtml += `<div class="${stepClass}"></div>`;
        }
        stepperHtml += '</div>';

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="sticky-first-col"><strong class="text-blue">${p.id}</strong></td>
            <td>
                <div class="font-bold text-navy">${p.name}</div>
                <small class="text-muted">${p.surveyEng !== '-' ? 'معاينة: ' + p.surveyEng : ''}</small>
            </td>
            <td>
                <div><a href="tel:${p.phone}" class="text-blue font-bold">${p.phone}</a></div>
                <small class="text-muted">${p.gov} - ${p.location}</small>
            </td>
            <td>
                <span class="badge-neutral">${p.product}</span>
                <div class="text-xs text-muted mt-1">${p.color}</div>
            </td>
            <td><strong>${p.units}</strong></td>
            <td><span class="text-sm font-bold text-navy">${p.salesRep}</span></td>
            <td style="min-width: 140px;">
                ${stepperHtml}
                <div class="text-xs text-muted mt-1 text-center font-bold">خطوة ${p.stage} من 8</div>
            </td>
            <td>
                <span class="stage-pill ${currentStageObj.class}">${currentLanguage === 'en' ? currentStageObj.shortEn : currentStageObj.short}</span>
            </td>
            <td>
                <span class="text-xs font-bold ${p.stage === 8 ? 'text-green' : 'text-navy'}">
                    ${p.stage === 8 ? 'تم التسليم (' + (p.closedDate || p.deliveryDate) + ')' : (p.deliveryDate || 'قيد الجدولة')}
                </span>
            </td>
            <td>
                ${p.stage === 8 ? 
                    `<span class="stage-closed-badge" title="تم التقفيل ومحضر الاستلام"><i data-lucide="shield-check" style="width:12px;height:12px;"></i> مقفل ومسلم</span>` : 
                    `<span class="badge-neutral" style="color:var(--amber); background-color:var(--amber-light);">⚡ قيد التشغيل</span>`
                }
            </td>
            <td class="no-print">
                <div class="cell-actions">
                    <button class="btn-icon btn-icon-whatsapp" title="مراسلة العميل عبر WhatsApp" onclick="openWhatsAppModal('${p.id}', 'project')">
                        <i data-lucide="message-circle"></i>
                    </button>
                    <button class="btn-icon" title="تحديث وترقية المرحلة" onclick="openAdvanceStageModal('${p.id}')">
                        <i data-lucide="edit-3"></i>
                    </button>
                    ${p.stage < 8 ? `
                        <button class="btn-icon btn-icon-success" title="ترقية فورية للمرحلة التالية ⏩" onclick="quickAdvanceStage('${p.id}')">
                            <i data-lucide="fast-forward"></i>
                        </button>
                    ` : `
                        <button class="btn-icon" title="عرض وطباعة محضر الاستلام والتقفيل والضمان" onclick="viewHandoverSignoff('${p.id}')">
                            <i data-lucide="printer"></i>
                        </button>
                    `}
                    <button class="btn-icon" title="تعديل بيانات المشروع" onclick="openEditLeadModal('${p.id}')">
                        <i data-lucide="settings-2"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });

    lucide.createIcons();
}

function applyReportFilters() { renderMasterTable(); }

function resetReportFilters() {
    if (document.getElementById('reportSearchInput')) document.getElementById('reportSearchInput').value = '';
    if (document.getElementById('filterStage')) document.getElementById('filterStage').value = 'ALL';
    if (document.getElementById('filterClosingStatus')) document.getElementById('filterClosingStatus').value = 'ALL';
    if (document.getElementById('filterSalesRep')) document.getElementById('filterSalesRep').value = 'ALL';
    if (document.getElementById('filterGov')) document.getElementById('filterGov').value = 'ALL';
    if (document.getElementById('filterProduct')) document.getElementById('filterProduct').value = 'ALL';
    renderMasterTable();
}

function printMasterReport() { window.print(); }

function quickAdvanceStage(projectId) {
    const proj = projects.find(p => p.id === projectId);
    if (!proj) return;

    if (proj.stage < 8) {
        proj.stage += 1;
        const nextStageObj = PIPELINE_STAGES.find(s => s.id === proj.stage);
        const today = new Date().toISOString().split('T')[0];

        if (proj.stage === 8) {
            proj.isClosed = true;
            proj.closedDate = today;
        }

        proj.history.push({
            stage: proj.stage,
            date: today,
            text: `ترقية سريعة إلى: ${nextStageObj.name}`,
            person: currentUser ? currentUser.name : "مدير العمليات"
        });

        saveProjectsData();
        logAuditEvent("ترقية مرحلة فورية", currentUser?.name || "مدير العمليات", `ترقية المشروع ${proj.id} (${proj.name}) إلى [${nextStageObj.name}]`, "success");
        renderAllViews();
        alert(`✅ تم بنجاح ترقية المشروع ${proj.id} (${proj.name}) إلى المرحلة: ${nextStageObj.name}`);
    }
}

function openAdvanceStageModal(projectId) {
    const proj = projects.find(p => p.id === projectId);
    if (!proj) return;

    document.getElementById('advProjectId').value = proj.id;
    document.getElementById('advProjectName').textContent = `${proj.id} - ${proj.name}`;
    
    const curStage = PIPELINE_STAGES.find(s => s.id === proj.stage);
    const badge = document.getElementById('advCurrentStageBadge');
    badge.className = `stage-pill ${curStage.class}`;
    badge.textContent = curStage.name;

    const nextStageVal = Math.min(8, proj.stage + (proj.stage < 8 ? 1 : 0));
    document.getElementById('advNewStageSelect').value = nextStageVal.toString();
    document.getElementById('advDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('advPerson').value = (currentUser ? currentUser.name : proj.salesRep) || "مسؤول المتابعة";
    document.getElementById('advNotes').value = "";

    handleStageChangeUI(nextStageVal.toString());

    const timeline = document.getElementById('projectHistoryTimeline');
    timeline.innerHTML = '';
    (proj.history || []).forEach(h => {
        const stObj = PIPELINE_STAGES.find(s => s.id === h.stage) || PIPELINE_STAGES[0];
        const div = document.createElement('div');
        div.className = 'timeline-event';
        div.innerHTML = `
            <div class="timeline-time">${h.date} • ${h.person || ''}</div>
            <div class="timeline-text"><span class="stage-pill ${stObj.class} text-xs">${stObj.short}</span> ${h.text}</div>
        `;
        timeline.appendChild(div);
    });

    document.getElementById('advanceStageModal').classList.add('active');
    lucide.createIcons();
}

function handleStageChangeUI(val) {
    const closingNotice = document.getElementById('closingNoticeBox');
    if (closingNotice) closingNotice.style.display = (val === '8') ? 'block' : 'none';
}

function closeAdvanceStageModal() {
    document.getElementById('advanceStageModal').classList.remove('active');
}

function handleAdvanceStageSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('advProjectId').value;
    const newStage = parseInt(document.getElementById('advNewStageSelect').value, 10);
    const date = document.getElementById('advDate').value;
    const person = document.getElementById('advPerson').value;
    const notes = document.getElementById('advNotes').value;

    const proj = projects.find(p => p.id === id);
    if (!proj) return;

    proj.stage = newStage;
    if (newStage === 8) {
        proj.isClosed = true;
        proj.closedDate = date;
    }

    const stObj = PIPELINE_STAGES.find(s => s.id === newStage);
    proj.history.push({
        stage: newStage,
        date: date,
        text: notes ? `${stObj.name} - ${notes}` : `تحديث المرحلة إلى: ${stObj.name}`,
        person: person
    });

    saveProjectsData();
    logAuditEvent("تحديث مرحلة وتفاصيل", person, `تحديث مرحلة المشروع ${proj.id} إلى [${stObj.name}] مع ملاحظات المتابعة`, "success");
    closeAdvanceStageModal();
    renderAllViews();
    alert(`✅ تم تحديث مرحلة المشروع ${proj.id} بنجاح!`);
}

function openAddLeadModal() {
    document.getElementById('formLeadId').value = '';
    document.getElementById('modalTitleText').textContent = 'تسجيل عميل / مشروع جديد في المنظومة';
    
    const nextNum = projects.length + 101;
    document.getElementById('modalCode').value = `ALX-${nextNum}`;
    document.getElementById('modalName').value = '';
    document.getElementById('modalPhone').value = '';
    document.getElementById('modalGov').value = 'القاهرة';
    document.getElementById('modalLocation').value = 'التجمع الخامس - القاهرة الجديدة';
    document.getElementById('modalProduct').value = 'شبابيك وأبواب UPVC';
    document.getElementById('modalColor').value = 'أبيض كلاسيك (White)';
    document.getElementById('modalUnits').value = '6 شبابيك';
    document.getElementById('modalSalesRep').value = salesTeam[0]?.name || 'أ. فتحي';
    document.getElementById('modalStage').value = '1';
    
    const d = new Date();
    d.setDate(d.getDate() + 20);
    document.getElementById('modalDeliveryDate').value = d.toISOString().split('T')[0];
    document.getElementById('modalNotes').value = '';

    document.getElementById('leadModal').classList.add('active');
    lucide.createIcons();
}

function openEditLeadModal(projectId) {
    const proj = projects.find(p => p.id === projectId);
    if (!proj) return;

    document.getElementById('formLeadId').value = proj.id;
    document.getElementById('modalTitleText').textContent = `تعديل بيانات المشروع: ${proj.id}`;
    document.getElementById('modalCode').value = proj.id;
    document.getElementById('modalName').value = proj.name;
    document.getElementById('modalPhone').value = proj.phone;
    document.getElementById('modalGov').value = proj.gov;
    document.getElementById('modalLocation').value = proj.location;
    document.getElementById('modalProduct').value = proj.product;
    document.getElementById('modalColor').value = proj.color;
    document.getElementById('modalUnits').value = proj.units;
    document.getElementById('modalSalesRep').value = proj.salesRep;
    document.getElementById('modalStage').value = proj.stage.toString();
    document.getElementById('modalDeliveryDate').value = proj.deliveryDate || '';
    document.getElementById('modalNotes').value = proj.notes || '';

    document.getElementById('leadModal').classList.add('active');
    lucide.createIcons();
}

function closeLeadModal() {
    document.getElementById('leadModal').classList.remove('active');
}

function handleSaveLead(e) {
    e.preventDefault();
    const editId = document.getElementById('formLeadId').value;
    const code = document.getElementById('modalCode').value.trim();
    const name = document.getElementById('modalName').value.trim();
    const phone = document.getElementById('modalPhone').value.trim();
    const gov = document.getElementById('modalGov').value;
    const location = document.getElementById('modalLocation').value.trim();
    const product = document.getElementById('modalProduct').value;
    const color = document.getElementById('modalColor').value;
    const units = document.getElementById('modalUnits').value.trim();
    const salesRep = document.getElementById('modalSalesRep').value;
    const stage = parseInt(document.getElementById('modalStage').value, 10);
    const deliveryDate = document.getElementById('modalDeliveryDate').value;
    const notes = document.getElementById('modalNotes').value.trim();

    const today = new Date().toISOString().split('T')[0];

    if (editId) {
        const proj = projects.find(p => p.id === editId);
        if (proj) {
            proj.name = name;
            proj.phone = phone;
            proj.gov = gov;
            proj.location = location;
            proj.product = product;
            proj.color = color;
            proj.units = units;
            proj.salesRep = salesRep;
            proj.stage = stage;
            proj.deliveryDate = deliveryDate;
            proj.notes = notes;
            if (stage === 8 && !proj.isClosed) {
                proj.isClosed = true;
                proj.closedDate = today;
            }
        }
        logAuditEvent("تعديل بيانات مشروع", salesRep, `تعديل المواصفات والبيانات للمشروع ${code} (${name})`, "info");
    } else {
        const newProj = {
            id: code,
            name: name,
            phone: phone,
            gov: gov,
            location: location,
            salesRep: salesRep,
            product: product,
            color: color,
            units: units,
            stage: stage,
            factoryStation: 1,
            isClosed: (stage === 8),
            contractDate: (stage >= 4 ? today : null),
            deliveryDate: deliveryDate,
            closedDate: (stage === 8 ? today : null),
            surveyEng: "م. مصطفى",
            notes: notes,
            history: [
                { stage: stage, date: today, text: "تسجيل العميل في المنظومة", person: salesRep }
            ]
        };
        projects.unshift(newProj);
        logAuditEvent("تسجيل مشروع جديد", salesRep, `تسجيل مشروع جديد ${code} للعميل (${name}) وتعيينه للمتابعة`, "success");
    }

    saveProjectsData();
    closeLeadModal();
    renderAllViews();
    alert(`✅ تم حفظ بيانات المشروع ${code} بنجاح!`);
}

// ==========================================
// FACTORY MANUFACTURING & JOB CARDS LOGIC
// ==========================================
function renderFactoryJobCards() {
    const tbody = document.getElementById('factoryJobCardsTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    const factoryProjects = projects.filter(p => p.stage >= 4);

    if (factoryProjects.length === 0) {
        tbody.innerHTML = '<tr><td colspan="10" class="text-center p-4 text-muted">لا توجد أوامر تشغيل صادرة للمصنع حالياً.</td></tr>';
        return;
    }

    factoryProjects.forEach((p, idx) => {
        const stIndex = p.factoryStation || (p.stage === 4 ? 1 : (p.stage === 5 ? 5 : (p.stage === 6 ? 9 : 10)));
        const stObj = factoryStations[stIndex - 1] || factoryStations[0];

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="sticky-first-col"><strong class="text-navy">JOB-${100 + idx + 1}</strong></td>
            <td><strong class="text-blue">${p.id}</strong></td>
            <td><span class="font-bold text-navy">${p.name}</span></td>
            <td>${p.product} - ${p.color}</td>
            <td><strong>${p.units}</strong></td>
            <td>${p.contractDate || '2026-08-15'}</td>
            <td><strong class="text-navy">${p.deliveryDate || '2026-09-01'}</strong></td>
            <td>
                <span class="badge-neutral" style="background:#eff6ff; color:#2563eb; font-weight:bold;">
                    محطة ${stIndex}/10: ${stObj.name}
                </span>
            </td>
            <td>${stObj.operator}</td>
            <td class="no-print">
                <button class="btn-primary btn-sm" onclick="printFactoryJobCard('${p.id}', 'JOB-${100 + idx + 1}')">
                    <i data-lucide="printer"></i>
                    <span>طباعة A4</span>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    lucide.createIcons();
}

function printFactoryJobCard(projectId, jobNo) {
    const p = projects.find(item => item.id === projectId);
    if (!p) return;

    document.getElementById('prtJobOrderNo').textContent = jobNo || 'JOB-101';
    document.getElementById('prtJobClientCode').textContent = p.id;
    document.getElementById('prtJobClientName').textContent = p.name;
    document.getElementById('prtJobLocation').textContent = `${p.gov} - ${p.location}`;
    document.getElementById('prtJobProduct').textContent = `${p.product} (${p.color})`;
    document.getElementById('prtJobUnits').textContent = p.units;
    document.getElementById('prtJobDeliveryDate').textContent = p.deliveryDate || '2026-09-01';

    const wrapper = document.getElementById('jobCardPreviewWrapper');
    if (wrapper) wrapper.style.display = 'block';

    logAuditEvent("طباعة أمر شغل المصنع", currentUser?.name || "مهندس المصنع", `طباعة بطاقة أمر تشغيل المصنع A4 للمشروع ${p.id} (${jobNo})`, "info");
    switchTab('tab-factory-production');
    window.print();
}

// ==========================================
// QUOTATIONS LOGIC
// ==========================================
function renderQuotationsTable() {
    const tbody = document.getElementById('quotationsTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    quotationsData.forEach(q => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong class="text-amber">${q.id}</strong></td>
            <td><strong class="text-navy">${q.name}</strong></td>
            <td>${q.phone} • ${q.location}</td>
            <td>${q.salesRep}</td>
            <td>${q.product}</td>
            <td>${q.units}</td>
            <td>${q.date}</td>
            <td><span class="stage-pill stage-3">${q.status}</span></td>
            <td class="no-print">
                <button class="btn-primary btn-sm" onclick="printQuotation('${q.id}')">
                    <i data-lucide="printer"></i>
                    <span>طباعة A4</span>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    lucide.createIcons();
}

function printQuotation(quotId) {
    const q = quotationsData.find(item => item.id === quotId);
    if (!q) return;

    document.getElementById('prtQuotNumber').textContent = q.id;
    document.getElementById('prtQuotDate').textContent = q.date;
    document.getElementById('prtQuotClientName').textContent = q.name;
    document.getElementById('prtQuotPhone').textContent = q.phone;
    document.getElementById('prtQuotLocation').textContent = q.location;
    document.getElementById('prtQuotSalesRep').textContent = q.salesRep;
    document.getElementById('prtQuotProduct').textContent = q.product;
    document.getElementById('prtQuotUnits').textContent = q.units;
    document.getElementById('prtQuotStatus').textContent = q.status;

    logAuditEvent("طباعة مقايسة", currentUser?.name || "المبيعات", `طباعة المقايسة الفنية وعرض السعر A4 برقم ${q.id} للعميل (${q.name})`, "info");
    switchTab('tab-quotations');
    window.print();
}

function openAddQuotationModal() {
    const nextNo = `QUOT-2026-0${quotationsData.length + 1}`;
    document.getElementById('quotNoInput').value = nextNo;
    document.getElementById('quotClientName').value = '';
    document.getElementById('quotPhone').value = '';
    document.getElementById('quotLocation').value = 'التجمع الخامس - القاهرة الجديدة';
    document.getElementById('quotUnits').value = '6 شبابيك UPVC قطاع 60 مم دبل';
    document.getElementById('quotationModal').classList.add('active');
    lucide.createIcons();
}

function closeAddQuotationModal() {
    document.getElementById('quotationModal').classList.remove('active');
}

function handleSaveQuotation(e) {
    e.preventDefault();
    const newQuot = {
        id: document.getElementById('quotNoInput').value,
        name: document.getElementById('quotClientName').value.trim(),
        phone: document.getElementById('quotPhone').value.trim(),
        location: document.getElementById('quotLocation').value.trim(),
        salesRep: document.getElementById('quotSalesRep').value,
        product: document.getElementById('quotProduct').value,
        units: document.getElementById('quotUnits').value.trim(),
        date: new Date().toISOString().split('T')[0],
        status: document.getElementById('quotStatus').value
    };

    quotationsData.unshift(newQuot);
    closeAddQuotationModal();
    renderQuotationsTable();
    logAuditEvent("حفظ مقايسة", newQuot.salesRep, `حفظ وإصدار المقايسة ${newQuot.id} للعميل (${newQuot.name})`, "success");
    alert(`✅ تم حفظ المقايسة ${newQuot.id} بنجاح!`);
}

// ==========================================
// CONTRACT FORM LOGIC
// ==========================================
function populateContractSelector() {
    const select = document.getElementById('formClientSelect');
    if (!select) return;
    select.innerHTML = '<option value="">-- اختر عميلاً لتعبئة النموذج تلقائياً --</option>';

    projects.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = `${p.id} - ${p.name} (${p.product})`;
        select.appendChild(opt);
    });

    if (projects.length > 0) loadProjectIntoContractForm(projects[0].id);
}

function loadProjectIntoContractForm(projectId) {
    const p = projects.find(item => item.id === projectId);
    if (!p) return;

    document.getElementById('docInputOrderCode').value = p.id;
    document.getElementById('docInputTodayDate').value = p.contractDate || new Date().toISOString().split('T')[0];
    document.getElementById('docInputClientName').value = p.name;
    document.getElementById('docInputPhone').value = p.phone;
    document.getElementById('docInputLocation').value = `${p.gov} - ${p.location}`;
    document.getElementById('docInputSalesRep').value = p.salesRep;
    document.getElementById('docInputProductType').value = p.product;
    document.getElementById('docInputColor').value = p.color;
    document.getElementById('docInputUnitsCount').value = p.units;
    document.getElementById('docInputPromisedDate').value = p.deliveryDate || '';
    document.getElementById('docInputSurveyEng').value = p.surveyEng || 'م. مصطفى';
    document.getElementById('docInputSource').value = 'منصات السوشيال ميديا (ألوميكس)';
    document.getElementById('docInputNotes').value = p.notes || '';
}

function printContractForm() {
    logAuditEvent("طباعة عقد", currentUser?.name || "التعاقدات", "طباعة إخطار ونموذج التعاقد المعتمد A4", "info");
    window.print();
}

function saveContractForm() {
    const code = document.getElementById('docInputOrderCode').value.trim();
    const p = projects.find(item => item.id === code);
    if (p) {
        p.name = document.getElementById('docInputClientName').value.trim();
        p.phone = document.getElementById('docInputPhone').value.trim();
        p.product = document.getElementById('docInputProductType').value.trim();
        p.color = document.getElementById('docInputColor').value.trim();
        p.units = document.getElementById('docInputUnitsCount').value.trim();
        p.deliveryDate = document.getElementById('docInputPromisedDate').value;
        p.notes = document.getElementById('docInputNotes').value.trim();
        if (p.stage < 4) {
            p.stage = 4;
            p.contractDate = new Date().toISOString().split('T')[0];
        }
        saveProjectsData();
        renderAllViews();
        logAuditEvent("تأكيد تعاقد", p.salesRep, `تأكيد واعتماد إخطار التعاقد للمشروع ${code} وترحيله لمرحلة تصنيع المصنع`, "success");
        alert(`✅ تم حفظ وتأكيد إخطار التعاقد للمشروع ${code}!`);
    }
}

// ==========================================
// HANDOVER, DIGITAL QR CODE & WARRANTY LOGIC
// ==========================================
function populateHandoverSelector() {
    const select = document.getElementById('handoverProjectSelector');
    if (!select) return;
    select.innerHTML = '<option value="">-- اختر مشروعاً لطباعة محضر التقفيل النهائي --</option>';

    projects.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = `${p.id} - ${p.name} ${p.stage === 8 ? '✅ (مقفل)' : '⚡ (قيد التشغيل)'}`;
        select.appendChild(opt);
    });

    const firstClosed = projects.find(p => p.stage === 8) || projects[0];
    if (firstClosed) {
        select.value = firstClosed.id;
        loadHandoverSheet(firstClosed.id);
    }
}

function loadHandoverSheet(projectId) {
    const p = projects.find(item => item.id === projectId);
    if (!p) return;

    document.getElementById('prtHoNumber').textContent = `HO-2026-${p.id.replace('ALX-', '')}`;
    document.getElementById('prtHoCode').textContent = p.id;
    document.getElementById('prtHoDate').textContent = p.closedDate || p.deliveryDate || '2026-08-20';
    document.getElementById('prtHoClientName').textContent = p.name;
    document.getElementById('prtHoPhone').textContent = p.phone;
    document.getElementById('prtHoLocation').textContent = `${p.gov} - ${p.location}`;
    document.getElementById('prtHoProduct').textContent = `${p.product} (${p.color})`;
    document.getElementById('prtHoUnits').textContent = p.units;
    document.getElementById('prtHoInstaller').textContent = p.surveyEng || 'م. حسام التركيبات';

    // Inject Dynamic QR Code SVG
    const qrBox = document.getElementById('prtHoQrCodeBox');
    if (qrBox) {
        qrBox.innerHTML = generateDigitalQrSvg(`https://verify.alumex-eg.com/warranty/${p.id}`);
    }
}

function viewHandoverSignoff(projectId) {
    switchTab('tab-handovers');
    const select = document.getElementById('handoverProjectSelector');
    if (select) {
        select.value = projectId;
        loadHandoverSheet(projectId);
    }
}

function printHandoverSignoffSheet() {
    logAuditEvent("طباعة محضر تقفيل وضمان", currentUser?.name || "مهندس الجودة", "طباعة محضر الاستلام والتقفيل وشهادة الضمان 10 سنوات مع كود QR الرقمي", "success");
    window.print();
}

function exportMasterReportToExcel() {
    const exportData = projects.map(p => {
        const stObj = PIPELINE_STAGES.find(s => s.id === p.stage) || PIPELINE_STAGES[0];
        return {
            "كود المشروع": p.id,
            "اسم العميل": p.name,
            "رقم الموبايل": p.phone,
            "المحافظة": p.gov,
            "العنوان التفصيلي": p.location,
            "مسؤول المبيعات والمتابعة": p.salesRep,
            "نوع المنتج": p.product,
            "لون القطاع": p.color,
            "عدد الوحدات": p.units,
            "المرحلة التشغيلية الحالية": stObj.name,
            "رقم المرحلة": p.stage,
            "حالة التقفيل": p.stage === 8 ? "تم التقفيل والتسليم" : "قيد التنفيذ والمتابعة",
            "موعد التسليم المتوقع": p.deliveryDate || "-",
            "تاريخ التقفيل النهائي": p.closedDate || "-",
            "فني / مهندس المعاينة": p.surveyEng || "-",
            "ملاحظات التشغيل": p.notes || ""
        };
    });

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "تقرير العمليات والتقفيل");

    const maxProps = Object.keys(exportData[0] || {});
    worksheet['!cols'] = maxProps.map(() => ({ wch: 22 }));

    const filename = `ALUMEX_Enterprise_Report_${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(workbook, filename);
    logAuditEvent("تصدير Excel", currentUser?.name || "المستخدم", "تصدير تقرير تتبع العمليات والمشروعات إلى ملف Excel", "info");
}

// ==========================================
// OPERATIONS ANALYTICS (CHART.JS)
// ==========================================
function renderAnalyticsCharts() {
    Object.keys(charts).forEach(key => {
        if (charts[key]) charts[key].destroy();
    });

    const isDark = (currentTheme === 'dark');
    const textColor = isDark ? '#f8fafc' : '#0f172a';
    const gridColor = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)';

    Chart.defaults.color = textColor;
    Chart.defaults.font.family = "'Cairo', 'Tajawal', sans-serif";

    // 1. Operations Funnel Chart
    const funnelCounts = PIPELINE_STAGES.map(st => projects.filter(p => p.stage === st.id).length);
    const ctxFunnel = document.getElementById('chartFunnel');
    if (ctxFunnel) {
        charts.funnel = new Chart(ctxFunnel, {
            type: 'bar',
            data: {
                labels: PIPELINE_STAGES.map(s => currentLanguage === 'en' ? s.shortEn : s.short),
                datasets: [{
                    label: currentLanguage === 'en' ? 'Projects Count' : 'عدد المشروعات',
                    data: funnelCounts,
                    backgroundColor: ['#38bdf8', '#fbbf24', '#c084fc', '#60a5fa', '#fb923c', '#818cf8', '#e879f9', '#34d399'],
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { 
                    x: { grid: { color: gridColor }, ticks: { color: textColor } },
                    y: { beginAtZero: true, grid: { color: gridColor }, ticks: { stepSize: 1, color: textColor } } 
                }
            }
        });
    }

    // 2. Closed vs Active Ratio
    const closedCount = projects.filter(p => p.stage === 8).length;
    const activeCount = projects.length - closedCount;
    const ctxRatio = document.getElementById('chartClosingRatio');
    if (ctxRatio) {
        charts.ratio = new Chart(ctxRatio, {
            type: 'doughnut',
            data: {
                labels: currentLanguage === 'en' ? ['Closed & Handed ✅', 'Active & In Progress ⚡'] : ['مغلق ومسلم نهائياً ✅', 'قيد التنفيذ والتشغيل ⚡'],
                datasets: [{
                    data: [closedCount, activeCount],
                    backgroundColor: ['#059669', '#2563eb'],
                    borderWidth: 2,
                    borderColor: isDark ? '#151d2f' : '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom', labels: { color: textColor } } }
            }
        });
    }

    // 3. Governorate Distribution
    const govMap = {};
    projects.forEach(p => { govMap[p.gov] = (govMap[p.gov] || 0) + 1; });
    const ctxGov = document.getElementById('chartGovernorates');
    if (ctxGov) {
        charts.gov = new Chart(ctxGov, {
            type: 'pie',
            data: {
                labels: Object.keys(govMap),
                datasets: [{
                    data: Object.values(govMap),
                    backgroundColor: ['#2563eb', '#7c3aed', '#059669', '#d97706', '#e11d48', '#0891b2', '#64748b'],
                    borderColor: isDark ? '#151d2f' : '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom', labels: { color: textColor } } }
            }
        });
    }

    // 4. Products Distribution
    const prodMap = {};
    projects.forEach(p => { prodMap[p.product] = (prodMap[p.product] || 0) + 1; });
    const ctxProd = document.getElementById('chartProducts');
    if (ctxProd) {
        charts.products = new Chart(ctxProd, {
            type: 'doughnut',
            data: {
                labels: Object.keys(prodMap),
                datasets: [{
                    data: Object.values(prodMap),
                    backgroundColor: ['#0284c7', '#d97706', '#7c3aed', '#059669'],
                    borderColor: isDark ? '#151d2f' : '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom', labels: { color: textColor } } }
            }
        });
    }

    // 5. Sales Rep Activity
    const reps = salesTeam.filter(r => r.active).map(r => r.name);
    const closedByRep = reps.map(r => projects.filter(p => p.salesRep === r && p.stage === 8).length);
    const activeByRep = reps.map(r => projects.filter(p => p.salesRep === r && p.stage < 8).length);

    const ctxReps = document.getElementById('chartSalesRepActivity');
    if (ctxReps) {
        charts.reps = new Chart(ctxReps, {
            type: 'bar',
            data: {
                labels: reps,
                datasets: [
                    { label: currentLanguage === 'en' ? 'Closed Handed Projects' : 'عمليات تم تقفيلها وتسليمها', data: closedByRep, backgroundColor: '#059669', borderRadius: 4 },
                    { label: currentLanguage === 'en' ? 'Active Pipeline Projects' : 'عمليات قيد المتابعة والتشغيل', data: activeByRep, backgroundColor: '#2563eb', borderRadius: 4 }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: { stacked: true, grid: { color: gridColor }, ticks: { color: textColor } },
                    y: { stacked: true, beginAtZero: true, grid: { color: gridColor }, ticks: { stepSize: 1, color: textColor } }
                },
                plugins: { legend: { position: 'top', labels: { color: textColor } } }
            }
        });
    }
}
