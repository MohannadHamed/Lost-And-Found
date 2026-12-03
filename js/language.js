const translations = {
    en: {
        home: "Home",
        about: "About Us",
        howItWorks: "How it works",
        categories: "Categories",
        contact: "Contact Us",
        contactTitle: "Contact",
        report: "Report an item",
        dashboard: "Dashboard",
        login: "Login",
        quickLinks: "Quick Links",
        helping: "Helping people reconnect with their belongings. ♡",
        copyright: "© 2026 Lost & Found. All rights reserved.",
        errorLabel: "ERROR 404",
        oops: "Oops! This page got lost.",
        notFoundText: "We searched everywhere, but the page you're looking for doesn't exist or has moved.",
        backHome: "Back to Home",
        goDashboard: "Go to Dashboard",

        formTitle: "Add New Report",
        formSubtitle: "Enter the details of lost or found item",
        reportType: "Report Type",
        chooseType: "Choose the type",
        lost: "Lost",
        found: "Found",
        itemName: "Item Name",
        itemNamePlaceholder: "example: Airpods",
        category: "Category",
        chooseCategory: "Choose the category",
        electronics: "Electronics",
        bags: "Bags",
        idsCards: "ID & Cards",
        keys: "Keys",
        other: "Other",
        location: "Location",
        locationPlaceholder: "Location of item",
        date: "Date",
        status: "Status",
        open: "Open",
        closed: "Closed",
        contactInfo: "Contact info",
        contactPlaceholder: "Enter your phone number",
        addReport: "Add Report"
    },
    ar: {
        home: "الرئيسية",
        about: "من نحن",
        howItWorks: "طريقة العمل",
        categories: "الفئات",
        contact: "تواصل معنا",
        contactTitle: "تواصل معنا",
        report: "أبلغ عن غرض",
        dashboard: "لوحة التحكم",
        login: "تسجيل الدخول",
        quickLinks: "روابط سريعة",
        helping: "نساعد الناس على استعادة أغراضهم. ♡",
        copyright: "© 2026 Lost & Found. جميع الحقوق محفوظة.",
        errorLabel: "خطأ 404",
        oops: "عذراً! هذه الصفحة ضاعت.",
        notFoundText: "بحثنا في كل مكان، لكن الصفحة التي تبحث عنها غير موجودة أو تم نقلها.",
        backHome: "الرجوع للرئيسية",
        goDashboard: "الذهاب للوحة التحكم",

        formTitle: "إضافة بلاغ جديد",
        formSubtitle: "أدخل تفاصيل الغرض المفقود أو الموجود",
        reportType: "نوع البلاغ",
        chooseType: "اختر النوع",
        lost: "مفقود",
        found: "موجود",
        itemName: "اسم الغرض",
        itemNamePlaceholder: "مثال: AirPods",
        category: "الفئة",
        chooseCategory: "اختر الفئة",
        electronics: "إلكترونيات",
        bags: "شنط",
        idsCards: "بطاقات وهويات",
        keys: "مفاتيح",
        other: "أخرى",
        location: "المكان",
        locationPlaceholder: "مكان الغرض",
        date: "التاريخ",
        status: "الحالة",
        open: "مفتوح",
        closed: "مغلق",
        contactInfo: "معلومات التواصل",
        contactPlaceholder: "أدخل رقم هاتفك",
        addReport: "إضافة بلاغ"
    }
};

function setLanguage(lang) {
    if (!translations[lang]) return;

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";


    document.querySelectorAll("[data-i18n]").forEach(function (el) {
        const key = el.getAttribute("data-i18n");
        if (translations[lang][key] !== undefined) {
            el.textContent = translations[lang][key];
        }
    });


    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
        const key = el.getAttribute("data-i18n-placeholder");
        if (translations[lang][key] !== undefined) {
            el.placeholder = translations[lang][key];
        }
    });

    localStorage.setItem("lang", lang);
}

const langSelect = document.querySelector(".lang-select select");
const savedLang = localStorage.getItem("lang") || "en";

if (langSelect) {
    langSelect.value = savedLang;
    langSelect.addEventListener("change", function (e) {
        setLanguage(e.target.value);
    });
}

setLanguage(savedLang);