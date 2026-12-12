/* AutoPilih starter catalogue. Replace sample records with verified products and approved affiliate URLs. */
const catalog = [
 {id:"keyboard",category:"gaming",icon:"⌨",name:"Keyboard Gaming",en:"Gaming Keyboards",desc:"Panduan memilih keyboard untuk bermain dan bekerja.",descEn:"A guide to choosing a keyboard for gaming and work.",tag:"Gaming",url:"#",featured:true},
 {id:"mouse",category:"gaming",icon:"⌖",name:"Mouse Gaming",en:"Gaming Mice",desc:"Bandingkan sensor, bentuk, konektivitas, dan kenyamanan.",descEn:"Compare sensor, shape, connectivity, and comfort.",tag:"Gaming",url:"#",featured:true},
 {id:"headset",category:"gaming",icon:"◖",name:"Headset & Audio",en:"Headsets & Audio",desc:"Temukan audio yang sesuai untuk game, meeting, dan hiburan.",descEn:"Find audio for gaming, meetings, and entertainment.",tag:"Gaming",url:"#",featured:true},
 {id:"aitools",category:"ai",icon:"✧",name:"AI Tools",en:"AI Tools",desc:"Jelajahi tools AI untuk produktivitas, desain, dan bisnis.",descEn:"Explore AI tools for productivity, design, and business.",tag:"AI & Software",url:"#",featured:true},
 {id:"hosting",category:"software",icon:"⌘",name:"Hosting & Website",en:"Hosting & Websites",desc:"Panduan domain, hosting, dan pembuat website.",descEn:"Guides to domains, hosting, and website builders.",tag:"Software",url:"#",featured:true},
 {id:"accessories",category:"daily",icon:"◈",name:"Aksesori Harian",en:"Everyday Accessories",desc:"Pilihan perangkat praktis untuk aktivitas sehari-hari.",descEn:"Practical gear for everyday activities.",tag:"Daily Gear",url:"#",featured:true}
];
const categories = [
 {id:"gaming",icon:"⌘",name:"Gaming & PC",en:"Gaming & PC",desc:"Perangkat gaming dan komputer",descEn:"Gaming and computer gear"},
 {id:"ai",icon:"✧",name:"AI & Software",en:"AI & Software",desc:"Aplikasi dan tools digital",descEn:"Apps and digital tools"},
 {id:"software",icon:"▣",name:"Web & Hosting",en:"Web & Hosting",desc:"Layanan untuk membangun online",descEn:"Services to build online"},
 {id:"daily",icon:"◈",name:"Daily Gear",en:"Daily Gear",desc:"Produk untuk kebutuhan harian",descEn:"Products for everyday needs"}
];
const translations = {
 id:{
 announcement:"Rekomendasi yang lebih cerdas dimulai dari sini.",navExplore:"Jelajahi",navRecs:"Rekomendasi",navAbout:"Tentang",navContact:"Kontak",navStart:"Mulai memilih",
 heroEyebrow:"PANDUAN PILIHAN LEBIH CERDAS",heroTitle:'Temukan yang tepat.<br><span class="gradient-text">Pilih dengan yakin.</span>',heroText:"Panduan praktis, rekomendasi, dan perbandingan untuk membantu Anda memilih produk yang sesuai kebutuhan dan anggaran.",searchPlaceholder:"Cari produk, kategori, atau kebutuhan...",searchButton:"Cari",heroProof:"Fokus pada kebutuhan, fitur, dan nilai terbaik.",smartChoice:"Pilihan cerdas",smartChoiceSub:"Bandingkan sebelum membeli",matchLabel:"PILIHAN TERBAIK UNTUK ANDA",smartCompare:"Perbandingan mudah",smartCompareSub:"Fitur • Harga • Kebutuhan",clearGuide:"Panduan jelas",clearGuideSub:"Lebih yakin mengambil keputusan",trustText:"Jelajahi pilihan berdasarkan kebutuhan Anda",exploreEyebrow:"JELAJAHI KATEGORI",exploreTitle:"Apa yang sedang Anda cari?",exploreText:"Mulai dari kategori yang paling sesuai dengan kebutuhan Anda.",recEyebrow:"PILIHAN EDITOR",recTitle:"Rekomendasi untuk dipertimbangkan",recText:"Contoh katalog awal. Lengkapi data dan tautan afiliasi sebelum dipublikasikan.",allCategories:"Semua kategori",empty:"Belum ada produk yang cocok. Coba kata kunci lain.",compareEyebrow:"BELUM YAKIN?",compareTitle:"Bandingkan sebelum memutuskan.",compareText:"Pilih produk untuk melihat perbedaan fitur, keunggulan, dan hal yang perlu dipertimbangkan.",compareCta:"Lihat cara membandingkan",howEyebrow:"CARA KERJA",howTitle:"Pilih dengan 3 langkah sederhana",step1Title:"Temukan kebutuhan",step1Text:"Cari kategori atau produk sesuai kebutuhan dan anggaran Anda.",step2Title:"Bandingkan pilihan",step2Text:"Perhatikan fitur, kecocokan, kelebihan, dan kekurangannya.",step3Title:"Pilih dengan yakin",step3Text:"Kunjungi penjual melalui tautan yang tersedia dan periksa detail terbaru.",footerTag:"Temukan yang tepat. Pilih dengan yakin.",privacy:"Kebijakan Privasi",disclosure:"Disclosure Afiliasi",rights:"Hak cipta dilindungi.",footerNote:"Informasi dapat berubah. Periksa detail pada penjual.",viewGuide:"Lihat panduan",compare:"Bandingkan",categoryLabel:"Kategori"
 },
 en:{
 announcement:"Smarter recommendations start here.",navExplore:"Explore",navRecs:"Recommendations",navAbout:"About",navContact:"Contact",navStart:"Start exploring",
 heroEyebrow:"A SMARTER WAY TO CHOOSE",heroTitle:'Find the right fit.<br><span class="gradient-text">Choose with confidence.</span>',heroText:"Practical guides, recommendations, and comparisons to help you choose products that fit your needs and budget.",searchPlaceholder:"Search products, categories, or needs...",searchButton:"Search",heroProof:"Focused on needs, features, and value.",smartChoice:"Smart choice",smartChoiceSub:"Compare before you buy",matchLabel:"YOUR BEST MATCH",smartCompare:"Easy comparison",smartCompareSub:"Features • Price • Needs",clearGuide:"Clear guidance",clearGuideSub:"Make confident decisions",trustText:"Explore options based on what you need",exploreEyebrow:"EXPLORE CATEGORIES",exploreTitle:"What are you looking for?",exploreText:"Start with the category that best fits your needs.",recEyebrow:"EDITOR'S PICKS",recTitle:"Recommendations to explore",recText:"Starter catalogue examples. Verify product data and add affiliate links before publishing.",allCategories:"All categories",empty:"No matching items. Try another search.",compareEyebrow:"STILL DECIDING?",compareTitle:"Compare before you decide.",compareText:"Explore differences in features, strengths, and considerations.",compareCta:"How comparison works",howEyebrow:"HOW IT WORKS",howTitle:"Choose in 3 simple steps",step1Title:"Identify your needs",step1Text:"Search for a category or product that fits your needs and budget.",step2Title:"Compare options",step2Text:"Review features, fit, strengths, and trade-offs.",step3Title:"Choose confidently",step3Text:"Visit the seller using the available link and verify the latest details.",footerTag:"Find Better. Choose Smarter.",privacy:"Privacy Policy",disclosure:"Affiliate Disclosure",rights:"All rights reserved.",footerNote:"Information may change. Verify details with the seller.",viewGuide:"View guide",compare:"Compare",categoryLabel:"Category"
 }
};
let language = localStorage.getItem("autopilih-language") || "id";
let activeCategory = "all";
let searchTerm = "";
const t = key => translations[language][key] || key;
function applyLanguage(){
 document.documentElement.lang=language;
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[language][key])el.innerHTML=translations[language][key]});
 document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{el.placeholder=t(el.dataset.i18nPlaceholder)});
 const btn=document.getElementById("langToggle");if(btn)btn.textContent=language==="id"?"EN":"ID";
 renderCategories();renderProducts();
}
function renderCategories(){
 const grid=document.getElementById("categoryGrid");if(!grid)return;
 grid.innerHTML=categories.map(c=>`<button class="category-card" data-category="${c.id}"><span class="category-icon">${c.icon}</span><h3>${language==="id"?c.name:c.en}</h3><p>${language==="id"?c.desc:c.descEn}</p></button>`).join("");
 grid.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{activeCategory=b.dataset.category;const filter=document.getElementById("categoryFilter");if(filter)filter.value=activeCategory;renderProducts();document.getElementById("recommendations").scrollIntoView({behavior:"smooth"})}));
 const filter=document.getElementById("categoryFilter");if(filter){const old=filter.value;filter.innerHTML=`<option value="all">${t("allCategories")}</option>`+categories.map(c=>`<option value="${c.id}">${language==="id"?c.name:c.en}</option>`).join("");filter.value=categories.some(c=>c.id===old)?old:"all";}
}
function renderProducts(){
 const grid=document.getElementById("productGrid");if(!grid)return;
 const items=catalog.filter(p=>(activeCategory==="all"||p.category===activeCategory)&&(`${p.name} ${p.en} ${p.desc} ${p.descEn} ${p.tag}`).toLowerCase().includes(searchTerm));
 grid.innerHTML=items.map(p=>`<article class="product-card"><div class="product-visual" aria-hidden="true">${p.icon}</div><div class="product-info"><span class="product-tag">${p.tag}</span><h3>${language==="id"?p.name:p.en}</h3><p>${language==="id"?p.desc:p.descEn}</p><div class="product-actions"><a href="guides/${p.id}.html">${t("viewGuide")}</a><button type="button" onclick="location.href='compare.html'">${t("compare")}</button></div></div></article>`).join("");
 const empty=document.getElementById("emptyState");if(empty)empty.classList.toggle("hidden",items.length!==0);
}
function doSearch(){const input=document.getElementById("searchInput");searchTerm=(input?.value||"").trim().toLowerCase();activeCategory="all";const f=document.getElementById("categoryFilter");if(f)f.value="all";renderProducts();document.getElementById("recommendations").scrollIntoView({behavior:"smooth"});}
document.addEventListener("DOMContentLoaded",()=>{
 document.getElementById("year").textContent=new Date().getFullYear();
 document.getElementById("langToggle")?.addEventListener("click",()=>{language=language==="id"?"en":"id";localStorage.setItem("autopilih-language",language);applyLanguage()});
 document.getElementById("searchButton")?.addEventListener("click",doSearch);
 document.getElementById("searchInput")?.addEventListener("keydown",e=>{if(e.key==="Enter")doSearch()});
 document.getElementById("categoryFilter")?.addEventListener("change",e=>{activeCategory=e.target.value;renderProducts()});
 document.getElementById("menuToggle")?.addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
 applyLanguage();
});
