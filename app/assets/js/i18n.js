import i18next from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const translations = {
    ar: {
        translation: {
            appName: "متجر Garren",
            navHome: "الرئيسية",
            navProjects: "المشاريع",
            navAdmin: "لوحة التحكم",
            heroTitle: "بوابتك إلى عالم الأدوات الرقمية",
            heroSubtitle: "اكتشف، جرب، واستخدم مجموعة من المشاريع والأدوات المبتكرة المصممة لتعزيز إنتاجيتك وإبداعك.",
            heroCta: "تصفح المشاريع",
            featuresTitle: "لماذا Garren Store؟",
            featuresSubtitle: "نقدم لك تجربة فريدة ومميزات استثنائية.",
            feature1Title: "مشاريع مبتكرة",
            feature1Desc: "مجموعة منتقاة من الأدوات والمشاريع التي تلبي احتياجاتك الرقمية الحديثة.",
            feature2Title: "معاينة حية",
            feature2Desc: "جرّب أي أداة مباشرة من خلال المتصفح قبل استخدامها بشكل كامل.",
            feature3Title: "آمن وموثوق",
            feature3Desc: "جميع المشاريع مفحوصة لضمان تجربة آمنة وخالية من المشاكل.",
            copyright: "الحقوق محفوظة للمطور: طبيب عماد",
            // Projects Page
            projectsTitle: "قائمة المشاريع",
            projectsSubtitle: "تصفح جميع الأدوات والمشاريع المتاحة للاستخدام الفوري.",
            projectUseBtn: "استخدم الأداة",
            projectDetailsBtn: "التفاصيل",
            // Project Details Page
            detailsTitle: "تفاصيل المشروع",
            livePreview: "معاينة حية",
            description: "الوصف",
            tags: "الوسوم",
            useTool: "استخدم الأداة الآن",
            goBack: "العودة للمشاريع"
        }
    },
    en: {
        translation: {
            appName: "Garren Store",
            navHome: "Home",
            navProjects: "Projects",
            navAdmin: "Admin Panel",
            heroTitle: "Your Gateway to the World of Digital Tools",
            heroSubtitle: "Discover, try, and use a collection of innovative projects and tools designed to boost your productivity and creativity.",
            heroCta: "Browse Projects",
            featuresTitle: "Why Garren Store?",
            featuresSubtitle: "We offer you a unique experience and exceptional features.",
            feature1Title: "Innovative Projects",
            feature1Desc: "A curated collection of tools and projects that meet your modern digital needs.",
            feature2Title: "Live Preview",
            feature2Desc: "Try any tool directly from your browser before full use.",
            feature3Title: "Secure & Reliable",
            feature3Desc: "All projects are vetted to ensure a safe and hassle-free experience.",
            copyright: "All rights reserved – Developer: TEBIB IMED",
             // Projects Page
            projectsTitle: "Projects List",
            projectsSubtitle: "Browse all available tools and projects for immediate use.",
            projectUseBtn: "Use Tool",
            projectDetailsBtn: "Details",
            // Project Details Page
            detailsTitle: "Project Details",
            livePreview: "Live Preview",
            description: "Description",
            tags: "Tags",
            useTool: "Use The Tool Now",
            goBack: "Back to Projects"
        }
    }
};

i18next
    .use(LanguageDetector)
    .init({
        debug: false,
        fallbackLng: 'ar',
        resources: translations,
        detection: {
            order: ['localStorage', 'navigator'],
            caches: ['localStorage']
        }
    });

function updateContent() {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (key === 'copyright') {
             document.getElementById('copyright-notice').innerText = i18next.t(key);
        } else {
             element.innerHTML = i18next.t(key);
        }
    });

    const currentLang = i18next.language;
    document.documentElement.lang = currentLang.startsWith('ar') ? 'ar' : 'en';
    document.documentElement.dir = currentLang.startsWith('ar') ? 'rtl' : 'ltr';

    const langIndicator = document.getElementById('lang-indicator');
    if(langIndicator) {
        langIndicator.textContent = currentLang.startsWith('ar') ? 'EN' : 'AR';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const langSwitcher = document.getElementById('lang-switcher');
    if(langSwitcher){
        langSwitcher.addEventListener('click', () => {
            const newLang = i18next.language.startsWith('ar') ? 'en' : 'ar';
            i18next.changeLanguage(newLang, updateContent);
        });
    }
    updateContent();
});

export default i18next;

