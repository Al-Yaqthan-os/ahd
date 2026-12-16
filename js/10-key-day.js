/* ===================== «يوم استلام المفتاح»: countdown, golden key that builds up, monthly diary, digital ownership certificate ===================== */
(function(){
I.lock='<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>';
I.share='<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>';
I.spark='<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>';

const bOf_=()=>S.unit.split('-')[0];
const AR_Q={'الأول':[2,31],'الثاني':[5,30],'الثالث':[8,30],'الرابع':[11,31]};
function handDate(p){ const y=+(p.hand.match(/20\d\d/)||[2027])[0]; const q=Object.keys(AR_Q).find(k=>p.hand.includes(k));
  const [m,d]=q?AR_Q[q]:[11,31]; return new Date(y,m,d,10,0,0) }
const floorOf=id=>Math.ceil(+id.split('-')[1]/4);
const payPct=()=>price()?Math.min(100,Math.round(paid()/price()*100)):0;

/* the six teeth of the key = the six milestones before ownership; the star in the bow = the title deed */
function pieces(){ const d=S.done[bOf_()];
  return [['الحجز',!!S.reserved],['توقيع العقد',!!S.signed],['الدفعة الأولى',!!S.downPaid],['نصف البناء',d>=50],['سداد كامل الثمن',!!S.downPaid&&remaining()===0],['اكتمال البناء',d>=100]] }
const ready=()=>{const p=pieces(); return Math.round(p.filter(x=>x[1]).length/6*100)};
const canGet=()=>pieces().every(x=>x[1]);

function keySVG(big){ const P=pieces(), own=!!S.keyGot||canGet(), r=40, C=2*Math.PI*r, pct=ready();
  const H=[24,15,28,19,25,17];
  const teeth=P.map(([n,ok],i)=>`<rect class="kt ${ok?'on':''}" x="${152+i*22}" y="66" width="14" height="${H[i]}" rx="2.5" style="--d:${i*.08}s"><title>${n}</title></rect>`).join('');
  return `<svg class="keysvg ${big?'big':''} ${own?'owned':''}" viewBox="0 0 320 120" role="img" aria-label="مفتاحك مكتمل بنسبة ${pct}%">
   <defs><linearGradient id="kgold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FBE7A6"/><stop offset=".45" stop-color="#E2B95C"/><stop offset="1" stop-color="#A97A2C"/></linearGradient>
   <radialGradient id="kglow"><stop offset="0" stop-color="#F0D488" stop-opacity=".55"/><stop offset="1" stop-color="#F0D488" stop-opacity="0"/></radialGradient></defs>
   <circle cx="60" cy="60" r="58" fill="url(#kglow)" opacity="${(.25+pct/140).toFixed(2)}"/>
   <circle cx="60" cy="60" r="${r}" fill="none" stroke="rgba(240,212,136,.18)" stroke-width="13"/>
   <circle class="kring" cx="60" cy="60" r="${r}" fill="none" stroke="url(#kgold)" stroke-width="13" stroke-linecap="round" stroke-dasharray="${(C*pct/100).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 60 60)"/>
   <g transform="translate(60 60)"><g class="kstar ${own?'on':''}"><rect x="-13" y="-13" width="26" height="26" rx="2"/><rect x="-13" y="-13" width="26" height="26" rx="2" transform="rotate(45)"/><circle r="5.5" class="kc"/></g></g>
   <rect x="98" y="53" width="196" height="14" rx="7" class="kshaft"/><rect x="98" y="53" width="${(196*pct/100).toFixed(1)}" height="14" rx="7" fill="url(#kgold)"/>
   <circle cx="300" cy="60" r="9" class="kshaft"/>${teeth}</svg>` }

/* a small drawing of the building at a given progress, with the investor's floor in gold */
function bldgSVG(p,fl){ return progPhoto(p,fl) }
function progPhoto(p,fl){ const pid=BLDG[bOf_()].p, k=window.PH&&PH[pid]?pid:'building';
  return `<div class="dph"><img src="${phImg(k)}" alt="" loading="lazy"><i style="height:${Math.max(0,100-p)}%"></i>${p<100?`<span class="dlvl" style="top:${Math.max(0,100-p)}%">${p}%</span>`:''}</div>` }
function _oldBldgSVG(p,fl){ const F=5, built=Math.max(0,Math.min(F,Math.round((p-18)/50*F))), fin=p>=65, W=96, fh=17, base=112;
  let g=`<rect x="0" y="0" width="160" height="120" fill="url(#dsky)"/><rect x="0" y="${base}" width="160" height="8" fill="#C8B392"/>`;
  g+=`<rect x="32" y="${base-4}" width="${W}" height="4" fill="#8E8E8E"/>`;
  for(let i=0;i<F;i++){ const y=base-4-(i+1)*fh, mine=i+1===fl;
    if(i<built){ g+=`<rect x="32" y="${y}" width="${W}" height="${fh}" fill="${fin?'#F1EBDD':'#B9B4AA'}" stroke="${fin?'#D7CBB3':'#9C978C'}"/>`;
      for(let c=0;c<4;c++) g+=`<rect x="${40+c*22}" y="${y+4}" width="13" height="9" fill="${fin?(mine?'#E2B95C':'#5E7F93'):'#6E6A62'}" rx="1"/>`;
      if(mine) g+=`<rect x="30" y="${y-1}" width="${W+4}" height="${fh+2}" fill="none" stroke="#E2B95C" stroke-width="2.5" rx="2"/>`; }
    else { g+=`<rect x="32" y="${y}" width="${W}" height="${fh}" fill="none" stroke="#9AA4BF" stroke-dasharray="3 3"/>`;
      if(mine) g+=`<rect x="32" y="${y}" width="${W}" height="${fh}" fill="#E2B95C" opacity=".22"/>`; } }
  if(p<100){ const top=base-4-Math.max(built,1)*fh-30; g+=`<path d="M138 ${base} V${top} M118 ${top} H158 M138 ${top} L126 ${top+10}" stroke="#D99A2B" stroke-width="2.4" fill="none"/><path d="M152 ${top} v14" stroke="#555" stroke-width="1"/><rect x="149" y="${top+14}" width="6" height="5" fill="#555"/>`; }
  const yF=base-4-fl*fh+fh/2; g+=`<g transform="translate(14 ${yF})"><circle r="9" fill="#14275A"/><text y="3.5" text-anchor="middle" font-size="9" font-weight="700" fill="#F0D488" font-family="Tahoma">${fl}</text></g>`;
  return `<svg viewBox="0 0 160 120" class="dsvg" aria-hidden="true"><defs><linearGradient id="dsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFE1EC"/><stop offset="1" stop-color="#F4E6CB"/></linearGradient></defs>${g}</svg>` }

function cd(){ const p=projOf(S.unit), t=handDate(p), ms=Math.max(0,t-Date.now());
  return {t,ms,d:Math.floor(ms/864e5),h:Math.floor(ms/36e5)%24,m:Math.floor(ms/6e4)%60,s:Math.floor(ms/1e3)%60} }
const two=n=>String(n).padStart(2,'0');

function certHTML(locked){ const id=S.unit,[b,n]=id.split('-'),t=typeOf(+n),p=projOf(id),u=S.users&&S.users[S.as]||{};
  return `<div class="cert ${locked?'locked':''}" id="cert">
   <div class="c-orn" aria-hidden="true"></div>
   <div class="c-head"><span class="c-logo">على الخارطة</span><div><b>شهادة تملّك رقمية</b><small>Digital Ownership Certificate</small></div></div>
   <p class="c-lead">تشهد خدمة «البيع على الخارطة» بأن الشقة الموضحة أدناه سُجّلت باسم</p>
   <div class="c-name">${esc(u.name||'المستثمر')}</div>
   <div class="c-grid"><div><span>الشقة</span><b class="num">${uNo(id)}</b></div><div><span>المشروع</span><b>${p.name}</b></div><div><span>المبنى · الطابق</span><b>${bL(b)} · <span class="num">${floorOf(id)}</span></b></div><div><span>المساحة</span><b><span class="num">${t[1]}</span> م²</b></div><div><span>رقم السند</span><b class="num">${S.deed||'OM-MCT-2026-••••••'}</b></div><div><span>تاريخ الاستلام</span><b>${S.keyAt||S.deedDate||'—'}</b></div></div>
   <div class="c-foot"><div class="c-qr" id="certQR" aria-label="رمز تحقق"></div><div class="c-seal"><span>${ic('check',18)}</span><b>موثّقة لدى وزارة الإسكان</b><small>امسح الرمز للتحقق من الملكية</small></div></div>
   ${locked?`<div class="c-lock">${ic('lock',26)}<b>تُفتح يوم استلامك</b><small>تكتمل أجزاء مفتاحك كلها، وتصدر الشهادة باسمك</small></div>`:''}</div>` }

const CA=()=>{const a=window.myApts?myApts():[]; return a[window.aptIdx?aptIdx():0]||{}};
function ownBlock(){
  if(S.own===2) return `<div class="sec">استلام الملكية</div>
    ${CA().deedGot?'':`<div class="card own-ready"><b>صدر صك ملكيتك من وزارة الإسكان</b><span class="small muted">رقم السند <b class="num" dir="ltr">${S.deed}</b> · ${S.deedDate||''}</span><button class="btn kbtn" data-act="getdeed">${ic('doc',20)} استلم ملكيتك</button></div>`}
    ${CA().deedGot?certHTML(false):''}`;
  return `<div class="sec">استلام الملكية</div><div class="card own-wait">${chip('عند وزارة الإسكان','c-gold')}<b>استلمت مفتاحك، وصار ملفك عند الوزارة</b><span class="small muted">تتحقق الوزارة من اكتمال المبنى وسداد كامل الثمن وتسليم المفتاح، وتصدر صك ملكية الشقة <span class="num">${uNo(S.unit)}</span> باسمك. يطلع لك هنا ويوصلك على واتساب أول ما يصدر.</span></div>`;
}
A.askown=()=>{ if(!S.keyGot||S.own) return; S.own=1; S.ownAt=today();
  notify(['gov'],'طلب استلام ملكية',`الشقة ${uNo(S.unit)} · ${uname()} · استلم المفتاح ويطلب صك الملكية.`); save();
  try{ sendWA(`📄 ${H()}\n\nوصل طلب استلام ملكية الشقة ${uNo(S.unit)} إلى وزارة الإسكان والتخطيط العمراني.\nيوصلك إشعار أول ما يصدر الصك.`) }catch(_){}
  toast('أُرسل الطلب للوزارة'); render() };
A.getdeed=()=>{ if(S.own!==2) return; CA().deedGot=true; CA().deedAt=today(); save();
  try{ sendWA(`🏛️ ${H()}\n\nاستلمت صك ملكية الشقة ${uNo(S.unit)}.\nرقم السند: ${S.deed}\n\nمبروك، الشقة مسجّلة باسمك.`) }catch(_){}
  toast('مبروك، الشقة مسجّلة باسمك'); render() };
SC['key-day']=()=>{
  if(!S.reserved) return {title:'يوم استلام المفتاح',body:empty('key','ما عندك شقة بعد','بعد ما تحجز شقتك، يبدأ هنا العدّ التنازلي لمفتاحك.','projects','','عرض المشاريع')};
  const id=S.unit,b=bOf_(),p=projOf(id),c=cd(),P=pieces(),own=canGet(),got=!!S.keyGot,d=S.done[b],fl=floorOf(id);
  const L=(window.aptBlog?aptBlog(b):[]).slice().reverse();
  const diary=[{at:'يوم الحجز',p:Math.max(0,(L[0]?L[0].p:d)-6),t:'حجزت شقتك'},...L];
  return {title:'يوم استلام المفتاح',body:`
  <div class="keyhero">
    <div class="kh-top"><span class="label">${p.name} · الشقة <span class="num">${uNo(id)}</span></span>${chip(own?(got?'استلمت مفتاحك':'جاهز للاستلام'):'قيد التجهيز',own?'c-green':'c-gold')}</div>
    ${keySVG(true)}
    <div class="kh-pct"><b class="num">${ready()}%</b><span>من مفتاحك جاهز</span></div>
    ${own?`<div class="kh-ready">${got?'مبروك! الشقة صارت لك':'كل أجزاء مفتاحك اكتملت'}</div>`:`
    <div class="kcount" id="kcount" aria-live="off">
      <div><b class="num" id="kcD">${c.d}</b><span>يوم</span></div><div><b class="num" id="kcH">${two(c.h)}</b><span>ساعة</span></div><div><b class="num" id="kcM">${two(c.m)}</b><span>دقيقة</span></div><div><b class="num" id="kcS">${two(c.s)}</b><span>ثانية</span></div></div>
    <div class="kh-sub">على موعد التسليم المتوقّع · ${p.hand}</div>`}
    ${own&&!got?`<button class="btn kbtn" data-act="getkey">${ic('key',20)} استلم مفتاحك</button>`:''}
  </div>

  <div class="sec">أجزاء مفتاحك</div>
  <div class="kparts">${P.map(([n,ok],i)=>`<div class="kp ${ok?'on':''}"><i>${ok?ic('check',13):i+1}</i><span>${n}</span></div>`).join('')}
    <div class="kp star ${got?'on':''}"><i>${got?ic('check',13):'★'}</i><span>استلام المفتاح</span></div>
    <div class="kp star ${S.own===2&&CA().deedGot?'on':''}"><i>${S.own===2&&CA().deedGot?ic('check',13):'★'}</i><span>استلام الملكية</span></div></div>
  ${got?ownBlock():''}

  <div class="sec">يوميات شقتي</div>
  <div class="diary">${diary.map(e=>`<div class="dcard"><div class="dimg">${bldgSVG(e.p,fl)}</div><div class="dbody"><span class="muted small">${e.at}</span><b>${esc(e.t)}</b><div class="between small"><span class="muted">الإنجاز</span><b class="num">${e.p}%</b></div>${bar(e.p,'gold')}</div></div>`).join('')}
    <div class="dcard next"><div class="dimg">${bldgSVG(100,fl)}</div><div class="dbody"><span class="muted small">${p.hand}</span><b>يوم استلام المفتاح</b><div class="small muted">الشقة <span class="num">${uNo(id)}</span> · الطابق <span class="num">${fl}</span></div></div></div></div>

  
  ${got?`<div class="grid2"><button class="btn kbtn calm" data-act="sharekey">${ic('share',18)} شارك فرحتك</button><button class="btn ghost" data-act="replaykey">${ic('spark',18)} أعد اللحظة</button></div>`:''}`};
};

/* the ceremony */
function ceremony(){ document.getElementById('kcer')?.remove();
  const id=S.unit, el=document.createElement('div'); el.id='kcer'; el.className='kcer'; el.setAttribute('role','dialog'); el.setAttribute('aria-label','استلام المفتاح');
  let conf=''; for(let i=0;i<46;i++){ conf+=`<i style="--x:${(Math.random()*100).toFixed(1)}%;--d:${(Math.random()*1.4).toFixed(2)}s;--r:${Math.round(Math.random()*360)}deg;--s:${(.6+Math.random()*.8).toFixed(2)}"></i>` }
  el.innerHTML=`<div class="kc-conf" aria-hidden="true">${conf}</div>
   <div class="kc-door" aria-hidden="true"><div class="kc-leaf l"></div><div class="kc-leaf r"></div><div class="kc-light"></div></div>
   <div class="kc-key">${keySVG(true)}</div>
   <div class="kc-txt"><span>مبروك</span><b>الشقة ${uNo(id)} صارت لك</b><small>${projOf(id).name}</small></div>
   <button class="btn kbtn kc-close" data-act="closekey">تم</button>`;
  document.body.appendChild(el); requestAnimationFrame(()=>el.classList.add('go'));
}
A.getkey=()=>{ if(!canGet()) return; S.keyGot=true; S.keyAt=today(); notify(['gov','developer'],'تسليم مفتاح',`الشقة ${uNo(S.unit)} · ${uname()} استلم المفتاح.`); save();
  try{ if(typeof sendWA==='function') sendWA(`🔑 مبروك!\n\nاستلمت مفتاح الشقة ${uNo(S.unit)} في ${projOf(S.unit).name}.\nنتمنى لك سكناً سعيداً.\n\nالبيع على الخارطة`) }catch(_){}
  ceremony(); };
A.replaykey=()=>ceremony();
A.closekey=()=>{ const el=document.getElementById('kcer'); if(!el) return; el.classList.add('out'); setTimeout(()=>{el.remove(); render(); setTimeout(()=>document.getElementById('cert')?.scrollIntoView({behavior:'smooth',block:'center'}),60)},350) };
A.sharekey=()=>{ const t=`🔑 استلمت مفتاح شقتي في ${projOf(S.unit).name} عبر البيع على الخارطة`;
  if(navigator.share) navigator.share({title:'البيع على الخارطة',text:t}).catch(()=>{}); else { window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank','noopener'); } };

/* QR (real code when the library is available, otherwise a placeholder pattern) */
function drawQR(){ const box=document.getElementById('certQR'); if(!box||box.dataset.done) return; box.dataset.done=1;
  const txt=`AHD|${S.deed||'PENDING'}|${uNo(S.unit)}|${(S.users&&S.users[S.as]||{}).name||''}`;
  if(window.QRCode){ try{ new QRCode(box,{text:txt,width:84,height:84,colorDark:'#14213D',colorLight:'#FFFFFF',correctLevel:QRCode.CorrectLevel.M}); box.title=''; return }catch(_){} }
  let s=0; for(const ch of txt) s=(s*31+ch.charCodeAt(0))>>>0; let g='';
  const rnd=()=>{s=(s*1103515245+12345)>>>0; return s/4294967296};
  const fin=(x,y)=>`<rect x="${x}" y="${y}" width="7" height="7" fill="#14213D"/><rect x="${x+1}" y="${y+1}" width="5" height="5" fill="#fff"/><rect x="${x+2}" y="${y+2}" width="3" height="3" fill="#14213D"/>`;
  for(let y=0;y<21;y++)for(let x=0;x<21;x++){ if((x<8&&y<8)||(x>12&&y<8)||(x<8&&y>12)) continue; if(rnd()>.52) g+=`<rect x="${x}" y="${y}" width="1" height="1" fill="#14213D"/>` }
  box.innerHTML=`<svg viewBox="-1 -1 23 23" width="84" height="84"><rect x="-1" y="-1" width="23" height="23" fill="#fff"/>${g}${fin(0,0)}${fin(14,0)}${fin(0,14)}</svg>` }

/* entry point inside «شقتي» */
const _m=SC.myapt;
SC.myapt=()=>{ const o=_m(); if(!S.reserved) return o; const c=cd(), own=canGet()||!!S.keyGot;
  const banner=`<button class="keybanner" data-go="key-day"><span class="kb-key">${keySVG(false)}</span><span class="kb-txt"><span class="label">يوم استلام المفتاح</span><b>${own?(S.keyGot?'استلمت مفتاحك 🎉':'مفتاحك جاهز! استلمه الحين'):`باقي <span class="num">${c.d}</span> يوم على مفتاحك`}</b><small>${ready()}% من مفتاحك اكتمل</small></span>${ic('next',16)}</button>`;
  o.body=o.body.replace('<div class="journey"',banner+'<div class="journey"'); return o };

let tick=0;
const _after=window.afterRender;
window.afterRender=function(){ if(_after) _after(); clearInterval(tick);
  if(document.getElementById('kcount')) tick=setInterval(()=>{ if(!document.getElementById('kcount')){clearInterval(tick);return} const c=cd();
    [['kcD',c.d],['kcH',two(c.h)],['kcM',two(c.m)],['kcS',two(c.s)]].forEach(([i,v])=>{const e=document.getElementById(i); if(e&&e.textContent!=String(v)) e.textContent=v}) },1000);
  drawQR(); };
})();
