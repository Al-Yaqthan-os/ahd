/* ===================== projects map: real Muscat–Barka geography, pan & zoom, tap a pin ===================== */
(function(){
const P=(lon,lat)=>[+((lon-57.80)*102).toFixed(2),+((23.80-lat)*111).toFixed(2)];
const path=(pts,close)=>'M'+pts.map(p=>P(...p).join(' ')).join(' L')+(close?' Z':'');
const COAST=[[57.70,23.712],[57.80,23.705],[57.88,23.697],[57.95,23.69],[58.02,23.686],[58.08,23.682],[58.13,23.69],[58.19,23.686],[58.24,23.666],[58.28,23.636],[58.31,23.618],[58.35,23.606],[58.40,23.603],[58.44,23.606],[58.47,23.619],[58.50,23.626],[58.53,23.621],[58.56,23.619],[58.59,23.626],[58.62,23.633],[58.70,23.63],[58.95,23.64]];
const LAND=path(COAST.concat([[58.95,23.64],[58.95,23.20],[57.50,23.20],[57.50,23.715]]),true);
const SQ=[[57.70,23.684],[57.80,23.678],[57.95,23.664],[58.10,23.657],[58.20,23.648],[58.28,23.602],[58.36,23.587],[58.44,23.59],[58.50,23.599],[58.58,23.603]];
const EX=[[57.98,23.628],[58.06,23.62],[58.12,23.606],[58.20,23.586],[58.30,23.566],[58.40,23.569],[58.48,23.579]];
const NK=[[57.885,23.69],[57.87,23.62],[57.85,23.55],[57.83,23.47]];
const HILLS=[[[58.50,23.60],[58.53,23.575],[58.57,23.59],[58.60,23.565],[58.63,23.585],[58.70,23.56],[58.78,23.6],[58.95,23.58],[58.95,23.40],[58.48,23.52]],[[57.70,23.52],[57.80,23.50],[57.92,23.53],[58.05,23.505],[58.18,23.525],[58.30,23.50],[58.42,23.515],[58.48,23.52],[58.48,23.30],[57.50,23.30],[57.50,23.53]]];
const URB=[[58.15,23.665,8],[58.24,23.63,7],[58.42,23.598,9],[58.53,23.605,6],[57.89,23.68,5]];
const PLACES=[['السيب',58.19,23.676,-1.1],['مطار مسقط الدولي',58.284,23.588,2.6],['القرم',58.48,23.612,-1.1],['مسقط',58.59,23.608,-1.1],['بركاء',57.885,23.704,-1.1]];
const LOFF={shc:[-6,-9.6],khd:[-6,4.6],mwl:[4,-9.6]};
const PINS={khw:[58.43,23.592],khd:[58.17,23.612],shc:[58.115,23.638],mwl:[58.25,23.602],brk:[57.895,23.676],azb:[58.37,23.572],amr:[58.46,23.54],jqm:[58.39,23.607],mrb:[57.86,23.71],rbb:[58.415,23.565],mdk:[58.19,23.6]};
const VB0=[3,-2,68,46];

function svg(){ const area=S.area||'all', sel=S.mapSel;
  const pins=Object.entries(PINS).filter(([k])=>PROJECTS[k]).map(([k,ll])=>{ const [x,y]=P(...ll), p=PROJECTS[k], on=k===sel, dim=area!=='all'&&p.area!==area, nm=p.name.replace(/^(مشروع|مجمع|أبراج|مساكن|شرفات)\s*/,'').replace(/\s*(السكني|الذكية)$/,'');
    return `<g class="mp ${on?'on':''} ${dim?'dim':''}" data-pin="${k}" role="button" tabindex="0" aria-label="${p.name}" transform="translate(${x} ${y})">
      <circle class="mp-halo" r="${on?3.6:0}"/><path class="mp-body" d="M0 0 C-1.6 -2.2 -2.6 -3.4 -2.6 -4.9 A2.6 2.6 0 1 1 2.6 -4.9 C2.6 -3.4 1.6 -2.2 0 0Z"/><circle class="mp-dot" cy="-4.9" r="1"/>
      <g class="mp-lab" transform="translate(${(LOFF[k]||[0,-9.6]).join(' ')})"><rect x="${-nm.length*.62-1.6}" y="-2.1" width="${nm.length*1.24+3.2}" height="3.9" rx=".9"/><text y=".9">${nm}</text></g></g>` }).join('');
  return `<svg id="mapsvg" viewBox="${(S.mapVB||VB0).join(' ')}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="خريطة مشاريع مسقط والسيب وبركاء">
   <defs><pattern id="mhatch" width="1.4" height="1.4" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0V1.4" class="m-hatch"/></pattern>
   <pattern id="mwave" width="6" height="3" patternUnits="userSpaceOnUse"><path d="M0 1.5 Q1.5 .6 3 1.5 T6 1.5" class="m-wave"/></pattern></defs>
   <rect x="-60" y="-80" width="220" height="200" class="m-sea"/><rect x="-60" y="-80" width="220" height="200" fill="url(#mwave)" opacity=".5"/>
   <path d="${LAND}" class="m-land"/>
   ${URB.map(([lo,la,r])=>{const [x,y]=P(lo,la);return `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.45}" class="m-urb"/>`}).join('')}
   ${HILLS.map(h=>`<path d="${path(h,true)}" class="m-hill"/><path d="${path(h,true)}" fill="url(#mhatch)"/>`).join('')}
   <path d="${path(COAST)}" class="m-coast"/>
   <path d="${path(NK)}" class="m-road m-minor"/><path d="${path(EX)}" class="m-road"/><path d="${path(SQ)}" class="m-road m-main"/>
   <text class="m-rl" x="${P(58.40,23.575)[0]}" y="${P(58.40,23.575)[1]}" transform="rotate(-6 ${P(58.40,23.575).join(' ')})">طريق مسقط السريع</text>
   <text class="m-rl" x="${P(58.02,23.668)[0]}" y="${P(58.02,23.668)[1]}">شارع السلطان قابوس</text>
   ${PLACES.map(([n,lo,la,dy])=>{const [x,y]=P(lo,la);return `<circle cx="${x}" cy="${y}" r=".45" class="m-pl"/><text x="${x}" y="${y+dy}" class="m-pt">${n}</text>`}).join('')}
   <text x="${P(58.15,23.75)[0]}" y="${P(58.15,23.75)[1]}" class="m-sea-t">بحر عُمان</text>
   ${pins}</svg>` }

function card(){ const k=S.mapSel; if(!k||!PROJECTS[k]) return `<div class="mcard hint">اضغط على أي مشروع في الخريطة</div>`; const p=PROJECTS[k], s=window.projStats?projStats(k):null;
  return `<button class="mcard" data-go="buildings" data-p="${p.b[0]}">${window.PH&&PH[k]?`<img src="${phImg(k)}" alt="">`:`<span class="mc-ph">${ic('bldg',22)}</span>`}
    <span class="grow"><b>${p.name}</b><small>${p.loc} · ${p.dev}</small><small>${s?`يبدأ من <b class="num">${fmt(s.from)}</b> · `:''}<span class="num">${p.b.length}</span> مباني · التسليم ${p.hand}</small></span>${ic('next',16)}</button>` }

const _pr=SC.projects;
SC.projects=()=>{ const o=_pr();
  o.body=o.body.replace(/<div class="mapbox">[\s\S]*?<\/svg><\/div>/,`<div class="mapwrap"><div class="mapbox2" id="mapbox">${svg()}
    <div class="m-ctl"><button data-act="mz" data-z="in" aria-label="تكبير">+</button><button data-act="mz" data-z="out" aria-label="تصغير">−</button><button data-act="mz" data-z="0" aria-label="إعادة الخريطة" style="font-size:16px">↺</button></div>
    <div class="m-scale"><i></i><span class="num">5 كم</span></div></div>${card()}</div>`);
  return o };

function setVB(v){ const [x,y,w,h]=v, W=Math.min(110,Math.max(12,w)), H=W*(h/w); const nx=Math.min(80-W/2,Math.max(-10-W/2+W/2,x)), ny=Math.min(40-H/2,Math.max(-20,y));
  S.mapVB=[+nx.toFixed(2),+ny.toFixed(2),+W.toFixed(2),+H.toFixed(2)]; const s=document.getElementById('mapsvg'); if(s) s.setAttribute('viewBox',S.mapVB.join(' '));
  const sc=document.querySelector('.m-scale i'); if(s&&sc){ const px=s.clientWidth/W*5; sc.style.width=Math.round(px)+'px' } }
function zoomAt(f,cx,cy){ const v=(S.mapVB||VB0).slice(); const w=v[2]*f, h=v[3]*f; setVB([cx-(cx-v[0])*f,cy-(cy-v[1])*f,w,h]) }
A.mz=el=>{ const v=S.mapVB||VB0; if(el.dataset.z==='0'){ setVB(VB0.slice()); return } zoomAt(el.dataset.z==='in'?.7:1.43,v[0]+v[2]/2,v[1]+v[3]/2) };

const _after=window.afterRender;
window.afterRender=function(){ if(_after) _after(); const box=document.getElementById('mapbox'); if(!box||box.dataset.b) return; box.dataset.b=1; const s=box.querySelector('svg');
  setVB((S.mapVB||VB0).slice());
  const toU=(cx,cy)=>{ const r=s.getBoundingClientRect(), v=S.mapVB||VB0, k=Math.max(v[2]/r.width,v[3]/r.height); return [v[0]+(cx-r.left-(r.width-v[2]/k)/2)*k, v[1]+(cy-r.top-(r.height-v[3]/k)/2)*k, k] };
  const pts=new Map(); let moved=0, last=null, pd=0;
  box.addEventListener('pointerdown',e=>{ if(e.target.closest('.m-ctl')) return; pts.set(e.pointerId,[e.clientX,e.clientY]); moved=0; try{box.setPointerCapture(e.pointerId)}catch(_){} if(pts.size===2){ const [a,b]=[...pts.values()]; pd=Math.hypot(a[0]-b[0],a[1]-b[1]) } });
  box.addEventListener('pointermove',e=>{ if(!pts.has(e.pointerId)) return; const prev=pts.get(e.pointerId); pts.set(e.pointerId,[e.clientX,e.clientY]);
    if(pts.size===2){ const [a,b]=[...pts.values()], d=Math.hypot(a[0]-b[0],a[1]-b[1]); if(pd){ const [ux,uy]=toU((a[0]+b[0])/2,(a[1]+b[1])/2); zoomAt(pd/d,ux,uy) } pd=d; moved=9; return }
    const dx=e.clientX-prev[0], dy=e.clientY-prev[1]; moved+=Math.abs(dx)+Math.abs(dy); if(moved<4) return; const k=toU(0,0)[2], v=S.mapVB||VB0; setVB([v[0]-dx*k,v[1]-dy*k,v[2],v[3]]) });
  const end=e=>{ const wasTap=moved<6&&pts.size===1; pts.delete(e.pointerId); pd=0;
    if(wasTap){ const g=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-pin]'); if(g){ S.mapSel=g.dataset.pin; save(); render() } } };
  box.addEventListener('pointerup',end); box.addEventListener('pointercancel',e=>{pts.delete(e.pointerId)});
  box.addEventListener('wheel',e=>{ e.preventDefault(); const [ux,uy]=toU(e.clientX,e.clientY); zoomAt(e.deltaY>0?1.15:.87,ux,uy) },{passive:false});
  box.addEventListener('keydown',e=>{ const g=e.target.closest&&e.target.closest('[data-pin]'); if(g&&(e.key==='Enter'||e.key===' ')){ e.preventDefault(); S.mapSel=g.dataset.pin; save(); render() } });
  box.querySelectorAll('[data-pin]').forEach(g=>g.addEventListener('click',e=>e.stopPropagation()));
};
})();
