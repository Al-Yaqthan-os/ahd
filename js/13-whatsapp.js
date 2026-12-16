/* ===================== real WhatsApp delivery via CallMeBot (number + key editable in the app) ===================== */
(function(){
const cfg=()=>S.waCfg||(S.waCfg={to:WA_TO,key:WA_KEY});
const url=t=>{const c=cfg(); return 'https://api.callmebot.com/whatsapp.php?phone='+encodeURIComponent(c.to)+'&text='+encodeURIComponent(t)+'&apikey='+encodeURIComponent(c.key)};
function deliver(m){ const u=url(m.text); let done=false;
  const mark=st=>{ if(done&&st!=='sent') return; done=done||st==='sent'; m.st=st; save(); if(S.screen==='wa'||S.screen==='wa-setup') render() };
  try{ fetch(u,{mode:'no-cors',cache:'no-store',keepalive:true}).then(()=>mark('sent')).catch(()=>{ /* fall back to an image request */ const im=new Image(); im.referrerPolicy='no-referrer'; im.onload=im.onerror=()=>{ if(!done) mark('tried') }; im.src=u }) }
  catch(_){ mark('blocked') } }
/* CallMeBot accepts one message every few seconds: queue them */
const Q=[]; let busy=false;
function pump(){ if(busy||!Q.length) return; busy=true; deliver(Q.shift()); setTimeout(()=>{busy=false; pump()},4200) }
window.sendWA=function(text){ const m={text,at:Date.now(),st:'try'}; S.wa.push(m); save(); Q.push(m); pump() };
window.sendWA.direct=t=>new Promise(r=>{ fetch(url(t),{mode:'no-cors',cache:'no-store'}).then(()=>r(true)).catch(()=>r(false)) });

SC['wa-setup']=()=>{ const c=cfg(); return {title:'ربط واتساب',body:`
 <div class="card"><h2>الرقم ومفتاح API</h2>
  <div class="field"><label for="wto">رقم واتساب (مع رمز الدولة)</label><input class="input num" id="wto" dir="ltr" inputmode="numeric" value="${esc(c.to)}"></div>
  <div class="field"><label for="wkey">مفتاح CallMeBot</label><input class="input num" id="wkey" dir="ltr" inputmode="numeric" value="${esc(c.key)}"></div>
  <div class="grid2"><button class="btn primary" data-act="wasave">${ic('check',18)} حفظ</button><button class="btn ghost" data-act="watest">${ic('wa',18)} رسالة تجريبية</button></div>
  <div class="small muted" id="wres" aria-live="polite"></div></div>
 <div class="card small muted">الرسائل توصل من رقم CallMeBot على واتساب. لازم تفتح المنصة من رابط خارجي (مثل Netlify)، لأن صفحة Claude تمنع الإرسال.</div>`} };
A.wasave=()=>{ const to=(document.getElementById('wto').value||'').replace(/\D/g,''), key=(document.getElementById('wkey').value||'').trim();
  if(to.length<10||!key) return toast('اكتب الرقم مع رمز الدولة والمفتاح'); S.waCfg={to,key}; save(); toast('تم الحفظ') };
A.watest=async()=>{ A.wasave(); const r=document.getElementById('wres'); r.textContent='جاري الإرسال...';
  const ok=await sendWA.direct('✅ البيع على الخارطة\n\nهذي رسالة تجريبية. الربط مع واتساب يشتغل.');
  r.textContent=ok?'انرسل الطلب. إذا ما وصلتك الرسالة خلال دقيقة، تأكد من تفعيل الرسائل والمفتاح.':'المتصفح منع الإرسال من هذي الصفحة. افتح المنصة من رابط الاستضافة (Netlify) وجرّب.' };

const _w=SC.wa;
SC.wa=()=>{ const o=_w(); o.body=o.body.replace(/<div class="card small muted">[\s\S]*?<\/div>$/,`<button class="btn ghost" data-go="wa-setup">${ic('tool',18)} إعدادات ربط واتساب</button>`);
  o.body=o.body.replace(/<span class="num">([^<]*) (✓✓|✓)<\/span>/g,(m,t,c)=>`<span class="num">${t} ${c}</span>`); return o };
})();
