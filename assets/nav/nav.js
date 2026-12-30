var NV_SKIP=/^\/(ar\/)?(tools|quote)(\/|$)/.test(location.pathname);
(function(){var h=document.querySelector("header.nv");if(!h)return;
var b=h.querySelector(".nv-burger"),n=h.querySelector(".nv-links");
function setH(){document.documentElement.style.setProperty("--nvh",h.offsetHeight+"px")}setH();addEventListener("resize",setH);
function close(){n.classList.remove("open");b.setAttribute("aria-expanded","false")}
b.addEventListener("click",function(e){e.stopPropagation();if(NV_SKIP&&document.body.classList.contains("nvbot-on"))return;var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o?"true":"false")});
n.addEventListener("click",function(e){if(e.target.closest("a"))close()});
document.addEventListener("click",function(e){if(!h.contains(e.target))close()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
var links={};[].forEach.call(n.querySelectorAll("a[data-k]"),function(a){links[a.getAttribute("data-k")]=a});
function act(k){Object.keys(links).forEach(function(x){links[x].classList.toggle("active",x===k)})}
var p=location.pathname;
if(/^\/((ar\/)?tools|utm|invoice)\//.test(p))act("tools");else if(/^\/products\//.test(p))act("products");else if(/^\/course\//.test(p))act("courses");
else if(/^\/(ar\/)?$/.test(p)&&"IntersectionObserver"in window){
var map=[["products","products"],["tools","tools"],["about","studio"],["founder","founder"]],els=[];
map.forEach(function(m){var e=document.getElementById(m[0]);if(e)els.push([e,m[1]])});
function upd(){var y=innerHeight*0.35,cur=null;els.forEach(function(x){var r=x[0].getBoundingClientRect();if(r.top<=y&&r.bottom>y)cur=x[1]});act(cur)}
addEventListener("scroll",upd,{passive:true});upd()}
})();

/* Night: the hero sun sets, and the site stays night for the session. */
(function(){var r=document.documentElement;
function saved(){try{return sessionStorage.getItem("nilo-night")==="1"}catch(e){return false}}
function set(on){var s=document.querySelector(".sun-btn"),m=document.querySelector(".moon-btn");
if(on){r.setAttribute("data-night","1");r.removeAttribute("data-theme")}
else{r.removeAttribute("data-night");try{if(localStorage.getItem("nw-theme")==="light")r.setAttribute("data-theme","light")}catch(e){}}
try{sessionStorage.setItem("nilo-night",on?"1":"0")}catch(e){}
if(s)s.setAttribute("aria-pressed",on?"true":"false");
if(m){m.hidden=!on;if(on)m.removeAttribute("tabindex");else m.setAttribute("tabindex","-1")}}
if(saved())set(true);
var s=document.querySelector(".sun-btn"),m=document.querySelector(".moon-btn");
if(s)s.addEventListener("click",function(){set(true)});
if(m)m.addEventListener("click",function(){set(false)});})();

/* the river, if the reader asks for it */
(function(){if(document.querySelector("script[data-nile-sound]"))return;var s=document.createElement("script");s.src="/assets/nav/nile-sound.js?v=1";s.defer=true;s.setAttribute("data-nile-sound","");document.head.appendChild(s)})();

/* the header lockup fades out while the footer lockup is on screen, and comes
   back when the footer leaves. The threshold is asymmetric so the boundary
   cannot flicker. */
(function(){var h=document.querySelector("header.nv");if(!h)return;var f=document.querySelector("footer");if(!f)return;
var at=false;
var t=null;
function check(){var vh=window.innerHeight||0;var top=f.getBoundingClientRect().top;
var next=at?(top<vh-8):(top<vh-48);
if(next!==at){at=next;document.documentElement.classList.toggle("nv-foot",at)}}
function soon(){check();clearTimeout(t);t=setTimeout(check,150)}
addEventListener("scroll",soon,{passive:true});addEventListener("resize",soon);addEventListener("load",soon);check();})();

/* the install bar also steps aside while the newsletter block is on screen, so
   the two never sit on top of each other at any width. */
(function(){var n=document.querySelector(".nws");if(!n)return;var at=false;
function check(){var vh=window.innerHeight||0;var r=n.getBoundingClientRect();
var next=r.top<vh-40 && r.bottom>40;
if(next!==at){at=next;document.documentElement.classList.toggle("nv-news",at)}}
function soon(){check()}
addEventListener("scroll",soon,{passive:true});addEventListener("resize",soon);addEventListener("load",soon);check();})();

/* the install banner steps out of the way while the museum wall is on screen:
   the wall's promise is the price of every piece, so nothing may sit over a
   plaque. Same asymmetric threshold as the footer fade, so it cannot flicker. */
(function(){var w=document.getElementById("museum");if(!w)return;
var at=false,t=null;
function check(){var vh=window.innerHeight||0;var r=w.getBoundingClientRect();
var inView=r.top<vh-40&&r.bottom>40;
var next=at?(r.top<vh-8&&r.bottom>8):inView;
if(next!==at){at=next;document.documentElement.classList.toggle("nv-wall",at)}}
function soon(){check();clearTimeout(t);t=setTimeout(check,150)}
addEventListener("scroll",soon,{passive:true});addEventListener("resize",soon);addEventListener("load",soon);check();})();

/* bottom morph navigation: pill + sheet on phones, minimal top bar on desktop.
   Skipped on /tools/ and /quote/ in both languages. Idempotent: nav.js can be
   loaded twice on a page and must still build one pill. */
(function(){
if(window.__nvbotBuilt)return;window.__nvbotBuilt=1;
var skipPill=NV_SKIP;
/* 901-1279px: the top bar keeps a burger instead of a floating pill, since the
   inline row no longer fits twelve items there */
if(!skipPill&&window.matchMedia&&matchMedia("(min-width:901px) and (max-width:1279px)").matches)skipPill=true;
var h=document.querySelector("header.nv");if(!h)return;
var nav=h.querySelector(".nv-links");if(!nav)return;
if(document.querySelector(".nvbot"))return;
var bg=h.querySelector(".nv-burger");
var isAr=/^ar/i.test(document.documentElement.lang||"");
var bot=document.createElement("div");bot.className="nvbot";
var scrim=document.createElement("div");scrim.className="nvbot-scrim";
var sheet=document.createElement("div");sheet.className="nvbot-sheet";sheet.id="nvbot-sheet";
sheet.setAttribute("role","dialog");sheet.setAttribute("aria-modal","true");sheet.setAttribute("aria-label",isAr?"القائمة":"Menu");
sheet.setAttribute("aria-hidden","true");sheet.inert=true;
var ar={studio:"الاستوديو",products:"المنتجات",tools:"الأدوات المجانية",courses:"الكورسات",updates:"التحديثات",shop:"المتجر",founder:"المؤسس",lang:"English"};
var nvsIdx=0;
[].forEach.call(nav.querySelectorAll("a"),function(a){
  var c=a.cloneNode(true);var k=a.getAttribute("data-k");
  var act=c.classList.contains("active");var hasLang=c.classList.contains("lang");
  c.className=act?"active":"";
  c.removeAttribute("aria-expanded");
  if(hasLang){c.classList.add("nvbot-lang")}
  else{
    nvsIdx++;
    var num=document.createElement("i");num.className="nvs-n";num.setAttribute("aria-hidden","true");
    var d=nvsIdx<10?"0"+nvsIdx:String(nvsIdx);
    num.textContent=isAr?d.replace(/[0-9]/g,function(x){return "٠١٢٣٤٥٦٧٨٩".charAt(+x)}):d;
    c.insertBefore(num,c.firstChild);
  }
  sheet.appendChild(c);
});
var langRow=sheet.querySelector("a.nvbot-lang");
var themeRow=document.createElement("button");themeRow.type="button";themeRow.className="nvbot-theme";
themeRow.setAttribute("aria-label",isAr?"تبديل الوضع":"Switch theme");
themeRow.addEventListener("click",function(){if(window.__nwThemeToggle)window.__nwThemeToggle();});
if(langRow)sheet.appendChild(langRow);
/* keep the theme row in view: it goes right under the brand row, before the
   numbered links, so later scripts appending to the sheet cannot bury it */
var firstRow=sheet.children[0];
if(firstRow)sheet.insertBefore(themeRow,firstRow);else sheet.appendChild(themeRow);
var menuLabel=isAr?"القائمة":"Menu",closeLabel=isAr?"إغلاق":"Close";
var pill=null;
if(!skipPill){
pill=document.createElement("button");pill.type="button";pill.className="nvbot-pill";
pill.setAttribute("aria-expanded","false");pill.setAttribute("aria-controls","nvbot-sheet");
pill.setAttribute("aria-label",isAr?"القائمة":"Menu");
pill.innerHTML='<span class="nvbot-orb" aria-hidden="true"></span><b>'+menuLabel+'</b>';
}
bot.appendChild(scrim);bot.appendChild(sheet);if(pill)bot.appendChild(pill);
document.body.insertBefore(bot,document.body.firstChild);
document.body.classList.add("nvbot-on");
if(skipPill&&bg)document.body.classList.add("nvbot-burger");
if(bg){
 bg.setAttribute("aria-controls","nvbot-sheet");bg.setAttribute("aria-label",menuLabel);bg.setAttribute("aria-expanded","false");
 bg.addEventListener("click",function(e){e.stopPropagation();set(!document.body.classList.contains("nvbot-open"))});}
var brandSvg=h.querySelector(".brand svg");
var head=document.createElement("div");head.className="nvs-head";
if(brandSvg)head.appendChild(brandSvg.cloneNode(true));
var nm=document.createElement("b");nm.textContent="Nilowave";head.appendChild(nm);
sheet.insertBefore(head,sheet.firstChild);
var links=[].slice.call(sheet.querySelectorAll("a"));
function set(o){
  document.body.classList.toggle("nvbot-open",o);
  if(pill){pill.setAttribute("aria-expanded",o?"true":"false");pill.querySelector("b").textContent=o?closeLabel:menuLabel}
  else if(bg){bg.setAttribute("aria-expanded",o?"true":"false");bg.setAttribute("aria-label",o?closeLabel:menuLabel)}
  sheet.setAttribute("aria-hidden",o?"false":"true");
  if(o){sheet.inert=false}else{sheet.inert=true}
  if(o&&links[0]){setTimeout(function(){links[0].focus()},60)}
  if(!o&&pill){try{pill.focus()}catch(e){}}
  else if(!o&&bg){try{bg.focus()}catch(e){}}
}
if(pill)pill.addEventListener("click",function(e){e.stopPropagation();set(!document.body.classList.contains("nvbot-open"))});
scrim.addEventListener("click",function(){set(false)});
document.addEventListener("click",function(e){
  if(!document.body.classList.contains("nvbot-open"))return;
  if(e.target.closest(".nvbot-sheet")||e.target.closest(".nvbot-pill"))return;
  set(false);
});
sheet.addEventListener("click",function(e){if(e.target.closest("a"))set(false)});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&document.body.classList.contains("nvbot-open")){set(false);return}
  if(e.key!=="Tab"||!document.body.classList.contains("nvbot-open"))return;
  if(!links.length)return;
  var first=links[0],last=links[links.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
});
addEventListener("resize",function(){if(innerWidth>1279&&document.body.classList.contains("nvbot-open"))set(false)});
})();

/* phones: the sheet is the only menu, so the old hidden links list leaves the
   DOM instead of sitting in every page at 574px with nine unreachable links */
(function(){
if(!window.matchMedia||!matchMedia("(max-width:1279px)").matches)return;
var n=document.querySelector("header.nv .nv-links");
if(n&&n.parentNode)n.parentNode.removeChild(n);
})();
