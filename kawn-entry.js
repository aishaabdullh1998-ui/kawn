/* كون: بطاقةُ الدّخول — سؤالانِ إجباريّانِ مرّةً واحدةً لكلِّ جهاز: مَن أنت؟ ومن أيِّ محافظة؟ */
(function(){
/* إيقاف الصّوت عند الانتقال بين الشّرائح: كلُّ صوتٍ طويلٍ (رواية أو خلفية) بدأ في شريحةٍ يتوقّف فورَ مغادرتها، حتّى لا تتداخل الأصوات */
try{if(!/(^|\/)(index\.html)?$/.test(location.pathname)&&!window.__kawnAudGuard){window.__kawnAudGuard=1;
 var KA=[];var BS=window.AudioBufferSourceNode&&AudioBufferSourceNode.prototype;
 if(BS&&BS.start){var _st=BS.start;BS.start=function(){try{var d=this.buffer?this.buffer.duration:0;if(this.loop||d>0.7){var me=this;KA.push({n:me,t:Date.now()});this.addEventListener('ended',function(){KA=KA.filter(function(x){return x.n!==me})})}}catch(e){}return _st.apply(this,arguments)}}
 var MP=window.HTMLMediaElement&&HTMLMediaElement.prototype;
 if(MP&&MP.play){var _pl=MP.play;MP.play=function(){try{var me=this;KA=KA.filter(function(x){return x.n!==me});KA.push({n:me,t:Date.now(),m:1})}catch(e){}return _pl.apply(this,arguments)}}
 var cutAll=function(){var now=Date.now();KA=KA.filter(function(x){if(now-x.t<60)return true;try{if(x.m){x.n.pause()}else{x.n.stop()}}catch(e){}return false})};
 var hook=function(){var S=[].slice.call(document.querySelectorAll('.slide'));if(S.length<2)return;var last=S.filter(function(x){return x.classList.contains('active')})[0];
  var mo=new MutationObserver(function(){var a=S.filter(function(x){return x.classList.contains('active')})[0];if(a&&a!==last){last=a;cutAll()}});
  S.forEach(function(x){mo.observe(x,{attributes:true,attributeFilter:['class']})})};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hook);else hook();
}}catch(e){}
/* صوت الراوي اختياري: مطفأ في البداية، ويشغّله الزائر بزرّ «صوت الراوي». المؤثرات الصوتية وتسجيل صوت الطالب لا تتأثر */
try{if(!/(^|\/)(index\.html)?$/.test(location.pathname)&&!/bayt-alsawt/.test(location.pathname)&&!window.__kawnNarr){window.__kawnNarr=1;
 var NK='kawn-narr',NON=false;try{NON=localStorage.getItem(NK)==='1'}catch(e){}
 var NB=new WeakSet(),isMp3=function(ab){try{var u=new Uint8Array(ab,0,3);return (u[0]===0x49&&u[1]===0x44&&u[2]===0x33)||(u[0]===0xFF&&(u[1]&0xE0)===0xE0)}catch(e){return false}};
 var AC=window.AudioContext||window.webkitAudioContext,BP=(window.BaseAudioContext||AC||{}).prototype;
 if(BP&&BP.decodeAudioData){var _dec=BP.decodeAudioData;BP.decodeAudioData=function(ab,ok,er){var m=isMp3(ab),mk=function(b){if(m&&b)NB.add(b);return b};var p=_dec.call(this,ab,ok?function(b){mk(b);ok(b)}:ok,er);return (p&&p.then)?p.then(mk):p}}
 var fakeEnd=function(n){setTimeout(function(){try{n.dispatchEvent(new Event('ended'))}catch(e){}},60)};
 var BS2=window.AudioBufferSourceNode&&AudioBufferSourceNode.prototype;
 if(BS2&&BS2.start){var _s2=BS2.start;BS2.start=function(){if(!NON&&!this.loop&&this.buffer&&NB.has(this.buffer)){fakeEnd(this);return}return _s2.apply(this,arguments)}}
 var MP2=window.HTMLMediaElement&&HTMLMediaElement.prototype;
 if(MP2&&MP2.play){var _p2=MP2.play;MP2.play=function(){try{if(!NON&&!this.loop&&/^data:audio\/(mpeg|mp3)/.test(this.currentSrc||this.src||'')){fakeEnd(this);return Promise.resolve()}}catch(e){}return _p2.apply(this,arguments)}}
 var nbtn=function(){if(document.getElementById('knarr'))return;if(!/data:audio/.test(document.documentElement.innerHTML.slice(0,4e7)))return;var st=document.createElement('style');st.textContent='#knarr:not(.knarr-in){position:fixed;top:calc(10px + env(safe-area-inset-top,0px));left:calc(10px + env(safe-area-inset-left,0px));z-index:9990;display:flex;align-items:center;gap:6px;border:2px solid #26324A;border-radius:22px;background:#FFFDF8;color:#26324A;font:700 14px/1 Tajawal,"Noto Naskh Arabic",Tahoma,sans-serif;padding:6px 12px 6px 10px;cursor:pointer;direction:rtl;box-shadow:0 2px 6px rgba(0,0,0,.15)}#knarr svg{width:20px;height:20px}#knarr.on:not(.knarr-in){background:#26324A;color:#fff}#knarr .x{display:inline}#knarr.on .x{display:none}#knarr .w{display:none}#knarr.on .w{display:inline}#knarr.knarr-in{display:inline-flex;align-items:center;gap:5px}#knarr.knarr-in svg{width:1.15em;height:1.15em}#knarr.knarr-in.kn-on{background:#26324A!important;color:#fff!important}#knarrT{position:fixed;top:calc(52px + env(safe-area-inset-top,0px));left:10px;z-index:9990;background:#26324A;color:#fff;font:600 13px/1.5 Tajawal,Tahoma,sans-serif;padding:6px 12px;border-radius:12px;direction:rtl;opacity:0;transition:opacity .3s;pointer-events:none}#knarrT.s{opacity:1}';document.head.appendChild(st);
  var b=document.createElement('button');b.id='knarr';b.type='button';b.setAttribute('aria-pressed',NON?'true':'false');if(NON)b.className='on kn-on';
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path class="w" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path class="x" d="M16 9.5l5 5M21 9.5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>صوت الراوي</span>';
  var t=document.createElement('div');t.id='knarrT';t.setAttribute('role','status');var tt;
  b.addEventListener('click',function(e){e.stopPropagation();NON=!NON;try{localStorage.setItem(NK,NON?'1':'0')}catch(_){}b.classList.toggle('on',NON);b.classList.toggle('kn-on',NON);b.setAttribute('aria-pressed',NON?'true':'false');t.textContent=NON?'صوت الراوي يعمل من المشهد التالي':'أُطفئ صوت الراوي';t.classList.add('s');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('s')},2200)});
  var mute=[].slice.call(document.querySelectorAll('button,a')).filter(function(x){return x.id!=='knarr'&&/^\s*\S*\s*الصوت\s*$/.test(x.textContent||'')})[0];
  if(mute&&mute.parentNode){b.className=mute.className+(NON?' on':'');b.classList.add('knarr-in');mute.parentNode.insertBefore(b,mute.nextSibling)}else document.body.appendChild(b);
  document.body.appendChild(t)};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',nbtn);else nbtn();
}}catch(e){}
/* شريطا التحكّم الملتصقان بلوحة الدّرس: في الأعلى كون والعنوان وصوت الرّاوي والملاحظات وملء الشّاشة، وفي الأسفل التّنقّل. لا يغطّيان رسوم المشهد */
try{(function(){var st=document.getElementById('stage'),tl=document.getElementById('tools'),pv=document.getElementById('prev'),nx=document.getElementById('next'),ct=document.getElementById('counter');
 if(!st||!tl||!pv||!nx||!ct||window.__kbar)return;window.__kbar=1;var D=document.documentElement,W=window;
 var dW=Object.getOwnPropertyDescriptor(W,'innerWidth')||Object.getOwnPropertyDescriptor(Window.prototype,'innerWidth'),dH=Object.getOwnPropertyDescriptor(W,'innerHeight')||Object.getOwnPropertyDescriptor(Window.prototype,'innerHeight');
 if(!dW||!dW.get||!dH||!dH.get)return;var RW=function(){return dW.get.call(W)},RH=function(){return dH.get.call(W)},KB=0;
 try{Object.defineProperty(W,'innerHeight',{configurable:true,get:function(){return Math.max(120,RH()-KB)}})}catch(e){return}
 var I=function(p){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>'},
  IC={full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  notes:'<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 9h6M9 13h6M9 17h4"/></g>',
  sun:'<g fill="none" stroke="#E98A6A" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="14" r="6"/><path d="M12 3v3M4 8l2 2M20 8l-2 2"/></g>',
  nx:'<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  pv:'<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'};
 var cs=document.createElement('style');cs.textContent='html,body{background:#FFFDF8!important}'+
 '#kbar,#kbot{position:fixed;left:0;top:0;z-index:900;box-sizing:border-box;display:flex;align-items:center;gap:.35em .6em;padding:.22em .7em;font-size:var(--kf,12px);color:#26324A;direction:rtl;background:#FFFDF8;line-height:1.2;user-select:none;-webkit-user-select:none}'+
 '#kbar{border-bottom:2px solid #E9DFC9}#kbot{border-top:2px solid #E9DFC9;justify-content:center;gap:.7em}'+
 '#kbar .kh{display:inline-flex;align-items:center;gap:.3em;font-size:1.2em;font-weight:800;color:#26324A;text-decoration:none;flex:none}#kbar .kh svg{width:1.05em;height:1.05em}'+
 '#kbar .ksep{width:2px;height:1.5em;background:#E9DFC9;flex:none}#kbar .kt{font-size:1.1em;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;flex:0 1 auto}#kbar .kgap{flex:1 1 0}'+
 'html.kcmp #kbar .kt,html.kcmp #kbar .ksep{display:none}'+
 '#ktl{display:flex;gap:.5em;align-items:center;flex:none}'+
 '#ktl>button,#kbot>button{position:static!important;height:1.8em!important;min-height:0!important;width:auto!important;margin:0!important;border:0!important;border-radius:.8em!important;background:#F1EADB!important;color:#26324A!important;font-family:inherit!important;font-size:1em!important;font-weight:700!important;line-height:1!important;padding:0 .65em!important;display:inline-flex!important;align-items:center!important;gap:.3em!important;white-space:nowrap!important;box-shadow:none!important;transform:none!important;cursor:pointer}'+
 '#ktl svg,#kbot svg{width:1.1em!important;height:1.1em!important;flex:none;display:block}'+
 '#ktl>#bSound{display:none!important}#ktl>#knarr.kn-on{background:#26324A!important;color:#fff!important}'+
 '#kbot>button{height:1.9em!important;padding:0 .8em!important}#kbot>#next{background:#26324A!important;color:#fff!important}#kbot>button:disabled{opacity:.4!important}'+
 '#kbot #counter{display:none!important}#kprog{display:flex;flex-direction:column;align-items:center;gap:.2em;width:8.5em}#kprog b{font-size:1em;font-weight:700;white-space:nowrap}'+
 '#kprog i{display:block;width:100%;height:.28em;background:#EDE6D8;border-radius:.2em;overflow:hidden}#kprog i u{display:block;height:100%;width:0;background:#E98A6A;border-radius:.2em;transition:width .4s;margin-left:auto}';
 document.head.appendChild(cs);
 var kb=document.createElement('div');kb.id='kbar';var hm=tl.querySelector('a[href*="index"]');
 var t=(document.title||'').trim();kb.innerHTML='<a class="kh" href="index.html">'+I(IC.sun)+'كون</a><div class="ksep"></div><div class="kt"></div><div class="kgap"></div><div id="ktl"></div>';kb.querySelector('.kt').textContent=t;
 var ktl=kb.querySelector('#ktl'),bS=document.getElementById('bSound'),bN=document.getElementById('bNotes'),bF=document.getElementById('bFull'),kn=document.getElementById('knarr');
 if(bN)bN.innerHTML=I(IC.notes)+'<span>ملاحظات المعلمة</span>';if(bF)bF.innerHTML=I(IC.full)+'<span>ملء الشاشة</span>';
 [bS,kn,bN,bF].forEach(function(e){if(e)ktl.appendChild(e)});[].slice.call(tl.children).forEach(function(e){if(e!==hm)ktl.appendChild(e)});if(hm)hm.style.display='none';tl.style.display='none';
 var kd=document.createElement('div');kd.id='kbot';var nv=pv.parentNode;pv.innerHTML=I(IC.pv)+'السابق';nx.innerHTML='التالي'+I(IC.nx);
 var kp=document.createElement('div');kp.id='kprog';kp.innerHTML='<b></b><i><u></u></i>';kd.appendChild(pv);kd.appendChild(kp);kd.appendChild(ct);kd.appendChild(nx);if(nv&&nv!==st)nv.style.display='none';
 document.body.appendChild(kb);document.body.appendChild(kd);
 var d=function(x){return +String(x).replace(/[٠-٩]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'.indexOf(c)})},
  up=function(){var m=(ct.textContent||'').match(/[0-9٠-٩]+/g)||[];var b=kp.querySelector('b'),u=kp.querySelector('u');
   if(m.length>=2){b.textContent='المشهد '+m[0]+' من '+m[1];u.style.width=Math.min(100,d(m[0])/d(m[1])*100)+'%'}else b.textContent=ct.textContent};
 new MutationObserver(up).observe(ct,{childList:true,characterData:true,subtree:true});up();
 var busy=0;function lay(){if(busy)return;busy=1;try{var w=RW(),h=RH(),f=Math.max(9.5,Math.min(15,w*.0078)),s=Math.min(w/1600,(h-KB)/900),k1=0,k2=0,sw;
  for(var i=0;i<16;i++){D.style.setProperty('--kf',f+'px');sw=1600*s;D.classList.toggle('kcmp',sw<40*f);kb.style.width=kd.style.width=sw+'px';k1=kb.offsetHeight;k2=kd.offsetHeight;
   if(k1>f*2.8&&f>8){f-=.5;continue}var n=Math.min(w/1600,(h-k1-k2)/900);if(Math.abs(n-s)<1e-4)break;s=n}
  sw=1600*s;var sh=900*s;kb.style.width=kd.style.width=sw+'px';k1=kb.offsetHeight;k2=kd.offsetHeight;var nk=k1+k2,x=(w-sw)/2,y=(h-nk-sh)/2;
  kb.style.left=kd.style.left=x+'px';kb.style.top=y+'px';kd.style.top=(y+k1+sh)+'px';st.style.left=(w/2)+'px';st.style.top=(y+k1+sh/2)+'px';
  if(Math.abs(nk-KB)>.5){KB=nk;busy=0;try{W.dispatchEvent(new Event('resize'))}catch(e){}return}}finally{busy=0}}
 setTimeout(function(){if(!document.getElementById('knarr')&&bS)bS.style.setProperty('display','inline-flex','important')},1500);W.addEventListener('resize',function(){lay()});lay();try{document.fonts.ready.then(lay)}catch(e){}W.addEventListener('load',lay);setTimeout(lay,800);setTimeout(lay,2500);
})()}catch(e){}
/* تحدّي القبلِ والبعدِ في الدّروس */
var CHK_ON=false; /* التحدّي القبلي والبعدي */
try{if(CHK_ON&&!/(^|\/)(index\.html)?$/.test(location.pathname)){var kc=document.createElement('script');kc.src='kawn-check.js?v=10';kc.defer=true;(document.head||document.documentElement).appendChild(kc)}}catch(e){}
var ENTRY_ON=true; /* بطاقةُ الدّخول: تُحدِّدُ فئةَ الزّائر (يظهرُ تحدّي القبلِ والبعدِ لطالبِ المدرسةِ فقط) */
if(!ENTRY_ON)return;
if(window.top!==window.self)return;
if(/[?&#]noentry/.test(location.href))return;
var URL='https://script.google.com/macros/s/AKfycbyX2Nu7fZINPi3YrVYYgZy1h7zOOqd8holMfapeB-h9pi2ojtJNi5-Eeyp9LC0RbeHw/exec';
var K='kawn-entry',Q='kawn-entry-q';
var ls;try{ls=window.localStorage;ls.setItem('kawn-t','1');ls.removeItem('kawn-t')}catch(e){return}
function send(d){var q=new URLSearchParams();Object.keys(d).forEach(function(k){q.set(k,d[k])});
 return fetch(URL+'?'+q.toString(),{method:'GET',mode:'no-cors',credentials:'omit',cache:'no-store',keepalive:true})}
try{var pend=ls.getItem(Q);if(pend){send(JSON.parse(pend)).then(function(){ls.removeItem(Q)}).catch(function(){})}}catch(e){}
if(/[?&#]entry-test/.test(location.href)){ls.removeItem(K);document.cookie='kawn_entry=; max-age=0; path=/'}
function ck(){var m=document.cookie.match(/(?:^|; )kawn_entry=([^;]*)/);return m?decodeURIComponent(m[1]):''}
function save(v){try{ls.setItem(K,v)}catch(e){}try{document.cookie='kawn_entry='+encodeURIComponent(v)+'; max-age=315360000; path=/; SameSite=Lax'+(location.protocol==='https:'?'; Secure':'')}catch(e){}}
var have=ls.getItem(K)||ck();if(have){if(!ls.getItem(K))try{ls.setItem(K,have)}catch(e){}
 /* إجاباتُ السّاعاتِ الأولى قبلَ إصلاحِ الجدول: تُعادُ مرّةً واحدةً بصمتٍ دونَ سؤالِ الزّائرِ ثانية */
 try{var o=JSON.parse(have);if(o&&o.t&&o.t<Date.UTC(2026,10,16,5,20)&&!ls.getItem('kawn-entry-rs')){var RL={st:'طالب مدرسة',te:'معلم',pa:'ولي أمر',un:'طالب جامعي',ot:'غير ذلك'};
  send({kind:'دخول',role:RL[o.r]||o.r,gov:o.g,page:(location.pathname.split('/').pop()||'index.html'),v:'10r'}).then(function(){ls.setItem('kawn-entry-rs','1')}).catch(function(){})}}catch(e){}
 return}

var ROLES=[['st','طالبُ مدرسة','🎒'],['te','معلّم','🍎'],['pa','وليُّ أمر','🏠'],['un','طالبٌ جامعيّ','🎓'],['ot','غيرُ ذلك','✨']];
var GOV=['مسقط','ظفار','مسندم','البريمي','الداخلية','شمال الباطنة','جنوب الباطنة','جنوب الشرقية','شمال الشرقية','الظاهرة','الوسطى','خارج عُمان'];
var A={r:'',g:''},step=0;
var css=document.createElement('style');css.textContent=
'#kent{position:fixed;inset:0;z-index:2147483000;background:rgba(30,36,51,.62);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);display:flex;align-items:center;justify-content:center;padding:14px;font-family:"Baloo Bhaijaan 2","Noto Naskh Arabic",Tahoma,sans-serif;direction:rtl;animation:kentIn .35s}'+
'@keyframes kentIn{from{opacity:0}}'+
'#kent .bx{width:100%;max-width:520px;max-height:94vh;overflow:auto;background:#FFF9EE;color:#26324A;border-radius:28px;padding:22px 22px 16px;box-shadow:0 20px 60px rgba(0,0,0,.35);border:3px solid #F2D9A6;text-align:center}'+
'#kent .lg{line-height:0;margin:0 0 8px}#kent .lg svg{display:inline-block}'+
'#kent h2{margin:0 0 4px;font-size:25px;line-height:1.4;color:#1E4FA8}#kent p{margin:0 0 14px;font-size:16px;line-height:1.6;color:#4A5570}'+
'#kent .dots{display:flex;gap:6px;justify-content:center;margin:0 0 12px}#kent .dots i{width:9px;height:9px;border-radius:50%;background:#E8DCC4}#kent .dots i.on{background:#2F6FE0;width:22px;border-radius:6px}'+
'#kent .g{display:grid;grid-template-columns:1fr 1fr;gap:9px}'+
'#kent button{font-family:inherit;cursor:pointer}'+
'#kent .o{display:flex;align-items:center;justify-content:center;gap:8px;border:2.5px solid #EADBC0;background:#fff;border-radius:18px;padding:10px 8px;font-size:17px;font-weight:700;color:#26324A;transition:.15s}'+
'#kent .o:hover{border-color:#9DBBF0}#kent .o.on{border-color:#2F6FE0;background:#EAF1FD;color:#1E4FA8}'+
'#kent .o .e{font-size:22px}#kent .wide{grid-column:1/-1}'+
'#kent .bk{border:0;background:none;color:#7A849C;font-size:16px;font-weight:700;margin-top:10px}'+
'#kent .pv{font-size:13px;color:#8A93A6;margin-top:12px}';
var W=document.createElement('div');W.id='kent';W.setAttribute('role','dialog');W.setAttribute('aria-modal','true');W.setAttribute('aria-label','بطاقة الدخول إلى كون');W.innerHTML='<div class="bx" id="kentB"></div>';
function draw(){var b=document.getElementById('kentB'),d='<div class="dots"><i class="'+(step===0?'on':'')+'"></i><i class="'+(step===1?'on':'')+'"></i></div>';
 if(step===0)b.innerHTML='<div class="lg"><svg viewBox="0 0 120 66" width="104" height="57" aria-hidden="true"><defs><linearGradient id="kesun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4C24D"/><stop offset="1" stop-color="#E98A6A"/></linearGradient><clipPath id="kecl"><rect x="0" y="0" width="120" height="56"/></clipPath></defs><g clip-path="url(#kecl)"><circle cx="60" cy="56" r="32" fill="url(#kesun)" opacity=".3"/><circle cx="60" cy="56" r="21" fill="url(#kesun)"/></g><g stroke="#E98A6A" stroke-width="4" stroke-linecap="round" opacity=".8"><path d="M60 16 v-11 M33 28 l-8 -8 M87 28 l8 -8"/></g><path d="M8 58 Q60 52 112 58" stroke="#8FAF7A" stroke-width="5" fill="none" stroke-linecap="round"/></svg></div><h2>أهلًا بك في «كون»!</h2><p>قبلَ أن تبدأَ رحلتَك، أخبرْنا بلمستين فقط.</p>'+d+'<h2 style="font-size:21px;margin-bottom:10px">مَن أنت؟</h2><div class="g">'+ROLES.map(function(r,i){return '<button class="o'+(A.r===r[0]?' on':'')+(i===ROLES.length-1?' wide':'')+'" data-r="'+r[0]+'"><span class="e">'+r[2]+'</span>'+r[1]+'</button>'}).join('')+'</div><div class="pv">لا نطلبُ اسمَك ولا أيَّ بياناتٍ شخصيّة.</div>';
 else b.innerHTML=d+'<h2 style="margin-bottom:12px">من أيِّ محافظةٍ أنت؟</h2><div class="g">'+GOV.map(function(g){return '<button class="o'+(A.g===g?' on':'')+'" data-g="'+g+'">'+g+'</button>'}).join('')+'</div><button class="bk" data-back="1">رجوع</button>'}
W.addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;var d=t.dataset;
 if(d.back){step=0;draw();return}
 if(d.r){A.r=d.r;t.classList.add('on');setTimeout(function(){step=1;draw()},180);return}
 if(d.g){A.g=d.g;t.classList.add('on');
  var role=ROLES.filter(function(r){return r[0]===A.r})[0];
  var data={kind:'دخول',role:role[1].replace(/[ً-ْـ]/g,''),gov:A.g,page:(location.pathname.split('/').pop()||'index.html'),v:'10'};
  save(JSON.stringify({r:A.r,g:A.g,t:Date.now()}));try{ls.setItem(Q,JSON.stringify(data))}catch(_){}
  send(data).then(function(){try{ls.removeItem(Q)}catch(_){}}).catch(function(){});
  setTimeout(function(){W.style.transition='opacity .3s';W.style.opacity='0';setTimeout(function(){W.remove();document.documentElement.style.overflow=''},300)},250);return}});
/* لا يُغلَقُ بالضّغطِ خارجَه ولا بزرِّ الهروب، ولا تتحرّكُ الشّرائحُ خلفَه */
window.addEventListener('keydown',function(e){if(!document.getElementById('kent'))return;if(e.key==='Tab')return;if(W.contains(e.target)&&(e.key==='Enter'||e.key===' '))return;e.preventDefault();e.stopImmediatePropagation()},true);
function open(){if(document.getElementById('kent'))return;if(!css.parentNode)document.head.appendChild(css);document.documentElement.appendChild(W);document.documentElement.style.overflow='hidden';draw();
 var f=W.querySelector('button');if(f)try{f.focus({preventScroll:true})}catch(_){}}
if(document.body)open();else document.addEventListener('DOMContentLoaded',open);
})();
