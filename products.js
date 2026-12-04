/* =========================================
   PRODUCTS DATA + RENDER
   لإضافة منتج: انسخ سطر وغيّر بياناته
   img = صورة حقيقية | icon = أيقونة | demo:true = منتج تجريبي
========================================= */

const productsData = {

    medicines: [
        { name: "Ticopod-100", desc: "Cefpodoxime Proxetil Tablets IP 100 mg", cat: "cat-antibiotic", img: "ticopod-100.jpg" },
        { name: "Ticopod-200", desc: "Cefpodoxime Proxetil Tablets IP 200 mg", cat: "cat-antibiotic", img: "ticopod-200.jpg" },
        { name: "Ticon-100", desc: "Itraconazole Capsules BP 100 mg", cat: "cat-antifungal", img: "ticon-100.jpg" },
        { name: "Hyotic-B", desc: "Hyoscine Butylbromide & Paracetamol Tablets", cat: "cat-antispasmodic", img: "hyotic-b.jpg" },
        { name: "Risotic", desc: "Risperidone Tablets IP 2 mg", cat: "cat-antipsychotic", img: "risotic.jpg" },
        { name: "Ticoset-MD", desc: "Setron-Domperidone Tablets", cat: "cat-antiemetic", img: "ticoset-md.jpg" },
        { name: "HCQ-200", desc: "Hydroxychloroquine Tablets IP 200 mg", cat: "cat-immuno", img: "hcq-200.jpg" },
        { name: "A-Cin 500", desc: "Amoxicillin Capsules IP 500 mg", cat: "cat-antibiotic", img: "a-cin-500.jpg" },
        { name: "Esidome", desc: "Esomeprazole Capsules IP 40 mg", cat: "cat-gi", img: "esidome.jpg" },
        { name: "Mositon-40/240", desc: "Mosapride Citrate Tablets IP 40 mg / 240 mg", cat: "cat-gi", img: "mositon-40-240.jpg" },
        { name: "Mositon-80/480", desc: "Mosapride Citrate Tablets IP 80 mg / 480 mg", cat: "cat-gi", img: "mositon-80-480.jpg" },
        { name: "Ticolev-750", desc: "Levofloxacin Tablets IP 750 mg", cat: "cat-antibiotic", img: "ticolev-750.jpg" },
        { name: "Ticoxim-200", desc: "Cefixime Tablets IP 200 mg", cat: "cat-antibiotic", img: "ticoxim-200.jpg" },
        { name: "VitD3-60K", desc: "Cholecalciferol Capsules IP 60,000 IU", cat: "cat-vitamin", img: "vitd3-60k.jpg" },
        { name: "Rivatic-10", desc: "Rosuvastatin Tablets IP 10 mg", cat: "cat-cardio", img: "rivatic-10.jpg" },
        { name: "Atotic-20", desc: "Atorvastatin Tablets IP 20 mg", cat: "cat-cardio", img: "atotic-20.jpg" },
        { name: "Ticocim-C-200", desc: "Cefixime & Clavulanic Acid Tablets IP 200 mg", cat: "cat-antibiotic", img: "ticocim-c-200.jpg" },
        { name: "Ticolav-625", desc: "Amoxicillin & Potassium Clavulanate Tablets IP 625 mg", cat: "cat-antibiotic", img: "ticolav-625.jpg" },
        { name: "Amlotic-10", desc: "Amlodipine Tablets IP 10 mg", cat: "cat-cardio", img: "amlotic-10.jpg" },
        { name: "Ticopar", desc: "Paracetamol Tablets IP 500 mg", cat: "cat-pain", img: "ticopar.jpg" }
    ],

        supplies: [
        { name: "Urine Collection Bag – 2000 mL", desc: "Designed for safe and convenient urine collection and measurement.", cat: "cat-supplies", img: "urine-collection-bag-2000ml.jpg" },
        { name: "Two-Way Foley Balloon Catheter", desc: "100% silicone urinary catheter for bladder drainage. Sizes: 12 Fr, 14 Fr, 16 Fr.", cat: "cat-supplies", img: "foley-catheter-2way.jpg" },
        { name: "IV Cannula with Wings and Injection Port", desc: "Designed for intravenous access and fluid administration. Sizes: 22G, 24G.", cat: "cat-supplies", img: "iv-cannula-wings-port.jpg" },
        { name: "Infusion Set Without Air Vent", desc: "Designed for the administration of intravenous fluids and solutions.", cat: "cat-supplies", img: "infusion-set-no-air-vent.jpg" },
        { name: "Sterile Infusion Set (Individually Packed)", desc: "Sterile infusion set supplied in an individual protective pack.", cat: "cat-supplies", img: "sterile-pack-infusion-set.jpg" }
    ]

};


/* ترجمات إضافية (بتتدمج مع ترجمات app.js) */

const extraTranslations = {
    en: {
        "cat-title": "Our Categories",
        "cat-desc": "Choose a category to browse its products.",
        "cat-card-title": "Pharmaceutical Products",
        "cat-supplies-title": "Medical Supplies",
        "cat-supplies-desc": "Essential healthcare and medical supplies.",
        "tab-medicines": "Pharmaceutical Products",
        "tab-supplies": "Medical Supplies",
        "back-home": "Back to Home",
        "page-desc": "Browse the products below and request information on WhatsApp.",
        "cat-pharma": "Pharmaceutical",
        "cat-supplies": "Medical Supplies",
        "cat-antifungal": "Antifungal",
        "cat-antispasmodic": "Antispasmodic & Analgesic",
        "cat-antipsychotic": "Antipsychotic",
        "cat-antiemetic": "Antiemetic",
        "cat-immuno": "Antimalarial & Immunomodulator",
        "cat-gi": "Gastrointestinal",
        "cat-vitamin": "Vitamin",
        "cat-cardio": "Cardiovascular",
        "demo-label": "DEMO PRODUCT",
        "demo-desc": "Product details to be updated",
        "wa-info": "Hello, I would like information about: "
    },
    ar: {
        "cat-title": "أقسامنا",
        "cat-desc": "اختر القسم لعرض منتجاته.",
        "cat-card-title": "الأدوية",
        "cat-supplies-title": "المستلزمات الطبية",
        "cat-supplies-desc": "مستلزمات الرعاية الصحية الأساسية.",
        "tab-medicines": "الأدوية",
        "tab-supplies": "المستلزمات الطبية",
        "back-home": "العودة للرئيسية",
        "page-desc": "تصفح المنتجات واطلب المعلومات عبر واتساب.",
        "cat-pharma": "منتج دوائي",
        "cat-supplies": "مستلزمات طبية",
        "cat-antifungal": "مضاد فطريات",
        "cat-antispasmodic": "مضاد تشنج ومسكن",
        "cat-antipsychotic": "مضاد ذهان",
        "cat-antiemetic": "مضاد قيء",
        "cat-immuno": "مضاد ملاريا ومعدّل مناعة",
        "cat-gi": "الجهاز الهضمي",
        "cat-vitamin": "فيتامين",
        "cat-cardio": "القلب والأوعية",
        "demo-label": "منتج تجريبي",
        "demo-desc": "سيتم تحديث تفاصيل المنتج",
        "wa-info": "مرحباً، أرغب في معلومات عن: "
    }
};


/* عرض منتجات القسم في صفحة products.html */

function renderProducts(category) {

    const grid = document.getElementById("productGrid");
    grid.innerHTML = "";

    productsData[category].forEach(p => {

        const card = document.createElement("article");
        card.className = "product-card";

        const media = p.img
            ? `<img src="${p.img}" alt="${p.name}" loading="lazy">`
            : `<i class="fa-solid ${p.icon}"></i>`;

        const label = p.demo
            ? `<span class="demo-label" data-i18n="demo-label">DEMO PRODUCT</span>`
            : "";

        const desc = p.demo
            ? `<p data-i18n="demo-desc">Product details to be updated</p>`
            : `<p>${p.desc}</p>`;

        card.innerHTML = `
            <div class="product-image">
                ${label}
                ${media}
            </div>
            <div class="product-info">
                <span class="product-category" data-i18n="${p.cat}">${translations.en[p.cat] || ""}</span>
                <h3>${p.name}</h3>
                ${desc}
                <a href="#" data-product="${p.name}">
                    <span data-i18n="request-info">Request Information</span>
                    <i class="fa-brands fa-whatsapp"></i>
                </a>
            </div>
        `;

        grid.appendChild(card);
    });

    // عنوان الصفحة حسب القسم
    document.getElementById("pageTitle").dataset.i18n = "tab-" + category;

    applyLanguage(currentLanguage);
}
