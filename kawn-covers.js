/* ===== أغلفة «كون»: لوحاتٌ مرسومة بالكامل لكلّ عالَم ===== */
(function(){
const W=800,H=500;
let U=0,R=1;
const rnd=()=>{R=(R*9301+49297)%233280;return R/233280};
const f=n=>Math.round(n*10)/10;

/* —— مرشّحات مشتركة: ملمس الورق والتّوهّج —— */
const DEFS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<filter id="kvGrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .28  0 0 0 0 .2  0 0 0 .55 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
<filter id="kvSoft"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="kvGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
<filter id="kvHaze"><feGaussianBlur stdDeviation="2.2"/></filter>
</defs></svg>`;
if(!document.getElementById('kvDefs')){const d=document.createElement('div');d.id='kvDefs';d.innerHTML=DEFS;document.body.appendChild(d.firstChild)}

/* —— أدوات الرّسم —— */
function lg(stops,x2,y2){const id='kv'+(++U);return {id,def:`<linearGradient id="${id}" x1="0" y1="0" x2="${x2||0}" y2="${y2===undefined?1:y2}">${stops.map((c,i)=>`<stop offset="${(i/(stops.length-1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`}}
function rg(stops,cx,cy,r){const id='kv'+(++U);return {id,def:`<radialGradient id="${id}" cx="${cx||.5}" cy="${cy||.5}" r="${r||.5}">${stops.map(s=>`<stop offset="${s[0]}" stop-color="${s[1]}" stop-opacity="${s[2]===undefined?1:s[2]}"/>`).join('')}</radialGradient>`}}
const SKY={day:['#5DB8EC','#9AD4F2','#D9F0FA'],dusk:['#2C2F63','#7A4F86','#E5806A','#F7C77D'],night:['#0E1638','#1F2B5E','#3B3F78'],dawn:['#6D8FD6','#E9A6B8','#FAD7A0'],gold:['#7FC4EA','#F6D9A6','#F7B47A']};
function sky(p,t){const g=lg(SKY[t]);p.d.push(g.def);p.s.push(`<rect width="${W}" height="${H}" fill="url(#${g.id})"/>`)}
function stars(p,n,yMax){for(let i=0;i<n;i++){const x=rnd()*W,y=rnd()*(yMax||260),r=rnd()<.15?2.2:1+rnd();p.s.push(`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff" opacity="${f(.4+rnd()*.6)}"/>`);if(r>2)p.s.push(`<path d="M${f(x-6)} ${f(y)}h12M${f(x)} ${f(y-6)}v12" stroke="#fff" stroke-width="1" opacity=".6"/>`)}}
function sun(p,x,y,r,c){const g=rg([[0,c||'#FFF4C2'],[.35,c||'#FFE08A',.8],[1,'#FFD27A',0]]);p.d.push(g.def);p.s.push(`<circle cx="${x}" cy="${y}" r="${r*3.4}" fill="url(#${g.id})"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c||'#FFF1B5'}"/>`)}
function moon(p,x,y,r){const g=rg([[0,'#FFF6D5',.55],[1,'#FFF6D5',0]]);p.d.push(g.def);p.s.push(`<circle cx="${x}" cy="${y}" r="${r*3}" fill="url(#${g.id})"/><circle cx="${x}" cy="${y}" r="${r}" fill="#FFF3C4"/><circle cx="${x+r*.42}" cy="${y-r*.25}" r="${r*.92}" fill="${p.moonBg||'#1F2B5E'}"/><circle cx="${x-r*.35}" cy="${y+r*.3}" r="${r*.12}" fill="#F3E3A6"/>`)}
function cloud(p,x,y,s,tint){const sh=tint||'#D6E3F3';p.s.push(`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-120 30 Q-128 0 -96 -6 Q-92 -40 -52 -38 Q-34 -74 6 -66 Q40 -86 66 -52 Q104 -58 108 -22 Q136 -14 126 18 Q128 36 100 38 H-100 Q-124 40 -120 30Z" fill="#fff"/><path d="M-120 30 Q-60 12 0 26 Q60 10 126 18 Q128 36 100 38 H-100 Q-124 40 -120 30Z" fill="${sh}"/><path d="M-70 -30 Q-50 -44 -30 -36 M10 -60 Q34 -70 52 -52" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".9"/></g>`)}
/* سلسلة جبليّة متعرّجة بطبقات صخريّة */
function ridge(p,y0,amp,cols,o){o=o||{};const n=o.n||14,pts=[];for(let i=0;i<=n;i++){pts.push([i/n*W,y0-rnd()*amp-(o.peak&&Math.abs(i/n-o.peak)<.18?amp*.6:0)])}
 let d=`M0 ${H} L${pts.map(q=>f(q[0])+' '+f(q[1])).join(' L')} L${W} ${H}Z`;const g=lg(cols);p.d.push(g.def);
 p.s.push(`<path d="${d}" fill="url(#${g.id})"${o.stroke?` stroke="${o.stroke}" stroke-width="2"`:''}/>`);
 if(o.strata){for(let k=1;k<=o.strata;k++){const yy=y0+k*(o.gap||16);p.s.push(`<path d="M0 ${f(yy+rnd()*8)} Q${W*.3} ${f(yy-10+rnd()*20)} ${W*.55} ${f(yy+rnd()*10)} T${W} ${f(yy+rnd()*10)}" stroke="${o.strataC||'rgba(90,50,30,.25)'}" stroke-width="2" fill="none"/>`)}}
 if(o.snowlight)pts.forEach((q,i)=>{if(i%2===0&&i<n)p.s.push(`<path d="M${f(q[0])} ${f(q[1])} L${f(q[0]+W/n*.5)} ${f(q[1]+14)}" stroke="${o.snowlight}" stroke-width="3" opacity=".6"/>`)})}
function haze(p,y,h,c,op){const g=lg([c+'00',c],0,1);p.d.push(g.def.replace(`stop-color="${c}00"`,`stop-color="${c}" stop-opacity="0"`));p.s.push(`<rect y="${y}" width="${W}" height="${h}" fill="url(#${g.id})" opacity="${op||.6}"/>`)}
function sea(p,y,cols,o){o=o||{};const g=lg(cols);p.d.push(g.def);p.s.push(`<rect y="${y}" width="${W}" height="${H-y}" fill="url(#${g.id})"/>`);
 for(let i=0;i<(o.waves||26);i++){const x=rnd()*W,yy=y+8+Math.pow(rnd(),1.3)*(H-y-10),w=10+(yy-y)/(H-y)*40;p.s.push(`<path d="M${f(x)} ${f(yy)} q${f(w/2)} -${f(w/6)} ${f(w)} 0" stroke="${o.crest||'#CFEFF7'}" stroke-width="${f(1.5+(yy-y)/(H-y)*2.5)}" fill="none" opacity=".7" stroke-linecap="round"/>`)}
 if(o.glitter)for(let i=0;i<14;i++){const x=o.glitter+(rnd()-.5)*90,yy=y+6+rnd()*60;p.s.push(`<path d="M${f(x)} ${f(yy)} h${f(10+rnd()*30)}" stroke="${o.gc||'#FFE7A0'}" stroke-width="3" stroke-linecap="round" opacity=".85"/>`)}}
function sand(p,y,c1,c2){const g=lg([c1,c2]);p.d.push(g.def);p.s.push(`<path d="M0 ${y} Q${W*.3} ${y-14} ${W*.6} ${y+4} T${W} ${y-6} V${H} H0Z" fill="url(#${g.id})"/><path d="M0 ${y+3} Q${W*.3} ${y-11} ${W*.6} ${y+7} T${W} ${y-3}" stroke="#FFF3D6" stroke-width="5" fill="none" opacity=".7"/>`);
 for(let i=0;i<30;i++)p.s.push(`<circle cx="${f(rnd()*W)}" cy="${f(y+14+rnd()*(H-y-14))}" r="${f(.8+rnd()*1.6)}" fill="#9C7A4E" opacity=".35"/>`)}
/* نخلة مفصّلة: جذعٌ بحلقات، وسعفٌ بوريقات، وعذوقُ تمر */
function palm(p,x,y,s,lean,c){c=c||['#2F7D4E','#46A35F'];lean=lean||0;const top=[x+lean*s,y-200*s];
 let t=`<path d="M${x} ${y} Q${f(x+lean*s*.2+8*s)} ${f(y-100*s)} ${f(top[0])} ${f(top[1])}" stroke="#6B4A2E" stroke-width="${f(15*s)}" fill="none" stroke-linecap="round"/>`;
 for(let i=1;i<10;i++){const k=i/10,px=x+(top[0]-x)*k+Math.sin(k*3)*4*s,py=y+(top[1]-y)*k;t+=`<path d="M${f(px-7*s)} ${f(py)} q${f(7*s)} ${f(4*s)} ${f(14*s)} 0" stroke="#4A3220" stroke-width="${f(2.2*s)}" fill="none"/>`}
 const fr=[-168,-140,-112,-80,-52,-24,4,30,-96];fr.forEach((a,j)=>{const r=a*Math.PI/180,L=(110+rnd()*30)*s,ex=top[0]+Math.cos(r)*L,ey=top[1]+Math.sin(r)*L*.55+L*.38,cx=top[0]+Math.cos(r)*L*.5,cy=top[1]-30*s+Math.sin(r)*L*.2;const col=c[j%2];
  t+=`<path d="M${f(top[0])} ${f(top[1])} Q${f(cx)} ${f(cy)} ${f(ex)} ${f(ey)}" stroke="${col}" stroke-width="${f(6*s)}" fill="none" stroke-linecap="round"/>`;
  for(let q=1;q<8;q++){const k=q/8,bx=(1-k)*(1-k)*top[0]+2*(1-k)*k*cx+k*k*ex,by=(1-k)*(1-k)*top[1]+2*(1-k)*k*cy+k*k*ey;t+=`<path d="M${f(bx)} ${f(by)} l${f(-8*s*(1-k*.5))} ${f(14*s*(1-k*.4))} M${f(bx)} ${f(by)} l${f(8*s*(1-k*.5))} ${f(14*s*(1-k*.4))}" stroke="${col}" stroke-width="${f(3*s)}" stroke-linecap="round"/>`}});
 t+=[0,1,2,3,4].map(i=>`<circle cx="${f(top[0]-10*s+i*5*s)}" cy="${f(top[1]+12*s+(i%2)*6*s)}" r="${f(5*s)}" fill="${i%2?'#B5651D':'#D98A2B'}"/>`).join('');p.s.push(`<g>${t}</g>`)}
/* بيتٌ عُمانيّ من الطّين بشرفاتٍ ونوافذَ خشبيّة */
function house(p,x,y,w,h,c,o){o=o||{};const lit=o.lit;let t=`<rect x="${x}" y="${y-h}" width="${w}" height="${h}" fill="${c}"/><rect x="${x}" y="${y-h}" width="${f(w*.12)}" height="${h}" fill="#000" opacity=".08"/>`;
 const n=Math.max(3,Math.round(w/22));for(let i=0;i<n;i++)t+=`<path d="M${f(x+i*w/n+2)} ${y-h} v-9 q${f(w/n/2-2)} -7 ${f(w/n-4)} 0 v9Z" fill="${c}"/>`;
 t+=`<path d="M${x} ${f(y-h+6)} h${w}" stroke="#000" stroke-opacity=".12" stroke-width="3"/>`;
 const wn=o.win||Math.max(1,Math.round(w/60));for(let i=0;i<wn;i++){const wx=x+(i+.5)*w/wn-10,wy=y-h+h*.28;t+=`<rect x="${f(wx)}" y="${f(wy)}" width="20" height="28" rx="10" fill="${lit?'#FFD36B':'#5E3A1E'}"/>${lit?`<circle cx="${f(wx+10)}" cy="${f(wy+14)}" r="22" fill="#FFD36B" opacity=".18"/>`:`<path d="M${f(wx+10)} ${f(wy+2)} v24 M${f(wx+2)} ${f(wy+14)} h16" stroke="#C98F4A" stroke-width="2"/>`}`}
 if(o.door)t+=`<path d="M${f(x+w*.5-13)} ${y} v-34 q13 -14 26 0 v34Z" fill="${o.door}" stroke="#4A2E1C" stroke-width="2"/><path d="M${f(x+w*.5)} ${y-46} v46" stroke="#4A2E1C" stroke-width="2"/>`;
 p.s.push(`<g>${t}</g>`)}
function tower(p,x,y,r,h,c){p.s.push(`<g><path d="M${x-r} ${y} V${y-h} H${x+r} V${y}Z" fill="${c}"/><path d="M${x-r} ${y} V${y-h} H${x-r*.6} V${y}Z" fill="#000" opacity=".1"/>${[0,1,2,3,4].map(i=>`<path d="M${f(x-r+i*r*.5)} ${y-h} v-12 h${f(r*.32)} v12Z" fill="${c}"/>`).join('')}${[0,1].map(i=>`<rect x="${f(x-4)}" y="${f(y-h+24+i*40)}" width="8" height="16" rx="4" fill="#5E3A1E"/>`).join('')}</g>`)}
function lanterns(p,y,cols,sag){const n=cols.length;let t=`<path d="M-10 ${y} Q${W/2} ${y+sag} ${W+10} ${y}" stroke="#3B2A1E" stroke-width="2" fill="none"/>`;
 for(let i=0;i<n;i++){const x=(i+.5)*W/n,k=x/W,yy=y+sag*4*k*(1-k)*.5*2;t+=`<path d="M${f(x)} ${f(yy)} v10" stroke="#3B2A1E" stroke-width="2"/><circle cx="${f(x)}" cy="${f(yy+22)}" r="22" fill="${cols[i]}" opacity=".25" filter="url(#kvGlow)"/><rect x="${f(x-9)}" y="${f(yy+10)}" width="18" height="24" rx="6" fill="${cols[i]}" stroke="#3B2A1E" stroke-width="2"/><path d="M${f(x-6)} ${f(yy+10)} v24 M${f(x+6)} ${f(yy+10)} v24" stroke="#3B2A1E" stroke-width="1" opacity=".5"/>`}p.s.push(`<g>${t}</g>`)}
function dhow(p,x,y,s,sail){p.s.push(`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -150 V0" stroke="#5E3A1E" stroke-width="7"/><path d="M-110 -120 Q0 -165 110 -168 L4 -24 Q-60 -50 -110 -120Z" fill="${sail||'#FBF3DE'}"/><path d="M-80 -118 Q0 -148 80 -150 M-50 -92 Q0 -116 56 -118" stroke="#E2D3AE" stroke-width="4" fill="none"/><path d="M-122 -120 L122 -170" stroke="#5E3A1E" stroke-width="5" stroke-linecap="round"/><path d="M-150 0 Q-120 -14 -96 -10 L130 -10 Q160 -30 168 -54 L172 -30 Q162 28 128 40 H-96 Q-138 30 -150 0Z" fill="#9A5E30"/><path d="M-136 12 L156 4" stroke="#C98F4A" stroke-width="6"/><path d="M-120 28 L144 22" stroke="#7A4622" stroke-width="4"/>${[-90,-40,10,60,110].map(v=>`<circle cx="${v}" cy="12" r="3.5" fill="#F2D27A"/>`).join('')}<path d="M0 -150 l22 -8 l-22 -8Z" fill="#E5484D"/></g>`)}
function gull(p,x,y,s,c){p.s.push(`<path transform="translate(${x} ${y}) scale(${s})" d="M-18 0 Q-9 -10 0 0 Q9 -10 18 0" fill="none" stroke="${c||'#2B2A3A'}" stroke-width="3" stroke-linecap="round"/>`)}
function flowers(p,y,n,cols){for(let i=0;i<n;i++){const x=rnd()*W,yy=y+rnd()*(H-y),c=cols[i%cols.length];p.s.push(`<path d="M${f(x)} ${f(yy)} v-${f(8+rnd()*10)}" stroke="#3E8E55" stroke-width="2"/><circle cx="${f(x)}" cy="${f(yy-12)}" r="${f(3+rnd()*2)}" fill="${c}"/>`)}}
function grass(p,y,c){for(let i=0;i<60;i++){const x=rnd()*W,yy=y+rnd()*(H-y);p.s.push(`<path d="M${f(x)} ${f(yy)} q-3 -10 -6 -16 M${f(x)} ${f(yy)} q2 -12 0 -18 M${f(x)} ${f(yy)} q4 -9 8 -14" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round"/>`)}}
function rays(p,x,y,c,n,spread){for(let i=0;i<n;i++){const a=(-spread/2+spread*i/(n-1))*Math.PI/180+Math.PI/2;p.s.push(`<path d="M${x} ${y} L${f(x+Math.cos(a-.05)*700)} ${f(y+Math.sin(a-.05)*700)} L${f(x+Math.cos(a+.05)*700)} ${f(y+Math.sin(a+.05)*700)}Z" fill="${c}" opacity=".09"/>`)}}
/* غرفة داخليّة عُمانيّة: جدارٌ بمشاكٍ ونافذةٌ وسجّادة */
function room(p,o){o=o||{};const g=lg([o.wall||'#F3E2C7',o.wall2||'#E6CDA8']);p.d.push(g.def);p.s.push(`<rect width="${W}" height="${H}" fill="url(#${g.id})"/>`);
 const fl=lg([o.floor||'#C99A68',o.floor2||'#A9774A']);p.d.push(fl.def);p.s.push(`<path d="M0 ${o.fy||380} H${W} V${H} H0Z" fill="url(#${fl.id})"/><path d="M0 ${o.fy||380} H${W}" stroke="#8A5E38" stroke-width="4"/>`);
 if(o.window){const [wx,wy,ww,wh]=o.window;p.s.push(`<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" rx="${ww/2}" ry="${ww/2}" fill="${o.view||'#9AD4F2'}"/><path d="M${wx+ww/2} ${wy} V${wy+wh} M${wx} ${wy+wh*.5} H${wx+ww}" stroke="#7A4A26" stroke-width="5"/><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" rx="${ww/2}" ry="${ww/2}" fill="none" stroke="#7A4A26" stroke-width="8"/>`);
  if(o.sunray)rays(p,wx+ww/2,wy+wh/2,'#FFF3C4',5,40)}
 (o.niches||[]).forEach(([nx,ny])=>p.s.push(`<path d="M${nx} ${ny+70} V${ny+20} Q${nx+25} ${ny-6} ${nx+50} ${ny+20} V${ny+70}Z" fill="#000" opacity=".12"/><path d="M${nx+4} ${ny+70} h42" stroke="#fff" stroke-width="3" opacity=".5"/>`));
 if(o.rug){const [rx,ry,rw,rh,c1,c2]=o.rug;let t=`<path d="M${rx+30} ${ry} H${rx+rw-30} L${rx+rw} ${ry+rh} H${rx} Z" fill="${c1}"/><path d="M${rx+44} ${ry+8} H${rx+rw-44} L${rx+rw-18} ${ry+rh-8} H${rx+18} Z" fill="none" stroke="${c2}" stroke-width="4"/>`;for(let i=0;i<7;i++)t+=`<path d="M${f(rx+rw/2-60+i*20)} ${ry+rh/2} l10 -10 l10 10 l-10 10Z" fill="${c2}" opacity=".8"/>`;p.s.push(t)}}
function grain(p){p.s.push(`<rect width="${W}" height="${H}" filter="url(#kvGrain)" opacity=".22" style="mix-blend-mode:multiply"/>`)}
function vignette(p){const g=rg([[.6,'#000',0],[1,'#000',.2]],.5,.45,.75);p.d.push(g.def);p.s.push(`<rect width="${W}" height="${H}" fill="url(#${g.id})"/>`)}
function hero(p,sym,vb,x,y,w,h,o){o=o||{};const v=vb.split(' ').length===2?`0 0 ${vb}`:vb;p.s.push(`<ellipse cx="${x+w/2}" cy="${y+h-4}" rx="${w*.36}" ry="${f(h*.05)}" fill="#000" opacity="${o.sh||.22}" filter="url(#kvHaze)"/><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${v}" overflow="visible"><use href="#${sym}"/></svg>`)}

/* ===== وصفاتُ اللّوحات ===== */
const P={
 'birkat-alasrar'(p,w){sky(p,'day');cloud(p,190,90,.9);cloud(p,590,60,1.1);ridge(p,250,40,['#EBC49A','#D9A877'],{n:10});ridge(p,150,120,['#E2A26C','#B66E40'],{n:8,strata:6,gap:24});haze(p,200,120,'#F6E7D3',.4);
  [[220,330,.9,-10],[290,325,1.05,8],[520,330,1,-6],[600,334,.85,12],[400,338,.7,4]].forEach(q=>palm(p,...q));p.s.push('<path d="M140 340 Q400 318 680 340 L680 350 H140Z" fill="#3E8E55"/>');
  for(let i=0;i<14;i++)p.s.push(`<circle cx="${f(160+rnd()*500)}" cy="${f(332+rnd()*10)}" r="4" fill="#F48FB1"/>`);
  sea(p,345,['#64E3D4','#25A9BA','#0F7393'],{waves:20,crest:'#E8FFFB'});[[400,420,90],[400,420,55],[400,420,24]].forEach(([x,y,r])=>p.s.push(`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f(r*.26)}" fill="none" stroke="#E8FFFB" stroke-width="3" opacity=".85"/>`));
  p.s.push('<path d="M-30 500 Q0 400 120 396 Q210 400 230 500Z" fill="#EDE3D2"/><path d="M30 412 Q80 396 140 402" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M610 500 Q640 420 760 414 Q820 420 830 500Z" fill="#E7DCC8"/>')},
 'daftar-jaddi'(p,w){sky(p,'dusk');stars(p,30,140);sun(p,250,330,46,'#FFE7A0');cloud(p,600,150,.8,'#E9A0A0');ridge(p,330,20,['#8E6E86','#7E5F7C'],{n:10});
  for(let i=0;i<10;i++)house(p,470+i*34,340,30,20+(i*13)%22,'#F3E4D2',{win:1,lit:true});tower(p,730,340,12,110,'#fff');p.s.push('<rect x="718" y="214" width="24" height="16" fill="#FFE27A"/><path d="M730 222 L470 180 L470 250Z" fill="#FFF3B0" opacity=".2"/><path d="M718 270 h24 M718 300 h24" stroke="#E5484D" stroke-width="10"/>');
  sea(p,340,['#4C8FB0','#2B6E93','#173F5E'],{waves:30,glitter:250});dhow(p,330,420,.9);gull(p,560,110,1.2,'#2B2A3A');gull(p,610,90,.9,'#2B2A3A');sand(p,455,'#E7C48C','#D3A86A');hero(p,w.sym,w.vb,610,380,130,100)},
 'qaranqashooh'(p,w){p.moonBg='#1A2453';sky(p,'night');stars(p,70,200);moon(p,640,80,36);house(p,-10,420,190,210,'#B98455',{lit:true,win:2});house(p,560,420,250,190,'#C99A68',{lit:true,win:3});
  p.s.push('<path d="M180 420 V200 H560 V420Z" fill="#D4A574"/><path d="M180 200 H560" stroke="#000" stroke-opacity=".1" stroke-width="5"/>');for(let i=0;i<16;i++)p.s.push(`<path d="M${184+i*23} 200 v-10 q10 -7 20 0 v10Z" fill="#D4A574"/>`);
  p.s.push('<path d="M310 420 V290 Q370 240 430 290 V420Z" fill="#E3A21A" stroke="#4A2E1C" stroke-width="5"/><path d="M370 266 V420" stroke="#4A2E1C" stroke-width="5"/>');for(let r=0;r<4;r++)for(let c=0;c<2;c++)p.s.push(`<circle cx="${335+c*70}" cy="${310+r*28}" r="5" fill="#5E3A1E"/>`);
  p.s.push('<rect x="350" y="330" width="40" height="6" fill="#5E3A1E"/><circle cx="356" cy="356" r="6" fill="none" stroke="#C9A35A" stroke-width="3"/>');lanterns(p,120,['#E5484D','#F2B33D','#2EAD65','#2F6FE0','#C2306A','#F28C3B','#7B5CD6'],50);
  p.s.push('<path d="M0 420 H800 V500 H0Z" fill="#8C6A4A"/>');for(let i=0;i<40;i++)p.s.push(`<ellipse cx="${f(rnd()*800)}" cy="${f(430+rnd()*66)}" rx="${f(8+rnd()*14)}" ry="${f(3+rnd()*3)}" fill="#7A5A3C"/>`);
  [[150,455,'#E5484D'],[230,470,'#2F6FE0'],[540,462,'#2EAD65'],[620,476,'#F2B33D']].forEach(([x,y,c])=>p.s.push(`<g transform="translate(${x} ${y})"><path d="M-26 0 L-46 -14 L-42 0 L-46 14Z M26 0 L46 -14 L42 0 L46 14Z" fill="#F2B33D" stroke="#3B2A1E" stroke-width="2"/><ellipse rx="28" ry="19" fill="${c}" stroke="#3B2A1E" stroke-width="2.5"/><path d="M-14 -8 q14 -8 28 0" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/></g>`))},
 'mughanit-mutrah'(p,w){sky(p,'gold');cloud(p,170,70,.8);ridge(p,190,90,['#B08868','#8A6448'],{n:12,strata:4,gap:30});tower(p,640,260,30,120,'#E9D8BE');
  sea(p,300,['#4FA3C7','#2C7FA8'],{waves:14});p.s.push('<path d="M0 330 H800 V500 H0Z" fill="#E9DCC6"/>');
  for(let i=0;i<4;i++){const x=40+i*190;p.s.push(`<path d="M${x} 500 V380 Q${x+80} 310 ${x+160} 380 V500Z" fill="#F7EEDD"/><path d="M${x+18} 500 V386 Q${x+80} 330 ${x+142} 386 V500Z" fill="#7A4A26"/>`);
   for(let k=0;k<5;k++)p.s.push(`<rect x="${x+30+k*20}" y="${410+(k%2)*20}" width="16" height="16" rx="3" fill="${['#E5484D','#F2B33D','#2F6FE0','#2EAD65','#C2306A'][(k+i)%5]}"/>`);
   p.s.push(`<path d="M${x+20} 470 H${x+140}" stroke="#C9A35A" stroke-width="5"/>`)}
  lanterns(p,330,['#F2B33D','#E5484D','#F2B33D','#2EAD65','#F2B33D'],20);hero(p,w.sym,w.vb,330,390,140,110)},
 'bayt-alsawt'(p,w){room(p,{wall:'#F7E6CF',wall2:'#EBD2AE',window:[560,70,130,190],view:'#9AD4F2',sunray:1,niches:[[80,80],[160,80]],rug:[180,400,440,90,'#B4232A','#F2B33D'],fy:390});
  for(let i=0;i<4;i++)p.s.push(`<path d="M${f(430+i*40)} ${f(230-i*10)} q20 -30 0 -60" stroke="#2F6FE0" stroke-width="5" fill="none" opacity="${f(.8-i*.15)}" stroke-linecap="round"/>`);hero(p,w.sym,w.vb,230,210,250,220)},
 'zajil-aljumla-alismiyya'(p,w){const g=lg(['#2A3550','#4D5E80','#8A9BB5']);p.d.push(g.def);p.s.push(`<rect width="800" height="500" fill="url(#${g.id})"/>`);cloud(p,200,90,1.2,'#9AA6BD');cloud(p,560,70,1.4,'#8A96AD');cloud(p,380,150,.9,'#9AA6BD');
  p.s.push('<path d="M600 120 L570 200 L600 196 L560 290" stroke="#FFF3B0" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M600 120 L570 200 L600 196 L560 290" stroke="#FFE27A" stroke-width="16" fill="none" opacity=".25" filter="url(#kvHaze)"/>');
  sea(p,330,['#2B6E93','#173F5E','#0E2A44'],{waves:40,crest:'#BFE0F0'});for(let i=0;i<8;i++)p.s.push(`<path d="M${f(rnd()*800)} ${f(340+rnd()*140)} q30 -40 60 0" fill="#3E86B0" opacity=".6"/>`);
  for(let i=0;i<10;i++){const x=80+rnd()*640,y=120+rnd()*200,a=rnd()*60-30;p.s.push(`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})"><rect x="-16" y="-11" width="32" height="22" rx="2" fill="#FFF8E7"/><path d="M-16 -11 L0 2 L16 -11" stroke="#C9A35A" stroke-width="2" fill="none"/></g>`)}
  hero(p,w.sym,w.vb,280,170,230,210,{sh:0})},
 'rasail-alzujajat'(p,w){sky(p,'dawn');sun(p,560,300,40,'#FFE7A0');cloud(p,200,110,.8,'#F4B9C6');sea(p,300,['#7FB8D9','#3E8AB4','#226A92'],{waves:22,glitter:560,gc:'#FFF0C4'});
  p.s.push('<path d="M0 360 Q200 330 420 350 Q600 368 800 344 V500 H0Z" fill="#F0D5A8"/><path d="M0 366 Q200 336 420 356 Q600 374 800 350" stroke="#fff" stroke-width="7" fill="none" opacity=".7"/>');
  [[120,420,-20],[600,440,15],[470,470,-8]].forEach(([x,y,a])=>p.s.push(`<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-30" y="-10" width="50" height="20" rx="9" fill="#9ED7C9" opacity=".85" stroke="#4E8F86" stroke-width="2"/><rect x="20" y="-5" width="12" height="10" fill="#A8703F"/><rect x="-22" y="-5" width="30" height="10" fill="#FFF8E7"/></g>`));
  for(let i=0;i<6;i++)p.s.push(`<path d="M${f(30+rnd()*740)} ${f(380+rnd()*110)} l6 -4 l6 4" stroke="#C9A06A" stroke-width="2" fill="none"/>`);hero(p,w.sym,w.vb,260,330,280,170)},
 'shaheen-asmaa-alishara'(p,w){sky(p,'day');cloud(p,640,80,.9);ridge(p,230,50,['#D9B48F','#C2946B'],{n:12});ridge(p,260,90,['#C27A4A','#9A5A34'],{n:9,strata:6,gap:26,peak:.2});
  p.s.push('<path d="M300 500 L330 300 Q400 270 470 300 L520 500Z" fill="#6B3E24"/><path d="M340 500 L360 330 Q400 312 440 330 L470 500Z" fill="#4A2A18"/>');ridge(p,330,60,['#B2683C','#7E4426'],{n:6,strata:4,gap:28});
  haze(p,240,100,'#F6E3CE',.35);for(let i=0;i<5;i++)p.s.push(`<circle cx="${f(60+rnd()*680)}" cy="${f(420+rnd()*60)}" r="${f(10+rnd()*8)}" fill="#5E7F45"/>`);gull(p,180,170,1,'#3B2A1E');hero(p,w.sym,w.vb,440,170,190,170,{sh:0})},
 'naqqusha-adawat-alrabt'(p,w){room(p,{wall:'#F4E8D8',wall2:'#E8D5BC',window:[600,60,120,170],view:'#F6D9A6',sunray:1,niches:[[60,90]],fy:370,floor:'#B98455',floor2:'#94653E'});
  p.s.push('<ellipse cx="380" cy="300" rx="180" ry="120" fill="#FFFDF6" stroke="#E3D2B5" stroke-width="5"/>');
  for(let r=0;r<4;r++)for(let k=0;k<18;k++){const a=k/18*Math.PI*2,rx=40+r*32,ry=26+r*22;p.s.push(`<circle cx="${f(380+Math.cos(a)*rx)}" cy="${f(300+Math.sin(a)*ry)}" r="${4-r*.5}" fill="${['#2F6FE0','#E5484D','#2EAD65','#F2B33D'][r]}"/>`)}
  [['#E5484D',140],['#2F6FE0',190],['#2EAD65',240],['#F2B33D',600]].forEach(([c,x])=>p.s.push(`<g transform="translate(${x} 420)"><rect x="-22" y="-30" width="44" height="60" rx="8" fill="${c}"/><rect x="-26" y="-36" width="52" height="10" rx="4" fill="#C9A35A"/><rect x="-26" y="26" width="52" height="10" rx="4" fill="#C9A35A"/><path d="M-22 -14 h44 M-22 0 h44 M-22 14 h44" stroke="#fff" stroke-opacity=".3" stroke-width="2"/></g>`));
  p.s.push('<path d="M560 300 C600 360 520 400 470 330" stroke="#E5484D" stroke-width="3" fill="none"/>');hero(p,w.sym,w.vb,450,150,110,220,{sh:0})},
 'lughz-qubbaat-alalif'(p,w){room(p,{wall:'#3B3550',wall2:'#2A2540',window:[580,60,140,190],view:'#1F2B5E',niches:[],fy:380,floor:'#4A3A2E',floor2:'#2F241C'});p.moonBg='#1F2B5E';moon(p,650,120,22);
  p.s.push('<path d="M120 380 V300 H520 V380" fill="#6B4A2E"/><rect x="100" y="290" width="440" height="16" fill="#8A6040"/>');rays(p,180,170,'#FFE7A0',5,50);p.s.push('<path d="M180 170 L150 120 L210 120Z" fill="#2EAD65"/><path d="M180 170 V290" stroke="#2B2A3A" stroke-width="5"/><ellipse cx="180" cy="290" rx="30" ry="6" fill="#2B2A3A"/><circle cx="180" cy="190" r="60" fill="#FFE7A0" opacity=".15" filter="url(#kvGlow)"/>');
  [[260,262,-6,'#F2D27A'],[330,268,4,'#E9C46A'],[400,260,-2,'#F6E1B8']].forEach(([x,y,a,c])=>p.s.push(`<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-34" y="-26" width="68" height="46" rx="4" fill="${c}" stroke="#7A5A30" stroke-width="2"/><rect x="-34" y="-26" width="26" height="10" fill="${c}" stroke="#7A5A30" stroke-width="2"/><path d="M-20 -6 h40 M-20 4 h30" stroke="#7A5A30" stroke-width="2"/></g>`));
  p.s.push('<g transform="translate(470 250) rotate(-25)"><circle r="22" fill="#CFE6F2" fill-opacity=".5" stroke="#5E3A1E" stroke-width="6"/><path d="M16 16 L44 44" stroke="#5E3A1E" stroke-width="9" stroke-linecap="round"/></g>');hero(p,w.sym,w.vb,560,250,170,200)},
 'hammooza-alhamza-almutawassita'(p,w){room(p,{wall:'#F7E3C6',wall2:'#EFCFA2',window:[340,50,120,170],view:'#9AD4F2',sunray:1,niches:[[80,70],[640,70]],rug:[100,390,600,100,'#2F6FE0','#F2B33D'],fy:380});
  [[160,330,'#E5484D'],[290,320,'#F2B33D'],[510,320,'#2EAD65'],[640,330,'#7B5CD6']].forEach(([x,y,c])=>p.s.push(`<g transform="translate(${x} ${y})"><rect x="-30" y="-60" width="60" height="16" rx="6" fill="${c}"/><path d="M-26 -44 V40 M26 -44 V40 M-26 0 H26" stroke="#7A4A26" stroke-width="7"/><rect x="-34" y="-6" width="68" height="14" rx="5" fill="${c}"/></g>`));
  for(let i=0;i<6;i++)p.s.push(`<path d="M${f(200+i*80)} ${f(120+rnd()*40)} l6 -14 l6 14" stroke="#7B5CD6" stroke-width="3" fill="none" opacity=".5"/>`);hero(p,w.sym,w.vb,330,170,140,200)},
 'alhamza-almutatarrifa'(p,w){p.moonBg='#2A2350';sky(p,'night');stars(p,40,160);moon(p,120,80,30);tower(p,640,330,46,180,'#C99A68');p.s.push('<path d="M594 150 H686" stroke="#000" stroke-opacity=".15" stroke-width="4"/>');
  house(p,0,330,250,130,'#B98455',{lit:true,win:3});p.s.push('<path d="M0 330 H800 V500 H0Z" fill="#7A5236"/>');
  p.s.push('<path d="M150 500 V360 H650 V500Z" fill="#F0D7B4"/><path d="M150 360 H650" stroke="#C99A68" stroke-width="10"/>');rays(p,400,360,'#FFE7A0',6,70);
  lanterns(p,330,['#F2B33D','#E5484D','#F2B33D','#2EAD65','#F2B33D','#2F6FE0'],30);for(let i=0;i<5;i++)p.s.push(`<circle cx="${200+i*100}" cy="440" r="20" fill="${['#8A5A30','#B5651D','#7A4A26','#A0461C','#8A5A30'][i]}"/><rect x="${186+i*100}" y="456" width="28" height="44" rx="10" fill="#FFF8E7"/>`);hero(p,w.sym,w.vb,520,330,120,170)},
 'saeeda-alamat-altarqeem'(p,w){sky(p,'day');cloud(p,150,80,.9);cloud(p,560,60,1);for(let i=0;i<7;i++)house(p,i*120-20,320,110,100+(i*37)%80,['#F3D6B0','#EFC9A0','#F7E3C6','#E9C092'][i%4],{win:2});
  p.s.push('<path d="M0 330 H800 V500 H0Z" fill="#6A6E78"/><path d="M0 410 H800" stroke="#fff" stroke-width="6" stroke-dasharray="40 30"/><path d="M0 330 H800 V346 H0Z" fill="#B8B2A6"/>');
  [['#E5484D',120,'.'],['#2F6FE0',300,'،'],['#2EAD65',540,'؟'],['#F2B33D',690,'!']].forEach(([c,x,t])=>p.s.push(`<g transform="translate(${x} 330)"><path d="M0 0 V-70" stroke="#4A4A55" stroke-width="5"/><circle cy="-92" r="26" fill="${c}" stroke="#fff" stroke-width="4"/><text y="-80" text-anchor="middle" font-size="38" font-weight="800" fill="#fff" font-family="Baloo Bhaijaan 2,sans-serif">${t}</text></g>`));
  hero(p,w.sym,w.vb,210,330,330,180)},
 'aalam-salima'(p,w){sky(p,'gold');cloud(p,600,80,.9);ridge(p,230,60,['#E7B98E','#CF9668'],{n:10});palm(p,90,350,.9,-8);palm(p,700,340,.8,10);
  p.s.push('<path d="M0 350 Q400 330 800 350 V500 H0Z" fill="#D9C08E"/>');house(p,230,380,300,170,'#E3C29A',{door:'#2F6FE0',win:3});
  p.s.push('<path d="M560 380 Q560 320 610 320 Q660 320 660 380Z" fill="#B87A44"/><ellipse cx="610" cy="330" rx="26" ry="8" fill="#5E3A1E"/><path d="M600 300 q-10 -20 6 -36 M620 300 q-8 -16 6 -30" stroke="#fff" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>');
  flowers(p,410,20,['#F48FB1','#F2B33D','#fff']);hero(p,w.sym,w.vb,300,340,190,150,{sh:0})},
 'adawat-alqiraa'(p,w){room(p,{wall:'#E8F0E6',wall2:'#D6E3D2',window:[600,50,130,180],view:'#9AD4F2',sunray:1,fy:380,floor:'#B98455',floor2:'#94653E'});
  for(let s=0;s<3;s++){p.s.push(`<rect x="60" y="${80+s*90}" width="300" height="10" fill="#8A5A30"/>`);let x=70;while(x<340){const bw=14+rnd()*14,bh=50+rnd()*26;p.s.push(`<rect x="${f(x)}" y="${f(80+s*90-bh)}" width="${f(bw)}" height="${f(bh)}" rx="2" fill="${['#E5484D','#2F6FE0','#2EAD65','#F2B33D','#7B5CD6','#E07A1F'][Math.floor(rnd()*6)]}"/>`);x+=bw+3}}
  p.s.push('<rect x="380" y="330" width="380" height="16" fill="#8A5A30"/><path d="M400 346 V460 M740 346 V460" stroke="#6B4A2E" stroke-width="12"/>');hero(p,w.sym,w.vb,450,190,240,160)},
 'falaj-altalaqa'(p,w){sky(p,'day');cloud(p,220,70,.8);ridge(p,200,70,['#D9A877','#B9804E'],{n:10,strata:3,gap:30});
  [[60,330,1,-6],[150,320,1.1,8],[640,320,1.05,-8],[740,330,.9,6],[260,300,.7,4],[540,300,.75,-4]].forEach(q=>palm(p,...q));p.s.push('<path d="M0 320 H800 V500 H0Z" fill="#7DBE6A"/>');grass(p,330,'#5FA052');
  p.s.push('<path d="M300 500 L370 330 H430 L500 500Z" fill="#C9B289"/><path d="M325 500 L382 340 H418 L475 500Z" fill="#46C2D4"/>');for(let i=0;i<8;i++)p.s.push(`<path d="M${f(390+(rnd()-.5)*20)} ${f(350+i*18)} h${f(10+i*3)}" stroke="#E8FFFB" stroke-width="2.5" stroke-linecap="round"/>`);
  flowers(p,380,24,['#F48FB1','#F2B33D','#fff','#E5484D']);hero(p,w.sym,w.vb,560,360,180,130)},
 'qitar-aljumla'(p,w){sky(p,'gold');sun(p,640,140,40);cloud(p,200,90,.8,'#F2CFA8');ridge(p,260,40,['#E9B27A','#D49162'],{n:8});
  p.s.push('<path d="M0 300 Q200 260 380 300 T800 290 V500 H0Z" fill="#E9C48E"/><path d="M0 360 Q260 320 520 360 T800 350 V500 H0Z" fill="#DDB077"/>');
  p.s.push('<path d="M0 430 Q400 400 800 430" stroke="#6B4A2E" stroke-width="6" fill="none"/><path d="M0 446 Q400 416 800 446" stroke="#6B4A2E" stroke-width="6" fill="none"/>');for(let i=0;i<24;i++)p.s.push(`<path d="M${i*35} ${f(424+Math.abs(i-11.5)*1.2)} v26" stroke="#8A6040" stroke-width="6"/>`);
  palm(p,90,330,.6,4);palm(p,720,320,.55,-4);hero(p,w.sym,w.vb,300,250,240,200)},
 'jihaz-altahakkum'(p,w){room(p,{wall:'#EAE2F4',wall2:'#D7CBEA',window:[60,60,110,160],view:'#F6D9A6',sunray:1,rug:[150,410,500,80,'#2F6FE0','#F2B33D'],fy:400});
  p.s.push('<rect x="260" y="90" width="320" height="200" rx="16" fill="#2B2A3A"/><rect x="276" y="106" width="288" height="168" rx="8" fill="#5FB8E8"/><path d="M276 230 Q400 190 564 236 V274 H276Z" fill="#7DBE6A"/><circle cx="500" cy="150" r="20" fill="#FFE27A"/><rect x="330" y="290" width="180" height="70" rx="8" fill="#8A5A30"/><path d="M380 106 l40 40 l40 -40" stroke="#E5484D" stroke-width="5" fill="none" opacity="0"/>');
  hero(p,w.sym,w.vb,560,250,110,200)},
 'robo-alamr-walnahy'(p,w){room(p,{wall:'#E4F1EC',wall2:'#D0E6DD',window:[600,50,130,180],view:'#9AD4F2',sunray:1,fy:390,floor:'#C9B289',floor2:'#A98F66'});
  p.s.push('<rect x="60" y="70" width="440" height="200" rx="10" fill="#2F5D4A" stroke="#8A5A30" stroke-width="10"/>');p.s.push('<text x="430" y="140" font-size="34" font-weight="800" fill="#fff" opacity=".85" font-family="Baloo Bhaijaan 2,sans-serif" text-anchor="end">قِفْ   تَقَدَّمْ</text><path d="M110 200 q60 -30 120 0" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>');
  for(let i=0;i<4;i++)p.s.push(`<rect x="${40+i*190}" y="400" width="150" height="16" rx="4" fill="#E9A84C"/><path d="M${55+i*190} 416 V480 M${175+i*190} 416 V480" stroke="#7A5A30" stroke-width="7"/>`);hero(p,w.sym,w.vb,300,200,180,230)},
 'laylat-alfaqs'(p,w){p.moonBg='#152050';sky(p,'night');stars(p,80,240);moon(p,600,90,34);sea(p,280,['#26406E','#18305A','#0F2246'],{waves:24,glitter:600,gc:'#FFF3C4'});
  p.s.push('<path d="M0 340 Q300 310 520 330 Q680 344 800 324 V500 H0Z" fill="#8A7660"/><path d="M0 346 Q300 316 520 336 Q680 350 800 330" stroke="#CFE6F2" stroke-width="5" fill="none" opacity=".5"/>');
  [[160,440],[250,470],[560,450],[660,470],[420,480]].forEach(([x,y])=>p.s.push(`<ellipse cx="${x}" cy="${y}" rx="16" ry="12" fill="#F4EFE0"/><path d="M${x-10} ${y-6} l6 6 l5 -6 l5 6" stroke="#B9AE93" stroke-width="2" fill="none"/>`));
  for(let i=0;i<6;i++)p.s.push(`<path d="M${f(200+rnd()*400)} ${f(400+rnd()*80)} l-8 -12 m8 12 l8 -12" stroke="#6E5E4A" stroke-width="2"/>`);hero(p,w.sym,w.vb,320,330,200,160)},
 'albalun-walbab'(p,w){sky(p,'day');cloud(p,620,70,.9);ridge(p,170,70,['#9FB79A','#7E9C7A'],{n:10});
  for(let t=0;t<5;t++){const y=250+t*50;p.s.push(`<path d="M0 ${y} Q400 ${y-24} 800 ${y} V${y+50} H0Z" fill="${['#8DB56A','#7DAA5C','#6E9E50','#5F9146','#53843E'][t]}"/><path d="M0 ${y} Q400 ${y-24} 800 ${y}" stroke="#B59B76" stroke-width="7" fill="none"/>`);
   for(let k=0;k<6;k++){const x=40+k*140+(t%2)*60+rnd()*20;p.s.push(`<circle cx="${f(x)}" cy="${y-6}" r="22" fill="#3E7D3A"/><circle cx="${f(x-8)}" cy="${y-10}" r="6" fill="#D8343C"/><circle cx="${f(x+10)}" cy="${y-2}" r="5" fill="#D8343C"/>`)}}
  hero(p,w.sym,w.vb,250,250,300,200)},
 'marid-alfanus'(p,w){p.moonBg='#2A1F4E';const g=lg(['#2A1F4E','#4B2F6B','#8A4C7A']);p.d.push(g.def);p.s.push(`<rect width="800" height="500" fill="url(#${g.id})"/>`);stars(p,50,220);
  tower(p,560,380,80,210,'#B98455');p.s.push('<path d="M480 170 H640" stroke="#000" stroke-opacity=".15" stroke-width="6"/>');house(p,0,380,260,150,'#A9774A',{lit:true,win:3});house(p,680,380,140,120,'#B98455',{lit:true,win:1});palm(p,300,380,.8,6,['#2A5A3A','#356B46']);
  p.s.push('<path d="M0 380 H800 V500 H0Z" fill="#5E4232"/>');const r=rg([[0,'#FFE7A0',.9],[1,'#FFE7A0',0]]);p.d.push(r.def);p.s.push(`<circle cx="400" cy="360" r="200" fill="url(#${r.id})"/>`);
  for(let i=0;i<24;i++)p.s.push(`<circle cx="${f(300+rnd()*200)}" cy="${f(160+rnd()*200)}" r="${f(1.5+rnd()*2.5)}" fill="#FFF3B0"/>`);hero(p,w.sym,w.vb,300,190,200,220)},
 'kamirat-salim'(p,w){sky(p,'day');sun(p,660,90,34);cloud(p,250,90,.9);sea(p,250,['#6CC3E0','#2E8FBF','#1E6E9E'],{waves:30});dhow(p,600,280,.35);
  p.s.push('<path d="M0 330 Q300 300 520 322 Q680 336 800 316 V500 H0Z" fill="#F2DCAE"/><path d="M0 336 Q300 306 520 328 Q680 342 800 322" stroke="#fff" stroke-width="8" fill="none" opacity=".8"/>');
  palm(p,80,360,.85,-6);p.s.push('<g transform="translate(560 430)"><path d="M-60 0 Q0 -70 60 0Z" fill="#E5484D"/><path d="M-30 0 Q0 -70 30 0" fill="#fff"/><path d="M0 -64 V40" stroke="#6B4A2E" stroke-width="4"/></g>');
  for(let i=0;i<8;i++)p.s.push(`<circle cx="${f(rnd()*800)}" cy="${f(380+rnd()*110)}" r="3" fill="#E3C38A"/>`);hero(p,w.sym,w.vb,280,300,230,170)},
 'dhill-alwafi'(p,w){room(p,{wall:'#4A3A5E',wall2:'#33284A',fy:400,floor:'#5E4232',floor2:'#3F2C20'});p.s.push('<rect x="170" y="60" width="460" height="300" rx="10" fill="#FFE9C2" stroke="#8A5A30" stroke-width="12"/>');
  const r=rg([[0,'#FFF6DA',1],[1,'#FFD58A',1]],.5,.5,.7);p.d.push(r.def);p.s.push(`<rect x="176" y="66" width="448" height="288" fill="url(#${r.id})"/>`);
  p.s.push('<g fill="#3B2A3E" opacity=".85"><circle cx="300" cy="200" r="34"/><path d="M262 360 Q262 240 300 236 Q338 240 338 360Z"/><path d="M450 300 q0 -60 40 -70 q30 -6 40 20 q10 30 -10 50 l10 60 h-90Z"/><circle cx="500" cy="210" r="24"/></g>');
  p.s.push('<g transform="translate(400 470)"><path d="M-20 0 h40 l-6 -40 h-28Z" fill="#C9A35A"/><circle cy="-50" r="12" fill="#FFE27A"/><circle cy="-50" r="60" fill="#FFE27A" opacity=".2" filter="url(#kvGlow)"/></g>');hero(p,w.sym,w.vb,610,370,160,110)},
 'zill-wadi-shab'(p,w){const g=lg(['#7FC9EC','#CFEFF9']);p.d.push(g.def);p.s.push(`<rect width="800" height="500" fill="url(#${g.id})"/>`);
  p.s.push('<path d="M0 0 H260 Q230 120 280 240 Q300 330 250 500 H0Z" fill="#C98352"/><path d="M800 0 H540 Q570 120 520 240 Q500 330 550 500 H800Z" fill="#B9733F"/>');
  for(let i=0;i<9;i++)p.s.push(`<path d="M0 ${40+i*50} Q140 ${30+i*50} ${f(250+Math.sin(i)*20)} ${50+i*50}" stroke="#8A4C2C" stroke-width="3" fill="none" opacity=".4"/><path d="M800 ${40+i*50} Q660 ${30+i*50} ${f(545-Math.sin(i)*20)} ${50+i*50}" stroke="#7A4428" stroke-width="3" fill="none" opacity=".4"/>`);
  palm(p,300,330,.7,10);palm(p,500,330,.65,-8);sea(p,330,['#5FE0D2','#22A6B8','#127A96'],{waves:16,crest:'#E8FFFB'});
  p.s.push('<ellipse cx="400" cy="250" rx="60" ry="80" fill="#2A1A10"/><path d="M340 250 Q400 150 460 250" fill="#3E2416"/>');for(let i=1;i<4;i++)p.s.push(`<path d="M${400-50-i*30} ${250-i*10} q-14 ${10+i*4} 0 ${20+i*8}" stroke="#fff" stroke-width="4" fill="none" opacity="${f(.8-i*.2)}"/><path d="M${400+50+i*30} ${250-i*10} q14 ${10+i*4} 0 ${20+i*8}" stroke="#fff" stroke-width="4" fill="none" opacity="${f(.8-i*.2)}"/>`);hero(p,w.sym,w.vb,320,370,170,130,{sh:0})},
 'marsad-jabal-shams'(p,w){const g=lg(['#06091E','#141B48','#2B2A66']);p.d.push(g.def);p.s.push(`<rect width="800" height="500" fill="url(#${g.id})"/>`);
  p.s.push('<path d="M-50 380 Q300 60 850 120" stroke="#B9A8E8" stroke-width="90" fill="none" opacity=".12" filter="url(#kvSoft)"/>');stars(p,140,330);p.moonBg='#141B48';
  ridge(p,330,60,['#2E2A4A','#1A1830'],{n:10,peak:.7});ridge(p,390,40,['#1E1A30','#0E0C18'],{n:8});p.s.push('<path d="M600 330 V280 Q640 240 680 280 V330Z" fill="#D8D8E6"/><rect x="636" y="246" width="8" height="30" fill="#8A8AA0"/>');hero(p,w.sym,w.vb,260,300,220,190)},
 'kabbasat-alhaj-saeed'(p,w){room(p,{wall:'#F1D7B5',wall2:'#E2BF92',window:[600,50,130,170],view:'#F6D9A6',sunray:1,niches:[[60,80]],fy:380,floor:'#A9774A',floor2:'#7E5636'});
  [[180,360,90],[560,370,70]].forEach(([x,y,r])=>p.s.push(`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.35}" fill="#B5651D"/><path d="M${x-r} ${y} Q${x-r} ${y+r*.8} ${x} ${y+r*.8} Q${x+r} ${y+r*.8} ${x+r} ${y}" fill="#C97A34"/><ellipse cx="${x}" cy="${y}" rx="${r*.85}" ry="${r*.28}" fill="#5E2A14"/>${[0,1,2].map(i=>`<path d="M${x-20+i*20} ${y-20} q-14 -26 4 -50" stroke="#fff" stroke-width="6" fill="none" opacity=".55" stroke-linecap="round"/>`).join('')}`));
  for(let i=0;i<6;i++)p.s.push(`<path d="M${280+i*40} 430 l12 -10 l12 10 l-12 10Z" fill="#8A3A1C"/>`);hero(p,w.sym,w.vb,330,210,140,180)},
 'akhawat-saghirat'(p,w){sky(p,'gold');cloud(p,620,70,.8);house(p,-20,380,300,240,'#E3C29A',{win:2,door:'#2EAD65'});house(p,540,380,300,220,'#D9B68C',{win:2});
  p.s.push('<path d="M280 380 V200 H540 V380Z" fill="#F0D7B4"/>');palm(p,410,370,.95,6);p.s.push('<path d="M0 380 H800 V500 H0Z" fill="#E7C9A0"/>');for(let i=0;i<10;i++)p.s.push(`<path d="M${i*90} 380 L${i*90+60} 500" stroke="#D8B88A" stroke-width="3"/>`);
  p.s.push('<rect x="560" y="420" width="140" height="60" rx="10" fill="#7A4A26"/><rect x="570" y="410" width="120" height="16" rx="6" fill="#C9A35A"/>');flowers(p,400,14,['#F48FB1','#F2B33D','#fff']);hero(p,w.sym,w.vb,260,330,260,170)},
 'ayna-bassbousa'(p,w){sky(p,'day');cloud(p,200,70,.9);cloud(p,620,100,.7);p.s.push('<path d="M0 300 Q400 270 800 300 V500 H0Z" fill="#8CC56E"/>');grass(p,310,'#6FAE55');
  palm(p,90,310,.8,-6);p.s.push('<rect x="620" y="200" width="140" height="120" fill="#E3C29A"/><path d="M610 200 L690 150 L770 200Z" fill="#C9744A"/>');
  p.s.push('<g transform="translate(560 410)"><rect x="-50" y="-60" width="100" height="14" rx="5" fill="#C9744A"/><path d="M-44 -46 V40 M44 -46 V40" stroke="#8A4A2A" stroke-width="8"/><rect x="-56" y="-8" width="112" height="14" rx="5" fill="#C9744A"/></g>');
  p.s.push('<g transform="translate(160 430)"><path d="M-60 -30 H60 L48 30 H-48Z" fill="#C9A35A"/><path d="M-60 -30 H60" stroke="#8A6A30" stroke-width="6"/>'+[0,1,2,3].map(i=>`<path d="M${-50+i*30} -30 L${-40+i*28} 30" stroke="#8A6A30" stroke-width="3"/>`).join('')+'</g>');
  flowers(p,330,30,['#F48FB1','#F2B33D','#fff','#E5484D']);hero(p,w.sym,w.vb,300,280,200,200)},
 'idhaat-alsabah'(p,w){sky(p,'dawn');sun(p,640,180,40,'#FFE7A0');cloud(p,200,90,.8,'#F4B9C6');house(p,80,340,640,180,'#F3E2C7',{win:6});p.s.push('<rect x="80" y="160" width="640" height="16" fill="#2F6FE0" opacity=".8"/>');
  p.s.push('<path d="M0 340 H800 V500 H0Z" fill="#C9C2B4"/><rect x="300" y="300" width="200" height="40" fill="#8A5A30"/>');for(let i=0;i<9;i++){const x=70+i*80;p.s.push(`<circle cx="${x}" cy="${450-(i%2)*10}" r="15" fill="${i%3?'#2F3D4F':'#7B5CD6'}"/><rect x="${x-14}" y="${462-(i%2)*10}" width="28" height="40" rx="10" fill="${i%2?'#F4EEDD':'#3E6B9E'}"/>`)}
  hero(p,w.sym,w.vb,345,170,110,170)},
 'babbo-souq-nizwa'(p,w){sky(p,'gold');cloud(p,170,80,.8,'#F2CFA8');tower(p,560,320,90,230,'#C99A68');p.s.push('<path d="M470 90 H650" stroke="#000" stroke-opacity=".15" stroke-width="6"/>');palm(p,720,320,.9,-6);
  p.s.push('<path d="M0 320 H800 V500 H0Z" fill="#E7D3B4"/>');for(let i=0;i<3;i++){const x=20+i*160;p.s.push(`<path d="M${x} 500 V360 Q${x+70} 300 ${x+140} 360 V500Z" fill="#F7EEDD"/><path d="M${x+16} 500 V366 Q${x+70} 318 ${x+124} 366 V500Z" fill="#8A5A30"/>`);
   for(let k=0;k<4;k++)p.s.push(`<circle cx="${x+36+k*24}" cy="${420+(k%2)*16}" r="10" fill="${['#D8343C','#F2B33D','#2EAD65','#E07A1F'][(k+i)%4]}"/>`)}
  hero(p,w.sym,w.vb,500,280,190,190)}
};
window.PAINT=function(w){const key=w.url.replace('.html','');U=0;R=0;for(const ch of key)R=(R*31+ch.charCodeAt(0))%233280;R=R||7;const R0=R;
 const p={d:[],s:[]};const fn=P[key];if(!fn)return '';try{fn(p,w)}catch(e){console.warn('cover',key,e);return ''}
 grain(p);vignette(p);return `<svg class="paint" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><defs>${p.d.join('')}</defs>${p.s.join('')}</svg>`.replace(/id="kv(\d+)"/g,`id="kv${R0}_$1"`).replace(/url\(#kv(\d+)\)/g,`url(#kv${R0}_$1)`)};
})();
