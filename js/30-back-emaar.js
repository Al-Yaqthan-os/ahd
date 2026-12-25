/* ---------- "back to Emaar": shown only when the platform is opened from the Emaar portal
   (link: sale/index.html?from=emaar&back=<portal url>) ---------- */
(function(){
let back=null;
try{ const q=new URLSearchParams(location.search);
  if(q.get('from')==='emaar'){ back=q.get('back')||'../'; sessionStorage.setItem('emaarBack',back) }
  else back=sessionStorage.getItem('emaarBack');
}catch(e){}
if(!back) return;
const safe=u=>{ try{ const x=new URL(u,location.href); return /^https?:$/.test(x.protocol)?x.href:null }catch(e){ return null } };
const go=()=>{ const u=safe(back);
  if(u){ try{ window.top.location.href=u; return }catch(e){} location.href=u; return }
  if(history.length>1) history.back(); else window.close() };
const add=()=>{ if(document.getElementById('emaarBack')) return;
  const b=document.createElement('button'); b.id='emaarBack'; b.type='button'; b.setAttribute('aria-label','رجوع إلى إعمار');
  b.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg><span>رجوع إلى إعمار</span>';
  b.onclick=go; const ph=document.getElementById('phone'); if(ph) ph.insertBefore(b,ph.firstChild); else document.body.appendChild(b) };
if(document.body) add(); else document.addEventListener('DOMContentLoaded',add);
})();
