document.addEventListener('DOMContentLoaded',function(){
  var door=document.getElementById('door');
  function onScroll(){
    if(!door)return;
    var r=door.getBoundingClientRect();
    var h=door.offsetHeight||1;
    var p=Math.min(1,Math.max(0,(-r.top)/(h*0.75)));
    door.style.setProperty('--p',p.toFixed(3));
  }
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  var wall=document.getElementById('wall');
  if(wall){var html='';
    for(var i=1;i<=18;i++){
      var n=('00'+i).slice(-3);
      html+='<div class="brass'+(i===1?' first':'')+'"><span class="num">Nº '+n+'</span><span class="nm">'+(i===1?'Awaiting the first name':'Awaiting a name')+'</span></div>';
    }
    wall.innerHTML=html;}

  var A=[["global-freelancer-money-tracker","Money Tracker","$5","/products/global-freelancer-money-tracker/"],
  ["freelancer-invoice-payment-tracker","Invoice Tracker","$6","/products/freelancer-invoice-payment-tracker/"],
  ["freelance-rate-quote-calculator","Rate & Quote","$7","/products/freelance-rate-quote-calculator/"],
  ["freelancer-starter-pack","Starter Pack","$12","/products/freelancer-starter-pack/"],
  ["budget-pricing-kit","Budget & Pricing","$7","/products/budget-pricing-kit/"],
  ["cv-cover-letter-pack","CV & Cover Letter","$5","/products/cv-cover-letter-pack/"],
  ["claude-skills-kit","Skills Kit","$19","/products/claude-skills-kit/"],
  ["creator-content-os","Content OS","$5","/products/creator-content-os/"]];
  var B=[["youtube-creator-income-tracker","YouTube Income","$7","/products/youtube-creator-income-tracker/"],
  ["video-editor-asset-pack","Asset Pack","$12","/products/video-editor-asset-pack/"],
  ["video-skills-library-en","Skills Library","$12","/products/video-skills-library-en/"],
  ["etsy-seller-profit-tracker","Etsy Tracker","$8","/products/etsy-seller-profit-tracker/"],
  ["rideshare-driver-tracker-cover","Rideshare","$6","/products/rideshare-driver-tracker/"],
  ["nilowave-architect-calculator","Architect Calc","$9","/products/nilowave-architect-calculator/"],
  ["architect-toolkit-for-claude","Architect Toolkit","$12","/products/architect-toolkit-for-claude/"],
  ["nile-motifs","Nile Motifs","$12","/products/nile-motifs/"]];
  var C=[["games-of-the-pharaohs","Games","$9","/products/games-of-the-pharaohs/"],
  ["eid-pack","The Eid Pack","$7","/products/eid-pack/"],
  ["wedding-budget-planner","Wedding Planner","$9","/products/wedding-budget-planner/"],
  ["arabic-social-media-kit","Arabic Social","$9","/products/arabic-social-media-kit/"],
  ["arabic-presentation-templates","Arabic Decks","$10","/products/arabic-presentation-templates/"],
  ["arabic-business-set","Arabic Business Set","$15","/products/arabic-business-set/","arabic-business-set.jpg"],
  ["arabic-claude-skills","Arabic Skills","Free","/products/arabic-claude-skills/"],
  ["claude-workbook","Workbook","Free","/products/claude-workbook/"]];
  function fill(id,list){var el=document.getElementById(id);if(!el)return;
    el.innerHTML=list.map(function(p){return '<a href="'+p[3]+'"><img src="/assets/covers/'+(p[4]||p[0]+'-600.webp')+'" alt="'+p[1]+'" loading="lazy" width="600" height="600"><span class="cap">'+p[1]+'<span class="pr">'+p[2]+'</span></span></a>';}).join('');}
  fill('shelf1',A);fill('shelf2',B);fill('shelf3',C);
});
