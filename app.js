/**
 * ALUMEX Decor Solutions Enterprise Portal v4.0 - Logic & Data Engine
 * واجهة شركة ألوميكس للحلول الديكورية والمعمارية + منظومة متابعة العمليات والمصنع و CRM السوشيال ميديا
 */

// Pipeline Stages Definition (8 Standard Stages)
const PIPELINE_STAGES = [
    { id: 1, name: "1. تسجيل العميل والتواصل الأولي", short: "تسجيل عميل", class: "stage-1" },
    { id: 2, name: "2. تحديد وتنسيق موعد المعاينة", short: "موعد معاينة", class: "stage-2" },
    { id: 3, name: "3. رفع المقاسات والمقايسة الفنية", short: "مقايسة وتسعير", class: "stage-3" },
    { id: 4, name: "4. اعتماد التعاقد وتأكيد الأوردر", short: "تعاقد وتأكيد", class: "stage-4" },
    { id: 5, name: "5. جاري التصنيع بالمصنع (10 محطات)", short: "تصنيع بالمصنع", class: "stage-5" },
    { id: 6, name: "6. جاهز للشحن والتوريد للموقع", short: "جاهز للتوريد", class: "stage-6" },
    { id: 7, name: "7. جاري التركيب والتشغيل بالموقع", short: "تركيب بالموقع", class: "stage-7" },
    { id: 8, name: "8. تم التسليم والتقفيل النهائي", short: "مغلق ومسلم ✅", class: "stage-8" }
];

// Factory 10 Detailed Production Stations
const FACTORY_STATIONS = [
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

// System Users Definition (For Login Gateway)
const SYSTEM_USERS = [
    { username: "admin", password: "123", name: "مدير النظام العام", role: "مدير عام (Admin)" },
    { username: "omnia", password: "123", name: "أ. أمنية", role: "إدارة التعاقدات والتشغيل" },
    { username: "fathi", password: "123", name: "أ. فتحي", role: "مسؤول مبيعات أول" },
    { username: "factory", password: "123", name: "م. إنتاج المصنع", role: "إدارة مصنع UPVC والشتر" },
    { username: "engineer", password: "123", name: "م. حسام التركيبات", role: "مهندس الموقع والجودة QC" }
];

// Tab Titles Mapping for Top Header
const TAB_TITLES = {
    'tab-dashboard': '📊 لوحة التحكم وقمع العمليات',
    'tab-social-crm': '📱 إدارة عملاء السوشيال ميديا وقسم المبيعات CRM',
    'tab-master-report': '📋 تقرير المتابعة والتقفيل الشامل',
    'tab-factory-production': '🏭 أوامر تشغيل ومراحل إنتاج المصنع (10 محطات CNC)',
    'tab-quotations': '📄 المقايسات الفنية وعروض الأسعار',
    'tab-contract-form': '📝 فورمة إخطار وتسجيل التعاقد',
    'tab-handovers': '📑 محاضر الاستلام والتقفيل والضمان',
    'tab-analytics': '📈 تحليلات الأداء والمدد الزمنية'
};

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
        stage: 8, // Closed & Handover Complete
        factoryStation: 10,
        isClosed: true,
        contractDate: "2026-08-01",
        deliveryDate: "2026-08-18",
        closedDate: "2026-08-20",
        surveyEng: "م. مصطفى",
        notes: "تم الفحص النهائي وتسليم شهادة الضمان 10 سنوات واعتماد العميل.",
        history: [
            { stage: 1, date: "2026-07-28", text: "استقبال العميل من إعلانات فيسبوك", person: "أ. فتحي" },
            { stage: 2, date: "2026-07-29", text: "تنسيق المعاينة الميدانية", person: "أ. فتحي" },
            { stage: 3, date: "2026-07-31", text: "رفع المقاسات وإرسال المقايسة المعتمدة", person: "م. مصطفى" },
            { stage: 4, date: "2026-08-01", text: "توقيع إخطار التعاقد وتأكيد الأوردر", person: "أ. فتحي" },
            { stage: 5, date: "2026-08-04", text: "بدء خطوط المصنع الآلية وتجميع الزجاج المزدوج", person: "مهندس المصنع" },
            { stage: 6, date: "2026-08-14", text: "انتهاء المصنع والتغليف واجتياز فحص QC", person: "م. الجودة" },
            { stage: 7, date: "2026-08-16", text: "توريد الهياكل وبدء التركيبات وضبط الإكسسوار", person: "م. حسام التركيبات" },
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
            { stage: 3, date: "2026-08-01", text: "معاينة هندسية وإصدار مقايسة الشتر", person: "م. كريم" },
            { stage: 4, date: "2026-08-02", text: "اعتماد التعاقد", person: "أ. حسام" },
            { stage: 7, date: "2026-08-18", text: "تركيب المواتير والشرائح والريموتات", person: "فني الشتر" },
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
            { stage: 4, date: "2026-08-08", text: "اعتماد التعاقد", person: "أ. وائل" },
            { stage: 5, date: "2026-08-11", text: "تصنيع الهياكل وتجميع الزجاج المزدوج", person: "المصنع" },
            { stage: 6, date: "2026-08-22", text: "تجهيز الشحن للموقع", person: "إدارة التوريد" },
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
            { stage: 4, date: "2026-08-12", text: "توقيع العقد", person: "أ. مريم" },
            { stage: 5, date: "2026-08-15", text: "التصنيع وتجميع قطاع الخشابي", person: "المصنع" },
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
        factoryStation: 4, // 4-Head Welding
        isClosed: false,
        contractDate: "2026-08-16",
        deliveryDate: "2026-09-02",
        closedDate: null,
        surveyEng: "م. سامح",
        notes: "المرحلة الحالية بالمصنع: اللحام الحراري 4 رؤوس وتفريز مزاريب الأمطار.",
        history: [
            { stage: 1, date: "2026-08-13", text: "استقبال العميل من تيك توك", person: "أ. محمود" },
            { stage: 4, date: "2026-08-16", text: "اعتماد التعاقد", person: "أ. محمود" },
            { stage: 5, date: "2026-08-19", text: "إصدار أمر الشغل وتوزيع المهام على خط الإنتاج", person: "م. الإنتاج" }
        ]
    },
    {
        id: "ALX-106",
        name: "أ. كريم فاروق",
        phone: "01099887766",
        gov: "القاهرة",
        location: "الشروق، الحي الثالث",
        salesRep: "أ. رحمة",
        product: "شيش حصير ألومنيوم / زجاج",
        color: "بيج كافيه (Beige)",
        units: "6 شبابيك شيش حصير إيطالي",
        stage: 5,
        factoryStation: 8, // Shutter Assembly & Motors
        isClosed: false,
        contractDate: "2026-08-18",
        deliveryDate: "2026-09-05",
        closedDate: null,
        surveyEng: "م. كريم",
        notes: "تم تقطيع الشرائح والعلب وجاري تجميع محاور الحركة ومواتير Somfy.",
        history: [
            { stage: 1, date: "2026-08-15", text: "استقبال العميل من إعلانات جوجل", person: "أ. رحمة" },
            { stage: 4, date: "2026-08-18", text: "التعاقد", person: "أ. رحمة" },
            { stage: 5, date: "2026-08-21", text: "بدء خط إنتاج الشيش والمواتير", person: "المصنع" }
        ]
    },
    {
        id: "ALX-107",
        name: "أ. منى الشريف",
        phone: "01122334455",
        gov: "الدقهلية",
        location: "المنصورة، المشاية السفلية",
        salesRep: "أ. فتحي",
        product: "شبابيك وأبواب UPVC",
        color: "أبيض كلاسيك (White)",
        units: "5 شبابيك عازل حراري",
        stage: 4,
        factoryStation: 1,
        isClosed: false,
        contractDate: "2026-08-22",
        deliveryDate: "2026-09-10",
        closedDate: null,
        surveyEng: "م. مصطفى",
        notes: "تم إرسال المقاسات المعتمدة للمصنع وجاري إصدار كارت التشغيل.",
        history: [
            { stage: 1, date: "2026-08-18", text: "استقبال العميل من زيارة المعرض", person: "أ. فتحي" },
            { stage: 3, date: "2026-08-20", text: "رفع المقاسات", person: "م. مصطفى" },
            { stage: 4, date: "2026-08-22", text: "اعتماد التعاقد وتأكيد الأوردر", person: "أ. فتحي" }
        ]
    },
    {
        id: "ALX-108",
        name: "د. سحر المصري",
        phone: "01288776655",
        gov: "الشرقية",
        location: "الزقازيق، القومية",
        salesRep: "أ. حسام",
        product: "شتر حماية (Shutters)",
        color: "رمادي مودرن (Anthracite)",
        units: "4 شتر حماية واجهة الفيلا",
        stage: 3,
        factoryStation: 0,
        isClosed: false,
        contractDate: null,
        deliveryDate: null,
        closedDate: null,
        surveyEng: "م. كريم",
        notes: "تم إرسال المقايسة الفنية وبانتظار تحديد موعد التعاقد.",
        history: [
            { stage: 1, date: "2026-08-20", text: "استقبال العميل عبر واتساب", person: "أ. حسام" },
            { stage: 2, date: "2026-08-22", text: "المعاينة الميدانية", person: "م. كريم" },
            { stage: 3, date: "2026-08-24", text: "إصدار عرض السعر والمقايسة الفنية", person: "أ. حسام" }
        ]
    }
];

// Initial Social Media Leads CRM Data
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
    },
    {
        id: "LEAD-504",
        name: "د. إبراهيم فوزي",
        phone: "01555667788",
        channel: "TikTok",
        campaign: "فيديو اختبار عزل المياه والحرارة",
        product: "شبابيك وأبواب UPVC",
        gov: "الإسكندرية - كفر عبده",
        date: "2026-08-28",
        salesRep: "أ. محمود",
        status: "QUALIFIED",
        notes: "يرغب في قطاع رمادي مودرن عازل للصوت للشقة الساحلية."
    },
    {
        id: "LEAD-505",
        name: "أ. سارة الجمل",
        phone: "01033441122",
        channel: "Google",
        campaign: "بحث جوجل - مصانع UPVC التجمع",
        product: "شيش حصير ألومنيوم",
        gov: "القاهرة - التجمع الأول",
        date: "2026-08-27",
        salesRep: "أ. مريم",
        status: "CONTACTED",
        notes: "تمت المكالمة الأولى، بانتظار استلام المقاسات الهندسية من مهندس الديكور."
    },
    {
        id: "LEAD-506",
        name: "أ. عصام النجار",
        phone: "01188997744",
        channel: "WalkIn",
        campaign: "زيارة معرض التجمع الحي الثاني",
        product: "شبابيك وأبواب UPVC",
        gov: "القاهرة - الرحاب",
        date: "2026-08-26",
        salesRep: "أ. فتحي",
        status: "CONVERTED",
        notes: "تم عمل المعاينة والتعاقد رسمياً وتحويله لمشروع في المنظومة (ALX-101)."
    }
];

// Quotations list
let quotationsData = [
    { id: "QUOT-2026-01", name: "د. سحر المصري", phone: "01288776655", location: "الزقازيق، الشرقية", salesRep: "أ. حسام", product: "شتر حماية (Shutters)", units: "4 شتر ألومنيوم مصفح مواتير Somfy", date: "2026-08-24", status: "معتمد وجاهز للتعاقد" },
    { id: "QUOT-2026-02", name: "أ. منى الشريف", phone: "01122334455", location: "المنصورة، الدقهلية", salesRep: "أ. فتحي", product: "شبابيك وأبواب UPVC", units: "5 شبابيك قطاع 60 مم تركي دبل", date: "2026-08-20", status: "تم التعاقد" },
    { id: "QUOT-2026-03", name: "أ. يوسف القاضي", phone: "01044332211", location: "العبور، القليوبية", salesRep: "أ. محمود", product: "شبابيك وأبواب UPVC", units: "8 وحدات UPVC خشابي", date: "2026-08-25", status: "قيد المراجعة الفنية" }
];

// Application State
let projects = [];
let socialLeads = [];
let currentUser = null;
let currentTheme = 'light';
let charts = {};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    loadProjectsData();
    loadSocialLeadsData();
    checkAuthSession();
    lucide.createIcons();
});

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

// Mobile Sidebar Drawer Toggle
function toggleSidebar() {
    const sidebar = document.getElementById('appSidebar');
    if (sidebar) {
        sidebar.classList.toggle('open');
    }
}

// ==========================================
// TABLE SCROLL NAVIGATION HELPER
// ==========================================
function scrollTable(containerId, direction, amount = 320) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (direction === 'left') {
        container.scrollBy({ left: -amount, behavior: 'smooth' });
    } else if (direction === 'right') {
        container.scrollBy({ left: amount, behavior: 'smooth' });
    } else if (direction === 'top') {
        container.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (direction === 'bottom') {
        container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
    }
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
    showAppLayout();
}

function performLogout() {
    if (confirm("هل ترغب في تسجيل الخروج والعودة للواجهة الرئيسية للشركة؟")) {
        sessionStorage.removeItem('alumex_auth_user');
        currentUser = null;
        showLandingPage();
    }
}

// ==========================================
// DATA PERSISTENCE
// ==========================================
function loadProjectsData() {
    const saved = localStorage.getItem('alumex_pipeline_projects_v4');
    if (saved) {
        try {
            projects = JSON.parse(saved);
        } catch (e) {
            console.error("Error reading projects:", e);
            projects = [...DEFAULT_PROJECTS];
        }
    } else {
        projects = [...DEFAULT_PROJECTS];
        saveProjectsData();
    }
}

function saveProjectsData() {
    localStorage.setItem('alumex_pipeline_projects_v4', JSON.stringify(projects));
}

function loadSocialLeadsData() {
    const saved = localStorage.getItem('alumex_social_leads_v4');
    if (saved) {
        try {
            socialLeads = JSON.parse(saved);
        } catch (e) {
            console.error("Error reading leads:", e);
            socialLeads = [...DEFAULT_SOCIAL_LEADS];
        }
    } else {
        socialLeads = [...DEFAULT_SOCIAL_LEADS];
        saveSocialLeadsData();
    }
}

function saveSocialLeadsData() {
    localStorage.setItem('alumex_social_leads_v4', JSON.stringify(socialLeads));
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

    const title = TAB_TITLES[tabId] || 'ألوميكس للحلول الديكورية والمعمارية';
    const headerTitleEl = document.getElementById('headerPageTitle');
    if (headerTitleEl) {
        headerTitleEl.textContent = title;
    }

    const sidebar = document.getElementById('appSidebar');
    if (sidebar && sidebar.classList.contains('open')) {
        sidebar.classList.remove('open');
    }

    if (tabId === 'tab-social-crm') {
        renderSocialLeads();
    } else if (tabId === 'tab-master-report') {
        renderMasterTable();
    } else if (tabId === 'tab-factory-production') {
        renderFactoryJobCards();
    } else if (tabId === 'tab-quotations') {
        renderQuotationsTable();
    } else if (tabId === 'tab-contract-form') {
        populateContractSelector();
    } else if (tabId === 'tab-handovers') {
        populateHandoverSelector();
    } else if (tabId === 'tab-analytics') {
        setTimeout(renderAnalyticsCharts, 100);
    } else if (tabId === 'tab-dashboard') {
        renderDashboardStats();
    }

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
}

function renderDashboardStats() {
    const total = projects.length;
    const closed = projects.filter(p => p.stage === 8).length;
    const active = total - closed;
    const socialCount = socialLeads.length;
    const factoryActive = projects.filter(p => p.stage === 5 || p.stage === 6).length;
    const installActive = projects.filter(p => p.stage === 7).length;

    // Header badges
    document.getElementById('headerClosedCount').textContent = closed;
    document.getElementById('headerActiveCount').textContent = active;
    document.getElementById('headerSocialCount').textContent = socialCount;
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

    // Pipeline Stages Summary Breakdown
    const breakdownContainer = document.getElementById('pipelineStagesBreakdown');
    breakdownContainer.innerHTML = '';

    PIPELINE_STAGES.forEach(st => {
        const count = projects.filter(p => p.stage === st.id).length;
        const pct = total > 0 ? ((count / total) * 100).toFixed(0) : 0;

        const row = document.createElement('div');
        row.className = 'p-2 bg-subtle border rounded flex justify-between items-center';
        row.innerHTML = `
            <div class="flex items-center gap-2">
                <span class="stage-pill ${st.class}">${st.short}</span>
                <span class="text-xs text-muted font-bold">${st.name}</span>
            </div>
            <div class="flex items-center gap-3">
                <strong class="text-navy text-sm">${count} مشروع</strong>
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
                    <span class="stage-pill ${stObj.class}">${stObj.short}</span>
                    <span class="text-xs text-navy font-bold">تسليم: ${p.deliveryDate || 'قيد التحديد'}</span>
                    <button class="btn-text btn-sm" onclick="openAdvanceStageModal('${p.id}')">تحديث المرحلة ⬅️</button>
                </div>
            `;
            alertsList.appendChild(item);
        });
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
        tbody.innerHTML = `
            <tr>
                <td colspan="11" class="text-center p-4 text-muted">
                    <i data-lucide="search-x" class="inline-block mb-1" style="width:24px;height:24px;"></i>
                    <div>لا توجد نتائج مطابقة لبحث وفلاتر عملاء السوشيال ميديا.</div>
                </td>
            </tr>
        `;
        lucide.createIcons();
        return;
    }

    filtered.forEach(lead => {
        let chBadgeClass = 'ch-facebook';
        let chIcon = 'share-2';
        let chText = lead.channel;

        if (lead.channel === 'Facebook') { chBadgeClass = 'ch-facebook'; chText = '📘 فيسبوك (Ads)'; }
        else if (lead.channel === 'Instagram') { chBadgeClass = 'ch-instagram'; chText = '📸 إنستجرام'; }
        else if (lead.channel === 'WhatsApp') { chBadgeClass = 'ch-whatsapp'; chText = '💬 واتساب'; }
        else if (lead.channel === 'TikTok') { chBadgeClass = 'ch-tiktok'; chText = '🎵 تيك توك'; }
        else if (lead.channel === 'Google') { chBadgeClass = 'ch-google'; chText = '🔍 جوجل'; }
        else if (lead.channel === 'WalkIn') { chBadgeClass = 'ch-walkin'; chText = '🏢 المعرض'; }
        else if (lead.channel === 'Referral') { chBadgeClass = 'ch-referral'; chText = '🤝 ترشيح'; }

        let stBadgeClass = 'lead-st-new';
        let stText = 'جديد';
        if (lead.status === 'NEW') { stBadgeClass = 'lead-st-new'; stText = '⚡ جديد'; }
        else if (lead.status === 'CONTACTED') { stBadgeClass = 'lead-st-contacted'; stText = '📞 تم الاتصال'; }
        else if (lead.status === 'QUALIFIED') { stBadgeClass = 'lead-st-qualified'; stText = '🎯 مهتم للمعاينة'; }
        else if (lead.status === 'CONVERTED') { stBadgeClass = 'lead-st-converted'; stText = '✅ تم التحويل لمشروع'; }
        else if (lead.status === 'LOST') { stBadgeClass = 'lead-st-lost'; stText = '❌ مستبعد'; }

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="sticky-first-col"><strong class="text-gold">${lead.id}</strong></td>
            <td><div class="font-bold text-navy">${lead.name}</div></td>
            <td>
                <a href="tel:${lead.phone}" class="text-blue font-bold">${lead.phone}</a>
                <a href="https://wa.me/2${lead.phone.replace(/[^0-9]/g, '')}" target="_blank" class="text-xs text-green block font-bold" title="مراسلة واتساب فورية">💬 فتح واتساب</a>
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
                    <option value="أ. فتحي" ${lead.salesRep === 'أ. فتحي' ? 'selected' : ''}>أ. فتحي</option>
                    <option value="أ. حسام" ${lead.salesRep === 'أ. حسام' ? 'selected' : ''}>أ. حسام</option>
                    <option value="أ. وائل" ${lead.salesRep === 'أ. وائل' ? 'selected' : ''}>أ. وائل</option>
                    <option value="أ. محمود" ${lead.salesRep === 'أ. محمود' ? 'selected' : ''}>أ. محمود</option>
                    <option value="أ. مريم" ${lead.salesRep === 'أ. مريم' ? 'selected' : ''}>أ. مريم</option>
                    <option value="أ. رحمة" ${lead.salesRep === 'أ. رحمة' ? 'selected' : ''}>أ. رحمة</option>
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

function applySocialLeadsFilters() {
    renderSocialLeads();
}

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
    document.getElementById('socLeadRep').value = 'أ. فتحي';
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
    renderAllViews();
    alert(`✅ تم بنجاح تسجيل عميل السوشيال ميديا (${newLead.name}) وتعيينه إلى (${newLead.salesRep})!`);
}

function updateLeadStatus(leadId, newStatus) {
    const lead = socialLeads.find(l => l.id === leadId);
    if (lead) {
        lead.status = newStatus;
        saveSocialLeadsData();
        renderSocialLeads();
    }
}

function assignLeadRep(leadId, rep) {
    const lead = socialLeads.find(l => l.id === leadId);
    if (lead) {
        lead.salesRep = rep;
        saveSocialLeadsData();
        renderSocialLeads();
    }
}

// Convert Social Lead directly into a full Project Pipeline Record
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
        stage: 2, // Survey Scheduled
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
        tbody.innerHTML = `
            <tr>
                <td colspan="11" class="text-center p-4 text-muted">
                    <i data-lucide="search-x" class="inline-block mb-1" style="width:24px;height:24px;"></i>
                    <div>لا توجد مشروعات مطابقة لمعايير البحث والفلترة المحددة.</div>
                </td>
            </tr>
        `;
        lucide.createIcons();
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
                <span class="stage-pill ${currentStageObj.class}">${currentStageObj.short}</span>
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

function applyReportFilters() {
    renderMasterTable();
}

function resetReportFilters() {
    if (document.getElementById('reportSearchInput')) document.getElementById('reportSearchInput').value = '';
    if (document.getElementById('filterStage')) document.getElementById('filterStage').value = 'ALL';
    if (document.getElementById('filterClosingStatus')) document.getElementById('filterClosingStatus').value = 'ALL';
    if (document.getElementById('filterSalesRep')) document.getElementById('filterSalesRep').value = 'ALL';
    if (document.getElementById('filterGov')) document.getElementById('filterGov').value = 'ALL';
    if (document.getElementById('filterProduct')) document.getElementById('filterProduct').value = 'ALL';
    renderMasterTable();
}

function printMasterReport() {
    window.print();
}

// Quick Stage Advance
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
    if (val === '8') {
        closingNotice.style.display = 'block';
    } else {
        closingNotice.style.display = 'none';
    }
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
    document.getElementById('modalSalesRep').value = (currentUser && currentUser.username === 'fathi' ? 'أ. فتحي' : 'أ. فتحي');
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
        const stObj = FACTORY_STATIONS[stIndex - 1] || FACTORY_STATIONS[0];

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
    if (wrapper) {
        wrapper.style.display = 'block';
    }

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

    if (projects.length > 0) {
        loadProjectIntoContractForm(projects[0].id);
    }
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
        alert(`✅ تم حفظ وتأكيد إخطار التعاقد للمشروع ${code}!`);
    }
}

// ==========================================
// HANDOVER & WARRANTY LOGIC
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
    window.print();
}

// Export Master Report to Excel (via SheetJS)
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

    const filename = `ALUMEX_Decor_Solutions_Report_${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(workbook, filename);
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
                labels: PIPELINE_STAGES.map(s => s.short),
                datasets: [{
                    label: 'عدد المشروعات',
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

    // 2. Closed vs Active Projects Ratio
    const closedCount = projects.filter(p => p.stage === 8).length;
    const activeCount = projects.length - closedCount;
    const ctxRatio = document.getElementById('chartClosingRatio');
    if (ctxRatio) {
        charts.ratio = new Chart(ctxRatio, {
            type: 'doughnut',
            data: {
                labels: ['مغلق ومسلم نهائياً ✅', 'قيد التنفيذ والتشغيل ⚡'],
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

    // 5. Sales Rep & Operations Activity
    const reps = ['أ. فتحي', 'أ. حسام', 'أ. وائل', 'أ. محمود', 'أ. مريم', 'أ. رحمة'];
    const closedByRep = reps.map(r => projects.filter(p => p.salesRep === r && p.stage === 8).length);
    const activeByRep = reps.map(r => projects.filter(p => p.salesRep === r && p.stage < 8).length);

    const ctxReps = document.getElementById('chartSalesRepActivity');
    if (ctxReps) {
        charts.reps = new Chart(ctxReps, {
            type: 'bar',
            data: {
                labels: reps,
                datasets: [
                    { label: 'عمليات تم تقفيلها وتسليمها', data: closedByRep, backgroundColor: '#059669', borderRadius: 4 },
                    { label: 'عمليات قيد المتابعة والتشغيل', data: activeByRep, backgroundColor: '#2563eb', borderRadius: 4 }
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
