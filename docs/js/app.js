(function(){
  "use strict";
  var T={
    ar:{brand:"دليل سوريا السياحي",heroTitle:"دليل المحافظات السورية الأربع عشرة",heroText:"معلومات عن كل محافظة ومواقع التراث العالمي الستة، بالعربية والإنجليزية، مع رابط المصدر لكل معلومة. يعمل دون اتصال بعد أول فتح.",
      notice:"أدرجت اليونسكو مواقع التراث العالمي السورية الستة على قائمة التراث العالمي المعرّض للخطر. تحقق من التعليمات الرسمية الحالية قبل التخطيط لأي زيارة.",
      sitesTitle:"المواقع",searchPh:"ابحث عن موقع",empty:"لا توجد نتائج.",inscribed:"أُدرج عام",install:"تثبيت التطبيق",apk:"تحميل APK",govTitle:"المحافظات الأربع عشرة",govSub:"لكل محافظة مركزها ومعلومات مختصرة عن جغرافيتها وتاريخها وأبرز مواقعها، من ويكيبيديا مع رابط المصدر.",searchGov:"ابحث عن محافظة أو موقع",capital:"المركز",placesTitle:"أبرز المواقع",source:"المصدر",unesco:"صفحة اليونسكو",map:"ابحث على الخريطة",mapPoint:"عرض موقع",mapSource:"إحداثيات اليونسكو",mapChecked:"تاريخ التحقق",mapNote:"النقطة للموقع الأثري ولا تحدد مدخل الزوار أو إتاحة الزيارة.",
      aboutTitle:"عن هذا الدليل",aboutText:"معلومات المواقع من صفحات اليونسكو، ومعلومات المحافظات من صفحات ويكيبيديا. لا يتضمن الدليل ساعات عمل أو أرقام تواصل أو أسعاراً لأنها غير مؤكدة من مصدر رسمي.",aboutLink:"قائمة مواقع سوريا لدى اليونسكو",
      footer:"مشروع دليل سياحي ويب. المصدر: whc.unesco.org"},
    en:{brand:"Syria Tourist Guide",heroTitle:"Guide to Syria's 14 governorates",heroText:"Information on every governorate and the six World Heritage sites, in Arabic and English, with a source link for each. Works offline after the first visit.",
      notice:"UNESCO lists all six Syrian World Heritage sites on the List of World Heritage in Danger. Check current official guidance before planning any visit.",
      sitesTitle:"Sites",searchPh:"Search a site",empty:"No results.",inscribed:"Inscribed",install:"Install app",apk:"Download APK",govTitle:"The 14 governorates",govSub:"Each governorate has its capital and a short note on geography, history and main places, from Wikipedia with a source link.",searchGov:"Search a governorate or place",capital:"Capital",placesTitle:"Main places",source:"Source",unesco:"UNESCO page",map:"Search on map",mapPoint:"Map location:",mapSource:"UNESCO coordinates",mapChecked:"Checked on",mapNote:"A pin marks the heritage site, not a visitor entrance or current access.",
      aboutTitle:"About this guide",aboutText:"Site information comes from UNESCO pages and governorate information from Wikipedia pages. The guide has no opening hours, phone numbers or prices because they are not confirmed by an official source.",aboutLink:"UNESCO list for Syria",
      footer:"A web tourist guide project. Source: whc.unesco.org"}
  };
  var LANG=localStorage.getItem("stg-lang")||"ar", DATA=[], GOV=[];
  var $=function(s){return document.querySelector(s)};
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
  function safe(u){return /^https:\/\//.test(u)?esc(u):"#"}
  function mapSearch(q){return "https://www.openstreetmap.org/search?query="+encodeURIComponent(q)}
  function pointUrl(point){
    var lat=point.lat, lon=point.lon;
    if(!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)return null;
    return "https://www.openstreetmap.org/?mlat="+lat+"&mlon="+lon+"#map=16/"+lat+"/"+lon;
  }
  function mapLink(url,label){return '<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>'}
  function siteMap(site){
    var maps=site.mapPoints, t=T[LANG];
    if(!maps||!Array.isArray(maps.sites)||!maps.sites.length)return mapLink(mapSearch(site.q),t.map);
    var links=maps.sites.map(function(p){var url=pointUrl(p);return mapLink(url||mapSearch(p.q),(url?t.mapPoint:t.map)+' '+p[LANG]);});
    return links.join('')+'</div><div class="map-source">'+mapLink(/^https:\/\/whc\.unesco\.org\/en\/list\/\d+\/maps\/$/.test(maps.source)?maps.source:site.unesco,t.mapSource)+' <span>'+t.mapChecked+' <time datetime="'+esc(maps.verifiedOn)+'" dir="ltr">'+esc(maps.verifiedOn)+'</time></span><small>'+t.mapNote+'</small>';
  }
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
      siteMap(x)+'</div></article>'}).join("");
  }
  function renderGov(){
    var q=$("#gq").value.trim().toLowerCase();
    var list=GOV.filter(function(g){var s=(g.ar+" "+g.en+" "+g.places.map(function(p){return p.ar+" "+p.en}).join(" ")).toLowerCase();return !q||s.indexOf(q)>-1});
    $("#govEmpty").classList.toggle("hidden",list.length>0);
    $("#govGrid").innerHTML=list.map(function(g){
      var en=LANG==="en";
      var pl=g.places.map(function(p){return '<li><b>'+esc(en?p.en:p.ar)+'</b> '+esc(en?p.note_en:p.note_ar)+mapLink(mapSearch(p.en+", Syria"),T[LANG].map)+'</li>'}).join("");
      return '<article class="card"><h3>'+esc(en?g.en+" Governorate":g.ar)+'</h3><span class="cap">'+T[LANG].capital+': '+esc(en?g.capital_en:g.capital_ar)+'</span><p>'+esc(en?g.summary_en:g.summary_ar)+'</p>'+
      (pl?'<ul class="places">'+pl+'</ul>':'')+'<span class="src">'+T[LANG].source+': <a href="'+safe(g.source)+'" target="_blank" rel="noopener">Wikipedia</a></span></article>'}).join("");
  }
  $("#langBtn").addEventListener("click",function(){LANG=LANG==="ar"?"en":"ar";localStorage.setItem("stg-lang",LANG);i18n();render();renderGov()});
  $("#q").addEventListener("input",render);
  $("#gq").addEventListener("input",renderGov);
  var dp=null;
  window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();dp=e;$("#installBtn").classList.remove("hidden")});
  $("#installBtn").addEventListener("click",function(){if(dp){dp.prompt();dp=null;$("#installBtn").classList.add("hidden")}});
  if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(function(){});
  fetch("governorates.json").then(function(r){return r.json()}).then(function(d){GOV=d;renderGov()}).catch(function(){});
  i18n();
  fetch("data.json").then(function(r){return r.json()}).then(function(d){DATA=d;render()}).catch(function(){$("#grid").innerHTML=""});
})();
