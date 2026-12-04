(function(){
  "use strict";
  var T={
    ar:{brand:"دليل سوريا السياحي",heroTitle:"مواقع التراث العالمي الستة في سوريا",heroText:"دليل مختصر بالعربية والإنجليزية، كل موقع فيه معلومات من اليونسكو ورابط المصدر.",
      notice:"أدرجت اليونسكو مواقع التراث العالمي السورية الستة على قائمة التراث العالمي المعرّض للخطر. تحقق من التعليمات الرسمية الحالية قبل التخطيط لأي زيارة.",
      sitesTitle:"المواقع",searchPh:"ابحث عن موقع",empty:"لا توجد نتائج.",inscribed:"أُدرج عام",unesco:"صفحة اليونسكو",map:"عرض على الخريطة",
      aboutTitle:"عن هذا الدليل",aboutText:"المعلومات مأخوذة من صفحات اليونسكو لكل موقع. لا يتضمن الدليل ساعات عمل أو أرقام تواصل أو أسعاراً لأنها غير مؤكدة من مصدر رسمي.",aboutLink:"قائمة مواقع سوريا لدى اليونسكو",
      footer:"مشروع دليل سياحي ويب. المصدر: whc.unesco.org"},
    en:{brand:"Syria Tourist Guide",heroTitle:"Syria's six World Heritage sites",heroText:"A short Arabic and English guide. Each site has information from UNESCO and a source link.",
      notice:"UNESCO lists all six Syrian World Heritage sites on the List of World Heritage in Danger. Check current official guidance before planning any visit.",
      sitesTitle:"Sites",searchPh:"Search a site",empty:"No results.",inscribed:"Inscribed",unesco:"UNESCO page",map:"View on map",
      aboutTitle:"About this guide",aboutText:"Information comes from the UNESCO page of each site. The guide has no opening hours, phone numbers or prices because they are not confirmed by an official source.",aboutLink:"UNESCO list for Syria",
      footer:"A web tourist guide project. Source: whc.unesco.org"}
  };
  var LANG=localStorage.getItem("stg-lang")||"ar", DATA=[];
  var $=function(s){return document.querySelector(s)};
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
  function safe(u){return /^https:\/\//.test(u)?esc(u):"#"}
  function i18n(){
    document.documentElement.lang=LANG;document.documentElement.dir=LANG==="ar"?"rtl":"ltr";
    document.querySelectorAll("[data-i18n]").forEach(function(e){e.textContent=T[LANG][e.dataset.i18n]});
    document.querySelectorAll("[data-i18n-ph]").forEach(function(e){e.placeholder=T[LANG][e.dataset.i18nPh]});
    $("#langBtn").textContent=LANG==="ar"?"EN":"ع";
    document.title=T[LANG].brand;
  }
  function render(){
    var q=$("#q").value.trim().toLowerCase();
    var list=DATA.filter(function(x){return !q||(x.ar.name+" "+x.en.name).toLowerCase().indexOf(q)>-1});
    $("#empty").classList.toggle("hidden",list.length>0);
    $("#grid").innerHTML=list.map(function(x){var c=x[LANG];
      return '<article class="card"><span class="chip">'+T[LANG].inscribed+' '+esc(x.year)+'</span><h3>'+esc(c.name)+'</h3><p>'+esc(c.text)+'</p><div class="acts">'+
      '<a href="'+safe(x.unesco)+'" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6"/><path d="M10 14L20 4"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>'+T[LANG].unesco+'</a>'+
      '<a href="https://www.openstreetmap.org/search?query='+encodeURIComponent(x.q)+'" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>'+T[LANG].map+'</a></div></article>'}).join("");
  }
  $("#langBtn").addEventListener("click",function(){LANG=LANG==="ar"?"en":"ar";localStorage.setItem("stg-lang",LANG);i18n();render()});
  $("#q").addEventListener("input",render);
  i18n();
  fetch("data.json").then(function(r){return r.json()}).then(function(d){DATA=d;render()}).catch(function(){$("#grid").innerHTML=""});
})();
