/**
 * ALUMEX Enterprise Portal & Closing Pipeline Report v3.0 - Logic & Data Engine
 * واجهة شركة ألوميكس المعمارية + منظومة متابعة العمليات والتقفيل
 * (مع دعم القائمة الجانبية Sidebar + ثيم الوضع الفاتح والداكن + منظومة الطباعة الشاملة A4)
 */

// Pipeline Stages Definition (8 Standard Stages)
const PIPELINE_STAGES = [
    { id: 1, name: "1. تسجيل العميل والتواصل الأولي", short: "تسجيل عميل", class: "stage-1" },
    { id: 2, name: "2. تحديد وتنسيق موعد المعاينة", short: "موعد معاينة", class: "stage-2" },
    { id: 3, name: "3. رفع المقاسات والمقايسة الفنية", short: "مقايسة وتسعير", class: "stage-3" },
    { id: 4, name: "4. اعتماد التعاقد وتأكيد الأوردر", short: "تعاقد وتأكيد", class: "stage-4" },
    { id: 5, name: "5. جاري التصنيع بالمصنع", short: "تصنيع بالمصنع", class: "stage-5" },
    { id: 6, name: "6. جاهز للشحن والتوريد للموقع", short: "جاهز للتوريد", class: "stage-6" },
    { id: 7, name: "7. جاري التركيب والتشغيل بالموقع", short: "تركيب بالموقع", class: "stage-7" },
    { id: 8, name: "8. تم التسليم والتقفيل النهائي", short: "مغلق ومسلم ✅", class: "stage-8" }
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
    'tab-master-report': '📋 تقرير المتابعة والتقفيل الشامل',
    'tab-factory-production': '🏭 أوامر تشغيل ومراحل إنتاج المصنع',
    'tab-quotations': '📄 المقايسات الفنية وعروض الأسعار',
    'tab-contract-form': '📝 فورمة إخطار وتسجيل التعاقد',
    'tab-handovers': '📑 محاضر الاستلام والتقفيل والضمان',
    'tab-analytics': '📈 تحليلات الأداء والمدد الزمنية'
};

// Initial Realistic Mock Data (12 Projects spanning from Lead to Closed)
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
        isClosed: true,
        contractDate: "2026-08-01",
        deliveryDate: "2026-08-18",
        closedDate: "2026-08-20",
        surveyEng: "م. مصطفى",
        notes: "تم الفحص النهائي وتسليم شهادة الضمان 10 سنوات واعتماد العميل.",
        history: [
            { stage: 1, date: "2026-07-28", text: "تسجيل العميل من إعلانات فيسبوك", person: "أ. فتحي" },
            { stage: 2, date: "2026-07-29", text: "تنسيق المعاينة الميدانية", person: "أ. فتحي" },
            { stage: 3, date: "2026-07-31", text: "رفع المقاسات وإرسال المقايسة المعتمدة", person: "م. مصطفى" },
            { stage: 4, date: "2026-08-01", text: "توقيع إخطار التعاقد وتأكيد الأوردر", person: "أ. فتحي" },
            { stage: 5, date: "2026-08-04", text: "بدء التقطيع واللحام وتجميع الزجاج بالمصنع", person: "مهندس المصنع" },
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
        stage: 8, // Closed
        isClosed: true,
        contractDate: "2026-08-02",
        deliveryDate: "2026-08-19",
        closedDate: "2026-08-21",
        surveyEng: "م. كريم",
        notes: "تم تقفيل الأوردر واختبار المواتير والحساسات بنجاح.",
        history: [
            { stage: 1, date: "2026-07-29", text: "تسجيل العميل عبر واتساب", person: "أ. حسام" },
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
        stage: 7, // Site Installation
        isClosed: false,
        contractDate: "2026-08-08",
        deliveryDate: "2026-08-27",
        closedDate: null,
        surveyEng: "م. مصطفى",
        notes: "جاري تثبيت الحلق وتظبيط السيليكون والمقابض بالموقع اليوم.",
        history: [
            { stage: 1, date: "2026-08-05", text: "تسجيل العميل", person: "أ. وائل" },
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
        stage: 6, // Ready for Delivery
        isClosed: false,
        contractDate: "2026-08-12",
        deliveryDate: "2026-08-28",
        closedDate: null,
        surveyEng: "م. كريم",
        notes: "تم الانتهاء من التغليف بالمصنع وجاهز للتوريد بسيارة الشحن غداً.",
        history: [
            { stage: 1, date: "2026-08-10", text: "تسجيل العميل", person: "أ. مريم" },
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
        stage: 5, // In Production
        isClosed: false,
        contractDate: "2026-08-16",
        deliveryDate: "2026-09-02",
        closedDate: null,
        surveyEng: "م. سامح",
        notes: "المرحلة الحالية بالمصنع: اللحام وتفريز مزاريب الأمطار.",
        history: [
            { stage: 1, date: "2026-08-13", text: "تسجيل العميل", person: "أ. محمود" },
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
        stage: 5, // In Production
        isClosed: false,
        contractDate: "2026-08-18",
        deliveryDate: "2026-09-05",
        closedDate: null,
        surveyEng: "م. كريم",
        notes: "تم تقطيع الشرائح والعلب وجاري تجميع محاور الحركة.",
        history: [
            { stage: 1, date: "2026-08-15", text: "تسجيل العميل", person: "أ. رحمة" },
            { stage: 4, date: "2026-08-18", text: "التعاقد", person: "أ. رحمة" },
            { stage: 5, date: "2026-08-21", text: "بدء خط إنتاج الشيش", person: "المصنع" }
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
        stage: 4, // Contract Signed
        isClosed: false,
        contractDate: "2026-08-22",
        deliveryDate: "2026-09-10",
        closedDate: null,
        surveyEng: "م. مصطفى",
        notes: "تم إرسال المقاسات المعتمدة للمصنع وجاري إصدار كارت التشغيل.",
        history: [
            { stage: 1, date: "2026-08-18", text: "تسجيل العميل", person: "أ. فتحي" },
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
        stage: 3, // Quotation & Survey Done
        isClosed: false,
        contractDate: null,
        deliveryDate: null,
        closedDate: null,
        surveyEng: "م. كريم",
        notes: "تم إرسال المقايسة الفنية وبانتظار تحديد موعد التعاقد.",
        history: [
            { stage: 1, date: "2026-08-20", text: "تسجيل العميل", person: "أ. حسام" },
            { stage: 2, date: "2026-08-22", text: "المعاينة الميدانية", person: "م. كريم" },
            { stage: 3, date: "2026-08-24", text: "إصدار عرض السعر والمقايسة الفنية", person: "أ. حسام" }
        ]
    },
    {
        id: "ALX-109",
        name: "أ. يوسف القاضي",
        phone: "01044332211",
        gov: "القليوبية",
        location: "العبور، الحي السادس",
        salesRep: "أ. محمود",
        product: "شبابيك وأبواب UPVC",
        color: "خشابي ماهوجني (Wood)",
        units: "8 وحدات UPVC",
        stage: 2, // Survey Scheduled
        isClosed: false,
        contractDate: null,
        deliveryDate: null,
        closedDate: null,
        surveyEng: "م. سامح",
        notes: "موعد المعاينة محدد غداً الساعة 2 ظهراً لرفع المقاسات.",
        history: [
            { stage: 1, date: "2026-08-23", text: "تسجيل العميل", person: "أ. محمود" },
            { stage: 2, date: "2026-08-25", text: "تنسيق موعد المعاينة ورفع المقاسات", person: "أ. محمود" }
        ]
    },
    {
        id: "ALX-110",
        name: "أ. علاء الدين",
        phone: "01599887700",
        gov: "الجيزة",
        location: "حدائق الأهرام، البوابة الأولى",
        salesRep: "أ. وائل",
        product: "كومبو (UPVC + شتر)",
        color: "أبيض كلاسيك (White)",
        units: "4 شبابيك كومبو",
        stage: 1, // New Lead
        isClosed: false,
        contractDate: null,
        deliveryDate: null,
        closedDate: null,
        surveyEng: "-",
        notes: "عميل مهتم بأنظمة العزل الصوتي للشتر، جاري التواصل لتحديد المعاينة.",
        history: [
            { stage: 1, date: "2026-08-26", text: "تسجيل العميل عبر الحملة الإعلانية", person: "أ. وائل" }
        ]
    },
    {
        id: "ALX-111",
        name: "م. نهى سالم",
        phone: "01144556677",
        gov: "القاهرة",
        location: "المقطم، الهضبة العليا",
        salesRep: "أ. مريم",
        product: "شبابيك وأبواب UPVC",
        color: "أبيض كلاسيك (White)",
        units: "9 شبابيك وأبواب UPVC",
        stage: 8, // Closed
        isClosed: true,
        contractDate: "2026-07-25",
        deliveryDate: "2026-08-12",
        closedDate: "2026-08-15",
        surveyEng: "م. مصطفى",
        notes: "تم التقفيل والتسليم واعتماد محضر الفحص وتسليم شهادة الضمان.",
        history: [
            { stage: 1, date: "2026-07-20", text: "تسجيل العميل", person: "أ. مريم" },
            { stage: 4, date: "2026-07-25", text: "التعاقد", person: "أ. مريم" },
            { stage: 7, date: "2026-08-10", text: "التركيب بالموقع", person: "فريق التركيبات" },
            { stage: 8, date: "2026-08-15", text: "التقفيل النهائي ومحضر الاستلام", person: "م. مصطفى" }
        ]
    },
    {
        id: "ALX-112",
        name: "أ. أشرف قنديل",
        phone: "01033445566",
        gov: "القاهرة",
        location: "مدينتي، B12 فيلا 44",
        salesRep: "أ. رحمة",
        product: "شتر حماية (Shutters)",
        color: "رمادي مودرن (Anthracite)",
        units: "6 شتر كهرباء مواتير فرنسية",
        stage: 7, // Site Installation
        isClosed: false,
        contractDate: "2026-08-10",
        deliveryDate: "2026-08-28",
        closedDate: null,
        surveyEng: "م. كريم",
        notes: "جاري تركيب مواتير الشتر وضبط ميزان الحركة بالموقع.",
        history: [
            { stage: 1, date: "2026-08-06", text: "تسجيل العميل", person: "أ. رحمة" },
            { stage: 4, date: "2026-08-10", text: "اعتماد التعاقد", person: "أ. رحمة" },
            { stage: 7, date: "2026-08-25", text: "بدء التركيبات بالموقع", person: "فريق التركيبات" }
        ]
    }
];

// Technical Quotations list
let quotationsData = [
    { id: "QUOT-2026-01", name: "د. سحر المصري", phone: "01288776655", location: "الزقازيق، الشرقية", salesRep: "أ. حسام", product: "شتر حماية (Shutters)", units: "4 شتر ألومنيوم مصفح مواتير Somfy", date: "2026-08-24", status: "معتمد وجاهز للتعاقد" },
    { id: "QUOT-2026-02", name: "أ. منى الشريف", phone: "01122334455", location: "المنصورة، الدقهلية", salesRep: "أ. فتحي", product: "شبابيك وأبواب UPVC", units: "5 شبابيك قطاع 60 مم تركي دبل", date: "2026-08-20", status: "تم التعاقد" },
    { id: "QUOT-2026-03", name: "أ. يوسف القاضي", phone: "01044332211", location: "العبور، القليوبية", salesRep: "أ. محمود", product: "شبابيك وأبواب UPVC", units: "8 وحدات UPVC خشابي", date: "2026-08-25", status: "قيد المراجعة الفنية" }
];

// Application State
let projects = [];
let currentUser = null;
let currentTheme = 'light';
let charts = {};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    loadProjectsData();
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
    const saved = localStorage.getItem('alumex_pipeline_projects_v3');
    if (saved) {
        try {
            projects = JSON.parse(saved);
        } catch (e) {
            console.error("Error reading saved projects:", e);
            projects = [...DEFAULT_PROJECTS];
        }
    } else {
        projects = [...DEFAULT_PROJECTS];
        saveProjectsData();
    }
}

function saveProjectsData() {
    localStorage.setItem('alumex_pipeline_projects_v3', JSON.stringify(projects));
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

    const title = TAB_TITLES[tabId] || 'منظومة ألوميكس للعمليات';
    const headerTitleEl = document.getElementById('headerPageTitle');
    if (headerTitleEl) {
        headerTitleEl.textContent = title;
    }

    const sidebar = document.getElementById('appSidebar');
    if (sidebar && sidebar.classList.contains('open')) {
        sidebar.classList.remove('open');
    }

    if (tabId === 'tab-master-report') {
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
    const surveyPricing = projects.filter(p => p.stage >= 1 && p.stage <= 3).length;
    const factoryActive = projects.filter(p => p.stage === 5 || p.stage === 6).length;
    const installActive = projects.filter(p => p.stage === 7).length;

    document.getElementById('headerClosedCount').textContent = closed;
    document.getElementById('headerActiveCount').textContent = active;
    document.getElementById('badgeTotalProjects').textContent = total;

    document.getElementById('kpiTotalProjects').textContent = total;
    document.getElementById('kpiTotalProjectsHint').textContent = `${closed} مقفل • ${active} جاري التنفيذ`;
    document.getElementById('kpiSurveyPricing').textContent = surveyPricing;
    document.getElementById('kpiFactoryActive').textContent = factoryActive;
    document.getElementById('kpiInstallActive').textContent = installActive;
    document.getElementById('kpiClosedProjects').textContent = closed;
    
    const closingRate = total > 0 ? ((closed / total) * 100).toFixed(1) : 0;
    document.getElementById('kpiClosingRate').textContent = `نسبة الإنجاز والتقفيل: ${closingRate}%`;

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

function renderMasterTable() {
    const tbody = document.getElementById('masterReportTableBody');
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
            <td><strong class="text-blue">${p.id}</strong></td>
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

// Print Master Operations Report
function printMasterReport() {
    window.print();
}

// Quick One-Click Stage Advance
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

// Stage Advancement Modal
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

// Add & Edit Lead / Project Modal
function openAddLeadModal() {
    document.getElementById('formLeadId').value = '';
    document.getElementById('modalTitleText').textContent = 'تسجيل عميل / مشروع جديد في المنظومة';
    
    const nextNum = projects.length + 101;
    document.getElementById('modalCode').value = `ALX-${nextNum}`;
    document.getElementById('modalName').value = '';
    document.getElementById('modalPhone').value = '';
    document.getElementById('modalGov').value = 'القاهرة';
    document.getElementById('modalLocation').value = '';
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

// Render Factory Job Cards Table
function renderFactoryJobCards() {
    const tbody = document.getElementById('factoryJobCardsTableBody');
    tbody.innerHTML = '';

    const factoryProjects = projects.filter(p => p.stage >= 4);

    if (factoryProjects.length === 0) {
        tbody.innerHTML = '<tr><td colspan="10" class="text-center p-4 text-muted">لا توجد أوامر تشغيل صادرة للمصنع حالياً.</td></tr>';
        return;
    }

    factoryProjects.forEach((p, idx) => {
        let phaseText = "قيد الجدولة والتجهيز";
        let phaseClass = "badge-neutral";

        if (p.stage === 4) { phaseText = "تم إرسال المقاسات - جاهز لخط التقطيع"; phaseClass = "stage-pill stage-4"; }
        else if (p.stage === 5) { phaseText = "جاري التقطيع واللحام وتجميع الزجاج"; phaseClass = "stage-pill stage-5"; }
        else if (p.stage === 6) { phaseText = "تم التصنيع والتغليف - فحص QC معتمد"; phaseClass = "stage-pill stage-6"; }
        else if (p.stage >= 7) { phaseText = "تم التوريد للموقع بنجاح"; phaseClass = "stage-pill stage-8"; }

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong class="text-navy">JOB-${100 + idx + 1}</strong></td>
            <td><strong class="text-blue">${p.id}</strong></td>
            <td><span class="font-bold">${p.name}</span></td>
            <td>${p.product} - ${p.color}</td>
            <td><strong>${p.units}</strong></td>
            <td>${p.contractDate || '2026-08-15'}</td>
            <td><strong class="text-navy">${p.deliveryDate || '2026-09-01'}</strong></td>
            <td><span class="${phaseClass}">${phaseText}</span></td>
            <td>${p.surveyEng || 'م. مصطفى'}</td>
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

// Render Quotations Table
function renderQuotationsTable() {
    const tbody = document.getElementById('quotationsTableBody');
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
    document.getElementById('quotLocation').value = '';
    document.getElementById('quotUnits').value = '6 شبابيك UPVC قطاع 60 مم';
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

// Contract Form Tab Logic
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
    document.getElementById('docInputSource').value = 'إعلانات السوشيال ميديا';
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

// Handover & Warranty Signoff Sheet Logic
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

    const filename = `ALUMEX_Operations_Closing_Report_${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(workbook, filename);
}

// Render Operations & BI Analytics Charts (Chart.js)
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
