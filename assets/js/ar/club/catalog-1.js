document.addEventListener('DOMContentLoaded',function(){
  var A=[["global-freelancer-money-tracker","ملف الأموال","$5","/ar/products/global-freelancer-money-tracker/"],
  ["freelancer-invoice-payment-tracker","ملف الفواتير","$6","/ar/products/freelancer-invoice-payment-tracker/"],
  ["freelance-rate-quote-calculator","حاسبة السعر","$7","/ar/products/freelance-rate-quote-calculator/"],
  ["freelancer-starter-pack","حزمة الفريلانسر","$12","/ar/products/freelancer-starter-pack/"],
  ["budget-pricing-kit","الميزانية والتسعير","$7","/ar/products/budget-pricing-kit/"],
  ["cv-cover-letter-pack","السيرة والخطاب","$5","/ar/products/cv-cover-letter-pack/"],
  ["claude-skills-kit","حزمة المهارات","$19","/ar/products/claude-skills-kit/"],
  ["creator-content-os","نظام المحتوى","$5","/ar/products/creator-content-os/"]];
  var B=[["youtube-creator-income-tracker","دخل يوتيوب","$7","/ar/products/youtube-creator-income-tracker/"],
  ["video-editor-asset-pack","حزمة الأصول","$12","/ar/products/video-editor-asset-pack/"],
  ["video-skills-library-en","مكتبة المهارات","$12","/ar/products/video-skills-library-en/"],
  ["etsy-seller-profit-tracker","ملف Etsy","$8","/ar/products/etsy-seller-profit-tracker/"],
  ["rideshare-driver-tracker-cover","سائق النقل","$6","/ar/products/rideshare-driver-tracker/"],
  ["nilowave-architect-calculator","حاسبة المعماري","$9","/ar/products/nilowave-architect-calculator/"],
  ["architect-toolkit-for-claude","حزمة المعماري","$12","/ar/products/architect-toolkit-for-claude/"],
  ["nile-motifs","زخارف النيل","$12","/ar/products/nile-motifs/"]];
  var C=[["games-of-the-pharaohs","ألعاب الفراعنة","$9","/ar/products/games-of-the-pharaohs/"],
  ["eid-pack","حزمة العيد","$7","/ar/products/eid-pack/"],
  ["wedding-budget-planner","مخطط الفرح","$9","/ar/products/wedding-budget-planner/"],
  ["arabic-social-media-kit","التواصل العربي","$9","/ar/products/arabic-social-media-kit/"],
  ["arabic-presentation-templates","العروض العربية","$10","/ar/products/arabic-presentation-templates/"],
  ["arabic-business-set","الأعمال العربية","$15","/ar/products/arabic-business-set/","arabic-business-set.jpg"],
  ["arabic-claude-skills","مهارات عربية","Free","/ar/products/arabic-claude-skills/"],
  ["claude-workbook","الكتاب","Free","/ar/products/claude-workbook/"]];
  function fill(id,list){var el=document.getElementById(id);if(!el)return;
    el.innerHTML=list.map(function(p){return '<a href="'+p[3]+'"><img src="/assets/covers/'+(p[4]||p[0]+'-600.webp')+'" alt="'+p[1]+'" loading="lazy" width="600" height="600"><span class="cap">'+p[1]+'<span class="pr">'+p[2]+'</span></span></a>';}).join('');}
  fill('shelf1',A);fill('shelf2',B);fill('shelf3',C);
});
