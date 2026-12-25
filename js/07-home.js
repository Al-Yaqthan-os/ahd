/* ===================== navy & gold home screen ===================== */
(function(){
const BADGE={khw:['الأكثر طلباً','hot'],khd:['جديد','new'],shc:['حصري','vip'],mwl:['جاهز للتسليم','ready'],brk:['أسعار مميزة','deal'],azb:['إطلاق جديد','new'],amr:['سكن ميسّر','deal'],jqm:['إطلاق جديد','new'],mrb:['إطلالة ساحلية','vip'],rbb:['إطلاق جديد','new'],mdk:['قرب جامع السلطان قابوس','hot']};
const SLIDES=[['مرحباً بك','اكتشف المشاريع العقارية المتاحة لك'],['شقتك محمية حتى التسليم','وزارة الإسكان تسجّل كل دفعة على عقدك'],['ادفع بالطريقة اللي تناسبك','خصم مباشر، استقطاع من الراتب، أو سداد يدوي']];
const heroArt=`<svg class="hh-art" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14275A"/><stop offset=".45" stop-color="#4B4F86"/><stop offset=".75" stop-color="#C98A6B"/><stop offset="1" stop-color="#F3C27A"/></linearGradient>
<radialGradient id="hsun" cx=".3" cy=".78" r=".35"><stop offset="0" stop-color="#FFE6B0" stop-opacity=".9"/><stop offset="1" stop-color="#FFE6B0" stop-opacity="0"/></radialGradient>
<linearGradient id="hfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E1C42" stop-opacity=".92"/><stop offset=".55" stop-color="#0E1C42" stop-opacity=".25"/><stop offset="1" stop-color="#0E1C42" stop-opacity="0"/></linearGradient>
<linearGradient id="hgold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F3D88C"/><stop offset="1" stop-color="#B8862F"/></linearGradient></defs>
<rect width="400" height="240" fill="url(#hsky)"/><rect width="400" height="240" fill="url(#hsun)"/>
<path d="M0 170 L40 128 L70 146 L110 100 L150 140 L185 112 L230 150 L270 118 L310 146 L350 108 L400 140 V240 H0Z" fill="#6D5A82" opacity=".75"/>
<path d="M0 186 L30 160 L62 174 L98 136 L138 172 L176 150 L214 178 L252 154 L296 182 L340 156 L400 178 V240 H0Z" fill="#8A6457"/>
<path d="M0 200 L48 184 L96 196 L150 180 L210 198 L262 186 L320 200 L400 190 V240 H0Z" fill="#6B4B42" opacity=".8"/>
<g fill="#F4EEE2">${[[18,198,22,14],[40,192,18,20],[60,200,26,12],[84,194,16,18],[102,199,20,13]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/><rect x="${x+4}" y="${y+4}" width="4" height="5" fill="#C9A46A"/>`).join('')}</g>
<g transform="translate(266 150)"><rect x="0" y="34" width="96" height="44" fill="#D9B47A"/><rect x="0" y="34" width="96" height="6" fill="#C79E62"/>
${Array.from({length:12},(_,i)=>`<rect x="${i*8}" y="28" width="5" height="7" fill="#D9B47A"/>`).join('')}
<rect x="-6" y="10" width="26" height="68" fill="#E2C08A"/>${[0,8,16].map(x=>`<rect x="${-6+x}" y="4" width="6" height="7" fill="#E2C08A"/>`).join('')}
<rect x="70" y="0" width="30" height="78" fill="#E2C08A"/>${[0,8,16,24].map(x=>`<rect x="${70+x}" y="-6" width="6" height="7" fill="#E2C08A"/>`).join('')}
<rect x="40" y="50" width="14" height="28" rx="7" fill="#7A5634"/><rect x="5" y="30" width="4" height="9" fill="#7A5634"/><rect x="82" y="22" width="4" height="10" fill="#7A5634"/>
<line x1="85" y1="-6" x2="85" y2="-40" stroke="#5B4636" stroke-width="1.6"/><rect x="86" y="-40" width="7" height="16" fill="#C8102E"/><rect x="93" y="-40" width="17" height="5.3" fill="#FFFFFF"/><rect x="93" y="-34.7" width="17" height="5.4" fill="#C8102E"/><rect x="93" y="-29.3" width="17" height="5.3" fill="#00843D"/></g>
${[[140,210,1],[160,206,.9],[240,212,1.1],[372,214,.9]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 C1 -14 -1 -26 2 -38" stroke="#5B4636" stroke-width="2.4" fill="none"/>${[-60,-25,10,45,80,120,160].map(a=>`<path d="M2 -38 q ${Math.cos(a*Math.PI/180)*9} ${Math.sin(a*Math.PI/180)*9-6} ${Math.cos(a*Math.PI/180)*17} ${Math.sin(a*Math.PI/180)*17}" stroke="#3E6B3A" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}</g>`).join('')}
<rect y="214" width="400" height="26" fill="#C9A46A"/>
<rect width="400" height="240" fill="url(#hfade)"/>
<path d="M300 0 C 360 40, 380 70, 400 76" stroke="url(#hgold)" stroke-width="3" fill="none" opacity=".9"/><path d="M0 238 C 90 196, 200 205, 260 240" stroke="url(#hgold)" stroke-width="2" fill="none" opacity=".55"/></svg>`;
const arches=`<svg class="arches" viewBox="0 0 400 90" aria-hidden="true"><path d="M0 70 C 90 30, 200 40, 290 74" stroke="url(#hgold2)" stroke-width="3" fill="none"/><defs><linearGradient id="hgold2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F3D88C"/><stop offset="1" stop-color="#B8862F"/></linearGradient></defs>
<g fill="none" stroke="#C9A04A" stroke-width="1.4" opacity=".55"><path d="M250 88 V58 a20 20 0 0 1 40 0 V88"/><path d="M296 88 V40 a26 26 0 0 1 52 0 V88"/><path d="M354 88 V58 a20 20 0 0 1 40 0 V88"/><path d="M240 88 H400"/><path d="M262 88 V64 a8 8 0 0 1 16 0 V88"/><path d="M310 88 V48 a12 12 0 0 1 24 0 V88"/></g>
${[[230,88],[392,88]].map(([x,y])=>`<g transform="translate(${x} ${y})" stroke="#C9A04A" stroke-width="1.4" fill="none" opacity=".55"><path d="M0 0 C1 -12 0 -22 2 -30"/>${[-50,-15,20,60,110,150].map(a=>`<path d="M2 -30 q ${Math.cos(a*Math.PI/180)*7} ${Math.sin(a*Math.PI/180)*7-4} ${Math.cos(a*Math.PI/180)*13} ${Math.sin(a*Math.PI/180)*13}"/>`).join('')}</g>`).join('')}</svg>`;

const meUser=()=>S.session&&S.users[S.session.id];
SC['inv-home']=()=>{
  const u=meUser(), first=u?u.name.split(' ')[0]:'', unread=S.notifs.filter(n=>n.to.includes('investor')&&n.u===S.as&&!n.r.investor).length, sl=S.slide||0;
  const projs=Object.entries(PROJECTS); const totalAv=projs.reduce((a,[k])=>a+projStats(k).av,0);
  const sum=S.reserved?{t:'ملخص شقتي',i:'home',stats:[[`${Math.round(paid()/price()*100)}%`,'مدفوع','wallet'],[N(paid()),'المدفوع (ر.ع)','check'],[N(remaining()),'المتبقي (ر.ع)','cal']],btn:['عرض الدفعات','payments'],sub:`الشقة ${uNo(S.unit)} · ${projOf(S.unit).name}`}
    :{t:'ملخص المشاريع',i:'bldg',stats:[[projs.length,'المشاريع','bldg'],[Object.keys(BLDG).length,'المباني','home']],btn:['عرض جميع المشاريع','projects'],sub:'مشاريع معتمدة من وزارة الإسكان'};
  const tourId=S.unit||'A-7';
  return {noTop:true,body:`<section class="home-hero">${heroArt}
   <div class="hh-top"><div class="hh-btns"><button class="hh-ic" data-go="profile" aria-label="حسابي">${ic('user',22)}</button></div>
     <div class="hh-logo"><div class="hh-name"><span class="mark"></span><b class="keep-ar">البيع على الخارطة</b></div><span>خدمة مقترحة ضمن منصة أملاك</span></div>
     <button class="hh-ic hh-lang" data-act="lang" aria-label="${S.lang==='en'?'العربية':'English'}">${S.lang==='en'?'ع':'EN'}</button></div>
   <div class="hh-text" id="hhText"><h1>${SLIDES[sl][0]}${sl===0&&first?`، ${esc(first)}`:''}</h1><p>${SLIDES[sl][1]}</p></div>
   <div class="hh-dots">${SLIDES.map((_,i)=>`<button class="${i===sl?'on':''}" data-act="slide" data-i="${i}" aria-label="${i+1}"></button>`).join('')}</div></section>
  <form class="hsearch" id="hsearch" role="search"><button type="button" class="hfilter" data-go="projects" aria-label="الفلاتر">${ic('sliders',22)}</button>
   <label class="hs-in">${ic('search',20)}<input id="hq" type="search" placeholder="ابحث عن مشروع أو منطقة..." autocomplete="off"></label></form>
  <div class="sec">الخدمات الرئيسية</div>
  <div class="svc3 svc2">
   <button class="svc on" data-go="projects"><span class="svc-i">${ic('bldg',34)}</span><b>المشاريع العقارية</b><span class="chev">${ic('next',14)}</span></button>
   <button class="svc" data-go="${S.reserved?'payments':'projects'}"><span class="svc-i">${ic('wallet',34)}</span><b>خطط السداد</b><span class="chev">${ic('next',14)}</span></button></div>
  <div class="sumcard"><div class="sc-body"><div class="sc-head">${ic(sum.i,22)}<b>${sum.t}</b></div><div class="sc-sub">${sum.sub}</div>
    <div class="sc-stats" style="grid-template-columns:repeat(${sum.stats.length},1fr)">${sum.stats.map(([v,l,i])=>`<div><b class="num">${v}</b><span>${l}</span>${ic(i,18)}</div>`).join('')}</div>
    <button class="btn primary sm" data-go="${sum.btn[1]}">${sum.btn[0]} ${ic('next',14)}</button></div>
   <div class="sc-img">${window.phImg?`<img src="${phImg('building')}" alt="">`:''}</div></div>
  ${S.reserved?`<button class="nextstep" data-go="${nextStep()[1]}"><span class="ns-i">${ic('pin',18)}</span><span style="flex:1;min-width:0"><span class="label">الخطوة التالية</span><b>${nextStep()[0]}</b></span>${ic('next',16)}</button>`:''}
  <div class="sec">أحدث المشاريع <a data-go="projects">عرض الكل ${ic('next',12)}</a></div>
  <div class="hscroll">${projs.map(([k,p])=>{const s=projStats(k),fav=(S.favs||[]).includes(k);return `<div class="pcard" data-go="buildings" data-p="${p.b[0]}" role="button" tabindex="0">
    <div class="pc-img">${projMini(k)}<span class="pc-badge ${(BADGE[k]||['','new'])[1]}">${(BADGE[k]||['جديد'])[0]}</span><button class="pc-fav ${fav?'on':''}" data-act="fav" data-k="${k}" aria-label="المفضلة" aria-pressed="${fav}">${ic('heart',18)}</button></div>
    <div class="pc-body"><b>${p.name}</b><div class="pc-row">${ic('pin',14)}<span>${p.loc}</span></div>
    <div class="pc-row">${ic('bldg',14)}<span>يبدأ من ${fmt(s.from)} · <span class="num">${p.b.length}</span> ${p.b.length>1?'مباني':'مبنى'}</span></div>
    <div class="pc-row">${ic('cal',14)}<span>${p.hand}</span><span class="pc-go">${ic('next',14)}</span></div></div></div>`}).join('')}</div>
  ${arches}`};
};
I.sliders='<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>';
I.search='<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>';
I.heart='<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 019-3 4.8 4.8 0 019 3c-2 4.6-9 9-9 9z"/>';

Object.assign(A,{
  fav(el){ const k=el.dataset.k; S.favs=S.favs||[]; const i=S.favs.indexOf(k); if(i>=0) S.favs.splice(i,1); else S.favs.push(k); save(); el.classList.toggle('on',i<0); el.setAttribute('aria-pressed',String(i<0)); toast(i<0?'أُضيف للمفضلة':'أُزيل من المفضلة') },
  slide(el){ S.slide=+el.dataset.i; save(); render() }
});
/* heart taps should not open the card */
document.addEventListener('click',e=>{const b=e.target.closest('.pc-fav'); if(b){ e.preventDefault(); e.stopPropagation(); A.fav(b) }},true);

/* rotating hero text + search */
let rot=null;
const _after=window.afterRender;
window.afterRender=function(){
  if(_after) _after();
  clearInterval(rot);
  if(document.querySelector('.home-hero')){
    rot=setInterval(()=>{ if(!document.querySelector('.home-hero')){clearInterval(rot);return} if(document.activeElement&&document.activeElement.id==='hq') return; S.slide=((S.slide||0)+1)%SLIDES.length;
      /* change the words in place: a full render would jump the page back to the top */
      const t=document.getElementById('hhText'); if(!t) return; const u=S.users&&S.users[S.as], first=u&&u.name?u.name.split(' ')[0]:'';
      t.style.opacity=0; setTimeout(()=>{ t.querySelector('h1').textContent=SLIDES[S.slide][0]+(S.slide===0&&first?'، '+first:''); t.querySelector('p').textContent=SLIDES[S.slide][1]; t.style.opacity=1 },250) },6000);
  }
  const f=document.getElementById('hsearch'); if(f) f.onsubmit=e=>{e.preventDefault(); S.q=document.getElementById('hq').value.trim(); S.area='all'; save(); go('projects')};
};
/* projects screen honours the search text */
const _proj=SC.projects;
SC.projects=()=>{ const q=(S.q||'').trim(); if(!q) return _proj();
  const keep=PROJECTS, hit={}; Object.entries(keep).forEach(([k,p])=>{ if([p.name,p.loc,p.dev,p.area].join(' ').includes(q)) hit[k]=p });
  const saved={...PROJECTS}; Object.keys(PROJECTS).forEach(k=>{ if(!hit[k]) delete PROJECTS[k] });
  let o; try{ o=_proj() } finally { Object.keys(PROJECTS).forEach(k=>delete PROJECTS[k]); Object.assign(PROJECTS,saved) }
  o.body=`<div class="qbar"><span>${ic('search',16)} نتائج «${esc(q)}»: <b class="num">${Object.keys(hit).length}</b></span><button class="linkbtn" data-act="clearq">مسح البحث</button></div>`+(Object.keys(hit).length?o.body:empty('search','لا توجد نتائج','جرّب اسم منطقة مثل الخوض أو بركاء.'));
  return o };
A.clearq=()=>{S.q='';save();render()};
})();
