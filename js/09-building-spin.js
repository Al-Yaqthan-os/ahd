/* ===================== photo-based 360° spin (front ↔ back, drag up for top view) ===================== */
(function(){
const has=pid=>window.PH&&PH[pid]&&PH[pid+'_back'];
const _b=SC.buildings;
SC.buildings=()=>{const o=_b(); const b=S.param||S.bldg||'A', pid=BLDG[b].p;
  if(S.kview!=='spin'||!has(pid)) return o;
  const src=k=>PH[k]?phImg(k):'';
  const view=`<div class="spin360" id="spin" role="img" aria-label="عرض 360° لـ ${PROJECTS[pid].name}">
    <img data-v="f" src="${src(pid)}" alt="" draggable="false"><img data-v="b" src="${src(pid+'_back')}" alt="" draggable="false">${PH[pid+'_top']?`<img data-v="t" src="${src(pid+'_top')}" alt="" draggable="false">`:''}
    <div class="sp-hud"><span class="sp-ring"><i class="sp-n">أمام</i><i class="sp-s">خلف</i><i id="spDot"></i></span><b id="spLbl">الأمام</b></div>
    <button class="sp-auto" data-act="spauto" id="spAuto">${ic('repeat',14)} تدوير تلقائي</button></div>`;
  o.body=o.body.replace(/<div class="v3d"[\s\S]*?<div id="selCard"><\/div>/,view);
  return o;
};
const st=window.__spin={a:0,t:0,v:0,auto:false,raf:0};
function apply(){ const el=document.getElementById('spin'); if(!el){cancelAnimationFrame(st.raf);st.raf=0;return false}
  const t=Math.max(0,Math.min(1,st.t));
  [['f',0],['b',180]].forEach(([k,th])=>{const im=el.querySelector(`img[data-v="${k}"]`); if(!im) return;
    let d=((st.a-th)%360+540)%360-180, r=d*Math.PI/180;
    const x=Math.sin(r)*46, sc=.8+.2*Math.cos(r), op=Math.max(0,Math.min(1,(Math.cos(r)+.25)/1.25))*(1-t);
    im.style.opacity=op.toFixed(3); im.style.zIndex=Math.round(op*10);
    im.style.transform=`translateX(${(-x).toFixed(2)}%) scale(${(sc*(1-.06*t)).toFixed(3)}) perspective(900px) rotateY(${(d*.32).toFixed(1)}deg)`;});
  const top=el.querySelector('img[data-v="t"]'); if(top){top.style.opacity=t.toFixed(3);top.style.zIndex=t>.5?20:0;top.style.transform=`scale(${(1.12-.12*t).toFixed(3)})`}
  const a=((st.a%360)+360)%360, dot=document.getElementById('spDot');
  if(dot) dot.style.transform=`rotate(${a}deg) translateY(-19px)`;
  const lbl=document.getElementById('spLbl'); if(lbl) lbl.textContent=t>.5?'من الأعلى':(a<45||a>315)?'الأمام':(a>135&&a<225)?'الخلف':'الجانب';
  return true;
}
function loop(){ if(!apply()) return; if(st.auto) st.a+=.45; else if(Math.abs(st.v)>.02){st.a+=st.v;st.v*=.88}
  if(!drag&&!st.auto&&st.t>0&&st.t<1){const tg=st.t>.5?1:0; st.t+=(tg-st.t)*.12; if(Math.abs(tg-st.t)<.01) st.t=tg}
  st.raf=requestAnimationFrame(loop) }
let drag=null;
function bind(el){ if(el.dataset.bound) return; el.dataset.bound=1;
  el.addEventListener('pointerdown',e=>{ if(e.target.closest('.sp-auto')) return; try{el.setPointerCapture(e.pointerId)}catch(_){} drag={x:e.clientX,y:e.clientY}; st.v=0; st.auto=false; syncBtn() });
  el.addEventListener('pointermove',e=>{ if(!drag) return; const dx=e.clientX-drag.x, dy=e.clientY-drag.y; drag={x:e.clientX,y:e.clientY};
    st.a-=dx*.4; st.v=-dx*.18; st.t=Math.max(0,Math.min(1,st.t-dy*.006)) });
  const end=()=>{drag=null}; el.addEventListener('pointerup',end); el.addEventListener('pointercancel',end);
  el.tabIndex=0; el.addEventListener('keydown',e=>{ if(e.key==='ArrowLeft'){st.a+=20;e.preventDefault()} if(e.key==='ArrowRight'){st.a-=20;e.preventDefault()} if(e.key==='ArrowUp'){st.t=1;e.preventDefault()} if(e.key==='ArrowDown'){st.t=0;e.preventDefault()} });
}
function syncBtn(){const b=document.getElementById('spAuto'); if(b) b.classList.toggle('on',st.auto)}
A.spauto=()=>{st.auto=!st.auto; if(st.auto) st.t=0; syncBtn()};
const _after=window.afterRender;
window.afterRender=function(){ if(_after) _after(); const el=document.getElementById('spin'); if(!el) return; bind(el); syncBtn(); if(!st.raf) st.raf=requestAnimationFrame(loop); else apply() };
})();
