/* Quote Check — reads the text you paste and names what a client will ask about.
   Twelve rules, all local. No network, no storage. */
(function(){
  'use strict';
  var RULES = [
    {id:'validity', title:'No validity date',
     why:'A quote with no end date is a price you are still holding to in six months.',
     test:function(t){ return !/(valid (until|for|till)|expires?|validity|quote date)/i.test(t) && !/\b\d{1,2}[\/.\-]\d{1,2}[\/.\-]\d{2,4}\b/.test(t); },
     href:'/quote/', link:'Build one with a validity date'},
    {id:'terms', title:'No payment terms',
     why:'Nothing says when you get paid or how much up front. That is the question that stalls the yes.',
     test:function(t){ return !/(payment|pay (within|by|on)|deposit|advance|upfront|up front|due on|net \d+|instal?ments?)/i.test(t); },
     href:'/invoice/', link:'Turn it into an invoice with terms'},
    {id:'scope', title:'No scope or deliverables',
     why:'Without a list of what is included, everything the client thinks of becomes included.',
     test:function(t){ return !/(scope|includes?|included|deliverables?|what you get|the work)/i.test(t); },
     href:'/tools/contract-generator/', link:'Write the scope into a contract'},
    {id:'breakdown', title:'One price, no breakdown',
     why:'A single figure invites a counter-offer on the whole thing. Line items let the client remove a line instead.',
     test:function(t){ var items=(t.match(/^\s*(?:[-•*]|\d+[.)])\s+\S+/gm)||[]).length; return items<3; },
     href:'/quote/', link:'Itemise it'},
    {id:'timeline', title:'No delivery date',
     why:'A price with no date is a promise to deliver sometime, which is how a job runs for months.',
     test:function(t){ return !/(delivery|deliver by|deadline|timeline|turnaround|weeks?|working days?|by \w+day)/i.test(t); },
     href:'/quote/', link:'Add a delivery date'},
    {id:'revisions', title:'No revision limit',
     why:'"Reasonable revisions" means unlimited. Say how many rounds are included and what another costs.',
     test:function(t){ return !/(revisions?|rounds? of (changes|edits)|amendments?)/i.test(t); },
     href:'/tools/contract-generator/', link:'Put a revision limit in writing'},
    {id:'currency', title:'A price with no currency',
     why:'A number on its own is not a price. If the client is in another country they will read it in theirs.',
     test:function(t){ return /\d/.test(t) && !/(EGP|USD|EUR|GBP|SAR|AED|ج\.?م|جنيه|دولار|يورو|\$|€|£|﷼)/i.test(t); },
     href:'/tools/fee-calculator/', link:'Work out the currency and the fees'},
    {id:'client', title:'The client is not named',
     why:'A quote addressed to nobody can be forwarded to anybody, and it reads as a template.',
     test:function(t){ return !/(client|prepared for|to:|attn|customer|company name)/i.test(t); },
     href:'/quote/', link:'Address it to a client'},
    {id:'sender', title:'You are not named',
     why:'The document has no name, no business and no contact block, so the client cannot check who is quoting.',
     test:function(t){ return !/(from:|prepared by|issued by|freelancer|studio|signed)/i.test(t); },
     href:'/quote/', link:'Add your details'},
    {id:'tax', title:'Tax is not mentioned',
     why:'Silence on tax is read as "price includes it" by one side and "plus tax" by the other.',
     test:function(t){ return !/(tax|vat|ضريبة|sales tax|gst)/i.test(t); },
     href:'/invoice/', link:'State the tax position'},
    {id:'placeholder', title:'Placeholder text left in',
     why:'A bracket, a TBD or an XXX on the page tells the client the document was not read before it was sent.',
     test:function(t){ return /(\[[^\]]{0,40}\]|TBD|TBC|XXX|lorem ipsum|insert |your name here)/i.test(t); },
     href:'/quote/', link:'Fill it in and regenerate'},
    {id:'contact', title:'No way to reach you',
     why:'A quote with no email or phone makes the client look you up, and half of them stop there.',
     test:function(t){ return !/(@|\+?\d[\d\s().-]{7,}\d|wa\.me|t\.me)/.test(t); },
     href:'/tools/email-signature/', link:'Make a signature block'}
  ];
  var $=function(id){return document.getElementById(id)};
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
  function run(){
    var raw=$('txt').value||'';
    var t=raw.trim();
    var box=$('res');
    if(t.length<20){ box.innerHTML='<p class="count">Paste a quote first: a few lines is enough.</p>'; return; }
    var hits=RULES.filter(function(r){ try{ return r.test(t) }catch(e){ return false } });
    if(!hits.length){
      box.innerHTML='<div class="note ok"><span class="n">✓</span><div><b>None of the twelve fired.</b><p>That is not a verdict on the price, only that the things clients usually ask about are all addressed.</p></div></div>';
      return;
    }
    var html='<p class="count">'+hits.length+' of 12: what a client will ask about.</p>';
    hits.forEach(function(r,i){
      html+='<div class="note"><span class="n">'+(i+1)+'</span><div><b>'+esc(r.title)+'</b><p>'+esc(r.why)+' <a href="'+r.href+'">'+esc(r.link)+'</a>.</p></div></div>';
    });
    box.innerHTML=html;
  }
  var EX='Quote for website redesign\n\nClient: Cairo bakery\nPrice: 18000\n\nHome page, menu page, contact page. I will send designs and then build them. Payment on delivery.\n\nThanks,\nMohamed';
  document.addEventListener('DOMContentLoaded',function(){
    $('check').addEventListener('click',run);
    $('ex').addEventListener('click',function(){ $('txt').value=EX; run(); });
    $('txt').addEventListener('input',function(){ if($('txt').value.trim().length>40) run(); });
  });
})();
