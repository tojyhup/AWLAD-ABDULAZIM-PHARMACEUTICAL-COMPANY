/* =========================================
   AWLAD ABDULAZIM - MAIN JAVASCRIPT
   (يشتغل في index.html و products.html)
========================================= */

/* غيّر الرقم ده لرقم الواتساب بتاعك: كود الدولة + الرقم، من غير + ولا أصفار */
/* مثال مصر: 201012345678 */
const WHATSAPP_NUMBER = "249912574857";
/* بيانات التواصل: غيّرها ببياناتك الحقيقية */
const CONTACT = {
    phone: "249912574857",
    email: "bdallhbdalzym880@gmail.com",
    address: {
        en: "Al-Rawda, Omdurman, Khartoum, Sudan",
        ar: " حي الروضه - أمدرمان - الخرطوم"
    },
    hours: {
        en: "Sun - Thu: 9:00 AM - 5:00 PM",
        ar: "الأحد - الخميس: 9:00 ص - 5:00 م"
    }
};


/* 1. MOBILE MENU */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function setMenu(open) {
    navLinks.classList.toggle("show", open);
    const icon = menuToggle.querySelector("i");
    icon.classList.toggle("fa-bars", !open);
    icon.classList.toggle("fa-xmark", open);
}

menuToggle.addEventListener("click", () => {
    setMenu(!navLinks.classList.contains("show"));
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setMenu(false));
});


/* 2. TRANSLATIONS */

const translations = {
    en: {
        "nav-home": "Home",
        "nav-about": "About Us",
        "nav-products": "Products",
        "nav-quotation": "Request a Quotation",
        "nav-contact": "Contact Us",
        "nav-quote": "Request a Quote",

        "hero-tag": "PHARMACEUTICAL PRODUCTS",
        "hero-title": "Quality Healthcare|Starts With Us.",
        "hero-description": "Providing pharmaceutical products with a commitment to quality, reliability and better healthcare solutions.",
        "hero-explore": "Explore Products",
        "stat-products": "Products",
        "stat-Supplies": "Medical Supplies",
        "stat-commitment": "Commitment",
        "hero-image": "Pharmaceutical Solutions",
        "floating-title": "Quality First",
        "floating-desc": "Pharmaceutical Products",

        "cat-label": "OUR SPECIALIZATION",
        "cat-card-desc": "Explore our range of pharmaceutical medicines and products.",
        "explore": "Explore",

        "cat-antibiotic": "Antibiotic",
        "cat-antibacterial": "Antibacterial & Antiprotozoal",
        "cat-pain": "Pain Relief",
        "cat-derma": "Dermatology",
        "request-info": "Request Information",

        "about-label": "ABOUT OUR COMPANY",
        "about-title": "Your Trusted Pharmaceutical Partner.",
        "about-p1": "AWLAD ABDULAZIM MULTI ACTIVITIES CO. LTD is focused on pharmaceutical products and healthcare solutions.",
        "about-p2": "We aim to make pharmaceutical product information accessible and connect customers with our product range.",
        "about-btn": "Contact Our Team",

        "quote-label": "LET'S WORK TOGETHER",
        "quote-title": "Looking for Pharmaceutical Products?",
        "quote-desc": "Fill in the form and your request will be sent to us directly on WhatsApp.",
        "form-name": "Your name",
        "form-phone": "Phone number (optional)",
        "form-choose": "Choose a product",
        "form-other": "Other / Not listed",
        "form-message": "Quantity or any notes",
        "form-send": "Send on WhatsApp",

        "contact-label": "GET IN TOUCH",
        "contact-title": "Contact Our Team",
        "contact-desc": "We are ready to hear from you.",
        "contact-heading": "Let's Connect",
        "contact-text": "Contact us for pharmaceutical inquiries, product information and quotations.",
        "contact-btn": "Chat on WhatsApp",

        "footer-desc": "Pharmaceutical Products",
        "footer-products": "Products",
        "footer-contact": "Contact",

        "wa-intro": "Hello, I would like to request a quotation.",
        "wa-name": "Name",
        "wa-phone": "Phone",
        "wa-product": "Product",
        "wa-notes": "Notes"
    },

    ar: {
        "nav-home": "الرئيسية",
        "nav-about": "من نحن",
        "nav-products": "المنتجات",
        "nav-quotation": "طلب عرض سعر",
        "nav-contact": "تواصل معنا",
        "nav-quote": "اطلب عرض سعر",

        "hero-tag": "المنتجات الدوائية",
        "hero-title": "رعاية صحية أفضل|تبدأ معنا.",
        "hero-description": "نوفر المنتجات الدوائية مع الالتزام بالجودة والموثوقية وحلول رعاية صحية أفضل.",
        "hero-explore": "استكشف المنتجات",
        "stat-products": "منتجات",
        "stat-Supplies": "المستلزمات الطبية ",
        "stat-commitment": "التزام",
        "hero-image": "حلول دوائية",
        "floating-title": "الجودة أولاً",
        "floating-desc": "المنتجات الدوائية",

        "cat-label": "تخصصنا",
        "cat-card-desc": "استكشف مجموعتنا من الأدوية والمنتجات الصيدلانية.",
        "explore": "استكشف",

        "cat-antibiotic": "مضاد حيوي",
        "cat-antibacterial": "مضاد للبكتيريا والطفيليات",
        "cat-pain": "مسكن للألم",
        "cat-derma": "أمراض جلدية",
        "request-info": "اطلب معلومات",

        "about-label": "عن شركتنا",
        "about-title": "شريكك الدوائي الموثوق.",
        "about-p1": "تركّز شركة أولاد عبدالعظيم للأنشطة المتعددة المحدودة على المنتجات الدوائية وحلول الرعاية الصحية.",
        "about-p2": "نهدف إلى تسهيل الوصول لمعلومات المنتجات الدوائية وربط العملاء بمجموعة منتجاتنا.",
        "about-btn": "تواصل مع فريقنا",

        "quote-label": "نعمل معاً",
        "quote-title": "تبحث عن منتجات دوائية؟",
        "quote-desc": "املأ النموذج وسيصلنا طلبك مباشرة على واتساب.",
        "form-name": "الاسم",
        "form-phone": "رقم الهاتف (اختياري)",
        "form-choose": "اختر المنتج",
        "form-other": "غير ذلك / غير مذكور",
        "form-message": "الكمية أو أي ملاحظات",
        "form-send": "إرسال عبر واتساب",

        "contact-label": "ابقَ على تواصل",
        "contact-title": "تواصل مع فريقنا",
        "contact-desc": "يسعدنا استقبال استفساراتكم.",
        "contact-heading": "دعنا نتواصل",
        "contact-text": "تواصل معنا للاستفسارات الدوائية ومعلومات المنتجات وعروض الأسعار.",
        "contact-btn": "تحدث معنا على واتساب",

        "footer-desc": "منتجات دوائية",
        "footer-products": "المنتجات",
        "footer-contact": "تواصل",

        "wa-intro": "مرحباً، أرغب في طلب عرض سعر.",
        "wa-name": "الاسم",
        "wa-phone": "الهاتف",
        "wa-product": "المنتج",
        "wa-notes": "ملاحظات"
    }
};

// دمج الترجمات الإضافية من products.js
Object.assign(translations.en, extraTranslations.en);
Object.assign(translations.en, { "tile-view": "View Products" });
Object.assign(translations.ar, { "tile-view": "عرض المنتجات" });
Object.assign(translations.en, {
    "contact-phone": "Phone",
    "contact-email": "Email",
    "contact-address": "Address",
    "contact-hours": "Working Hours",
    "contact-whatsapp-note": "Prefer WhatsApp? We reply quickly.",
    "footer-tagline": "Pharmaceuticals & Medical Supplies"
  
  
});

Object.assign(translations.ar, {
    "contact-phone": "الهاتف",
    "contact-email": "البريد الإلكتروني",
    "contact-address": "العنوان",
    "contact-hours": "ساعات العمل",
    "contact-whatsapp-note": "تفضل واتساب؟ نرد عليك بسرعة.",
    "footer-tagline": "المنتجات الدوائية والمستلزمات الطبية"
});
Object.assign(translations.en, {
    "why-label": "WHY CHOOSE US",
    "why-title": "Why AWLAD ABDULAZIM",
    "why-desc": "What you can expect when you work with us.",
    "why-1-title": "Quality Products",
    "why-1-text": "Pharmaceutical products from trusted manufacturers.",
    "why-2-title": "Reliable Supply",
    "why-2-text": "Regular and dependable availability of our products.",
    "why-3-title": "Fast Response",
    "why-3-text": "Quick replies to your inquiries and quotation requests."
});

Object.assign(translations.ar, {
    "why-label": "لماذا تختارنا",
    "why-title": "لماذا أولاد عبدالعظيم",
    "why-desc": "ما تتوقعه عند التعامل معنا.",
    "why-1-title": "منتجات عالية الجودة",
    "why-1-text": "منتجات دوائية من مصنّعين موثوقين.",
    "why-2-title": "توريد منتظم",
    "why-2-text": "توفر مستمر ويعتمد عليه لمنتجاتنا.",
    "why-3-title": "استجابة سريعة",
    "why-3-text": "ردود سريعة على استفساراتك وطلبات عروض الأسعار."
});

/* بيانات التواصل في الصفحة */

function applyContact() {
    document.querySelectorAll("[data-contact]").forEach(el => {
        const key = el.dataset.contact;
        const value = CONTACT[key];
        if (!value) return;

        el.textContent = typeof value === "string" ? value : value[currentLanguage];

        const link = el.closest("a");
        if (link && key === "phone") {
            link.href = "tel:" + CONTACT.phone.replace(/[^\d+]/g, "");
        }
        if (link && key === "email") {
            link.href = "mailto:" + CONTACT.email;
        }
    });
}


/* 3. APPLY LANGUAGE */

const languageBtn = document.getElementById("languageBtn");
let currentLanguage = "en";

function applyLanguage(language) {
    const dictionary = translations[language];
    if (!dictionary) return;

    currentLanguage = language;
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("arabic-mode", language === "ar");

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const value = dictionary[el.dataset.i18n];
        if (!value) return;

        if (el.hasAttribute("data-split")) {
            const parts = value.split("|");
            el.textContent = parts[0];
            if (parts[1]) {
                const span = document.createElement("span");
                span.textContent = parts[1];
                el.appendChild(span);
            }
        } else {
            el.textContent = value;
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const value = dictionary[el.dataset.i18nPlaceholder];
        if (value) el.placeholder = value;
    });

    const onProductsPage = !!document.getElementById("productGrid");

    document.title = language === "ar"
        ? (onProductsPage ? "المنتجات | أولاد عبدالعظيم" : "أولاد عبدالعظيم | المنتجات الدوائية")
        : (onProductsPage ? "Products | AWLAD ABDULAZIM" : "AWLAD ABDULAZIM | Pharmaceuticals");

    languageBtn.innerHTML = language === "en"
        ? 'AR <i class="fa-solid fa-globe"></i>'
        : 'EN <i class="fa-solid fa-globe"></i>';
      applyContact();

    try { localStorage.setItem("lang", language); } catch (e) {}
}

languageBtn.addEventListener("click", () => {
    applyLanguage(currentLanguage === "en" ? "ar" : "en");
});


/* 4. WHATSAPP */

document.querySelectorAll("[data-whatsapp]").forEach(link => {
    link.href = "https://wa.me/" + WHATSAPP_NUMBER;
});

// زرار "Request Information" في صفحة المنتجات: يفتح واتساب باسم المنتج
document.addEventListener("click", event => {
    const link = event.target.closest("[data-product]");
    if (!link) return;

    event.preventDefault();

    const message = translations[currentLanguage]["wa-info"] + link.dataset.product;
    const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);

    window.open(url, "_blank", "noopener");
});


/* 5. QUOTE FORM (الرئيسية فقط) */

const productSelect = document.getElementById("qProduct");
const quoteForm = document.getElementById("quoteForm");

function fillProductSelect() {
    // كل منتجات القسمين في القايمة
    Object.values(productsData).flat().forEach(p => {
        const option = document.createElement("option");
        option.value = p.name;
        option.textContent = p.name;
        productSelect.appendChild(option);
    });

    const other = document.createElement("option");
    other.value = "Other";
    other.dataset.i18n = "form-other";
    other.textContent = translations[currentLanguage]["form-other"];
    productSelect.appendChild(other);
}

if (quoteForm && productSelect) {

    quoteForm.addEventListener("submit", event => {
        event.preventDefault();

        const t = translations[currentLanguage];
        const name = document.getElementById("qName").value.trim();
        const phone = document.getElementById("qPhone").value.trim();
        const product = productSelect.value;
        const notes = document.getElementById("qMessage").value.trim();

        const lines = [t["wa-intro"], "", t["wa-name"] + ": " + name];
        if (phone) lines.push(t["wa-phone"] + ": " + phone);
        if (product) lines.push(t["wa-product"] + ": " + product);
        if (notes) lines.push(t["wa-notes"] + ": " + notes);

        const url = "https://wa.me/" + WHATSAPP_NUMBER +
                    "?text=" + encodeURIComponent(lines.join("\n"));

        window.open(url, "_blank", "noopener");
    });

}


/* 6. ACTIVE NAV LINK ON SCROLL (الرئيسية فقط) */

if (document.getElementById("home") && "IntersectionObserver" in window) {

    const navAnchors = navLinks.querySelectorAll("a");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navAnchors.forEach(a => {
                    a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
                });
            }
        });
    }, { rootMargin: "-40% 0px -55% 0px" });

    ["home", "about", "categories", "quotation", "contact"].forEach(id => {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
    });
}


/* 7. INIT */

let savedLanguage = "en";
try { savedLanguage = localStorage.getItem("lang") || "en"; } catch (e) {}
currentLanguage = savedLanguage;

if (productSelect) fillProductSelect();

if (document.getElementById("productGrid")) {

    // صفحة المنتجات: القسم من الرابط ?cat=medicines أو ?cat=supplies
    let category = new URLSearchParams(window.location.search).get("cat");
    if (!productsData[category]) category = "medicines";

    renderProducts(category);

} else {

    applyLanguage(currentLanguage);

}
/* AWLAD ABDULAZIM INTRO CONTROL */

(function () {
    const intro = document.getElementById("brand-intro");
    const skipButton = document.getElementById("intro-skip");

    if (!intro) return;

    const introKey = "awladBrandIntroShown";

    function closeIntro() {
        intro.classList.add("intro-hide");
    }

    // Skip if already shown in this session
    if (sessionStorage.getItem(introKey)) {
        closeIntro();
        return;
    }

    // Mark as shown
    sessionStorage.setItem(introKey, "true");

    // Skip button
    if (skipButton) {
        skipButton.addEventListener("click", closeIntro);
    }

    // Automatic exit
    setTimeout(closeIntro, 2500);

})();
