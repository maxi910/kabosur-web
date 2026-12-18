const DATOS={
  telefonos:["7365 5035 9 65+","886 275 575 84+"],   
  correo:"moc.rusobak@adirp.m",
  analitica:"G-QV5FXW404F",   
  sociedades:[
    {nombre:"KABOSUR SpA",registro:"RUT",numero:"78.579.715-9",calle:"San Sebastián 2750, oficina 603",ciudad:["Las Condes, Santiago, Chile","Las Condes, Santiago, Chile"]}
  ],
  licencias:{metales:false,preciosos:false,minerales:false,energia:false,flete:false}   
};
{
const vuelta=s=>[...s].reverse().join('');DATOS.telefonos=DATOS.telefonos.map(vuelta);DATOS.correo=vuelta(DATOS.correo);
const L=[["Valparaíso","Valparaiso",-33.04,-71.63],["San Antonio","San Antonio",-33.59,-71.61],["Antofagasta","Antofagasta",-23.65,-70.4],["Iquique","Iquique",-20.2,-70.15],["Callao","Callao",-12.05,-77.15],["Guayaquil","Guayaquil",-2.28,-79.91],["Buenaventura","Buenaventura",3.88,-77.03],["Cartagena de Indias","Cartagena",10.4,-75.53],["Ciudad de Panamá","Panama City",8.97,-79.55],["Manzanillo","Manzanillo",19.06,-104.31],["Veracruz","Veracruz",19.2,-96.13],["Santos","Santos",-23.96,-46.31],["Paranaguá","Paranagua",-25.5,-48.51],["Asunción","Asuncion",-25.29,-57.63],["Montevideo","Montevideo",-34.9,-56.21],["Buenos Aires","Buenos Aires",-34.6,-58.37],["Rosario","Rosario",-32.95,-60.64],["Houston","Houston",29.73,-95.02],["Nueva York","New York",40.67,-74.04],["Los Ángeles","Los Angeles",33.74,-118.26],["Róterdam","Rotterdam",51.95,4.14],["Amberes","Antwerp",51.27,4.34],["Hamburgo","Hamburg",53.54,9.97],["Gdańsk","Gdansk",54.37,18.66],["Gdynia","Gdynia",54.53,18.55],["Varsovia","Warsaw",52.23,21.01],["Valencia","Valencia",39.45,-.32],["Algeciras","Algeciras",36.13,-5.44],["Barcelona","Barcelona",41.35,2.16],["Marsella","Marseille",43.31,5.36],["Génova","Genoa",44.4,8.92],["Constanza","Constanta",44.17,28.65],["Estambul","Istanbul",41.01,28.98],["Alejandría","Alexandria",31.19,29.87],["Casablanca","Casablanca",33.6,-7.62],["Abiyán","Abidjan",5.3,-4.01],["Lagos","Lagos",6.44,3.39],["Durban","Durban",-29.87,31.03],["Mombasa","Mombasa",-4.05,39.67],["Dubái","Dubai",25.01,55.06],["Yeda","Jeddah",21.48,39.17],["Bombay","Mumbai",18.95,72.95],["Colombo","Colombo",6.95,79.85],["Singapur","Singapore",1.26,103.84],["Yakarta","Jakarta",-6.1,106.88],["Ciudad Ho Chi Minh","Ho Chi Minh City",10.77,106.79],["Hong Kong","Hong Kong",22.3,114.17],["Shanghái","Shanghai",31.23,121.47],["Ningbo","Ningbo",29.87,121.55],["Qingdao","Qingdao",36.07,120.38],["Busan","Busan",35.1,129.04],["Tokio","Tokyo",35.62,139.77],["Fremantle","Fremantle",-32.05,115.74],["Melbourne","Melbourne",-37.83,144.92],["Sídney","Sydney",-33.86,151.2],["Auckland","Auckland",-36.84,174.77]];
const $=i=>document.getElementById(i),A=(s,f)=>document.querySelectorAll(s).forEach(f);
const ES={},par=(e,f)=>e.dataset.a.split(' ').forEach(x=>{const[a,k]=x.split(':');f(a,k)});
A('[data-i]',e=>ES[e.dataset.i]=e.textContent);A('[data-a]',e=>par(e,(a,k)=>ES[k]=e.getAttribute(a)));
const pl=s=>s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const bus=s=>{const q=pl(s);return q&&L.find(l=>pl(l[0])===q||pl(l[1])===q)};
let lg=document.documentElement.dataset.lg||'es',en=lg==='en';const LG=['es','en','zh','ko','pl'],LOC={es:'es-ES',en:'en-GB',zh:'zh-CN',ko:'ko-KR',pl:'pl-PL'},NOM={es:['ES','Español'],en:['EN','English'],zh:['中文','中文'],ko:['한국어','한국어'],pl:['PL','Polski']},W=(...a)=>a[LG.indexOf(lg)],ix=()=>lg==='es'?0:1,TX=()=>ES,RAIZ=document.documentElement.dataset.raiz||'';
const aqui=document.body.dataset.v||'inicio',cab=document.querySelector('.cab'),men=document.querySelector('.men');
const rotmen=()=>men.textContent=cab.classList.contains('abre')?W('Cerrar','Close','关闭','닫기','Zamknij'):W('Menú','Menu','菜单','메뉴','Menu');
const cierra=()=>{cab.classList.remove('abre');men.setAttribute('aria-expanded','false');document.documentElement.style.overflow='';rotmen()};
function titulo(){
  if(aqui==='inicio')ajusta();
  $('leg').textContent='© 2026 '+(['inicio','privacidad','terminos'].includes(aqui)?DATOS.sociedades.map(x=>[x.nombre,x.registro+' '+x.numero,x.calle,x.ciudad[ix()]].join(', ')).join('. '):'KABOSUR');
}
function destino(ini){
  const h=decodeURIComponent(location.hash.slice(1));if(!h)return;
  if(h==='contenido'){$('contenido').focus();return}
  const o=$('op-'+h);if(o&&o.type==='radio'){o.checked=true;if($('f'))pinta();return}
  const d=$('f-'+h);if(d&&d.tagName!=='INPUT')d.scrollIntoView({behavior:ini||quieto.matches?'instant':'smooth',block:'start'});
}
addEventListener('hashchange',()=>destino());
men.onclick=()=>{const s=cab.classList.toggle('abre');men.setAttribute('aria-expanded',s);document.documentElement.style.overflow=s?'hidden':'';rotmen()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&cab.classList.contains('abre')){cierra();men.focus()}});
const quieto=matchMedia('(prefers-reduced-motion:reduce)');
function girar(e,x,y,a,ms=1900){
  const de=e.a??a,f=de+((a-de)%360+540)%360-180,pon=v=>{e.a=v;e.setAttribute('transform',`rotate(${v.toFixed(2)} ${x} ${y})`)};
  cancelAnimationFrame(e.r);if(quieto.matches||Math.abs(f-de)<.1)return pon(f);
  const t0=performance.now(),k=n=>{const t=Math.min(1,(n-t0)/ms);pon(t<1?f+(de-f)*Math.exp(-5.2*t)*Math.cos(11*t)*(1-t):f);if(t<1)e.r=requestAnimationFrame(k)};
  e.r=requestAnimationFrame(k);
}
const wa=(n,t)=>'https://wa.me/'+n.replace(/\D/g,'')+'?text='+encodeURIComponent(t),corr=t=>'mailto:'+DATOS.correo+'?subject='+encodeURIComponent(W('Una operación con KABOSUR','A deal with KABOSUR','与 KABOSUR 的一笔交易','KABOSUR와의 거래','Transakcja z KABOSUR'))+'&body='+encodeURIComponent(t);
const tel=(n,c,t)=>{const a=document.createElement('a');a.className=c;a.textContent=n.replace(/ /g,'\u00a0');a.href=wa(n,t);a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','WhatsApp '+n);return a};
const v=i=>$(i).value.trim().replace(/[.\s]+$/,'');
function mensaje(){
  const te=$('op-tecnologia').checked,ve=$('op-vender').checked,ag=$('op-agricultura').checked,p=v('f-producto'),c=v('f-cantidad'),l=i=>(bus($(i).value)||[])[ix()]||v(i),o=l('f-origen'),d=l('f-destino');
  if(lg==='en'){
    let t=te?'Hello. I make '+(p||'technology')+' for '+(ag?'agriculture':'mining')+' and I am looking for someone to represent it':'Hello. I want to '+(ve?'sell':'buy')+' '+(p||(ag?'an agricultural product':'a mineral'));
    if(c)t+=', '+c;if(o)t+=', from '+o;if(d)t+=(o?' to ':te?', in ':', delivered to ')+d;
    return t+'. Can we talk?';
  }
  if(lg==='es'){
    let t=te?'Buenos días. Fabrico '+(p||'tecnología')+' para '+(ag?'la agricultura':'la minería')+' y busco quien la represente':'Buenos días. Quiero '+(ve?'vender':'comprar')+' '+(p||(ag?'un producto agrícola':'un mineral'));
    if(c)t+=', '+c;if(o)t+=', con origen en '+o;if(d)t+=(o?' y destino en ':', con destino en ')+d;
    return t+'. ¿Podemos hablar?';
  }
  const F={
    zh:[te?'您好。我生产用于'+(ag?'农业':'矿业')+'的'+(p||'技术')+'，正在寻找代理。':'您好。我想'+(ve?'出售':'购买')+(p||(ag?'农产品':'矿产品'))+'。','数量：','起运地：',te?'目标市场：':'目的地：','，','。','我们可以谈谈吗？'],
    ko:[te?'안녕하세요. '+(ag?'농업':'광업')+'용 '+(p||'기술')+' 제조사이며 대리인을 찾고 있습니다.':'안녕하세요. '+(p||(ag?'농산물':'광물'))+' '+(ve?'판매':'구매')+'를 원합니다.','수량: ','출발지: ',te?'목표 시장: ':'도착지: ',', ','. ','이야기 나눌 수 있을까요?'],
    pl:[te?'Dzień dobry. Produkuję '+(p||'technologię')+' dla '+(ag?'rolnictwa':'górnictwa')+' i szukam przedstawiciela.':'Dzień dobry. Chcę '+(ve?'sprzedać':'kupić')+' '+(p||(ag?'produkt rolny':'minerał'))+'.','ilość: ','pochodzenie: ',te?'rynek: ':'miejsce docelowe: ',', ','. ','Czy możemy porozmawiać?']}[lg];
  const x=[c&&F[1]+c,o&&F[2]+o,d&&F[3]+d].filter(Boolean),sp=lg==='zh'?'':' ';
  let s=x.join(F[4]);if(lg==='pl'&&s)s=s[0].toUpperCase()+s.slice(1);
  return F[0]+(s?sp+s+(lg==='zh'?'。':'.'):'')+sp+F[6];
}
function pinta(){
  const t=mensaje(),a=bus($('f-origen').value),b=bus($('f-destino').value);
  $('msj').textContent=t;$('env').replaceChildren(...DATOS.telefonos.map(n=>tel(n,'bt',t)));$('emc').href=corr(t);
  const r=$('rum');r.textContent='';let g=20;
  if(a&&b&&a!==b){
    const R=Math.PI/180,x=a[2]*R,y=b[2]*R,z=(b[3]-a[3])*R;
    g=(Math.atan2(Math.sin(z)*Math.cos(y),Math.cos(x)*Math.sin(y)-Math.sin(x)*Math.cos(y)*Math.cos(z))/R+360)%360;
    const km=6371*Math.acos(Math.min(1,Math.sin(x)*Math.sin(y)+Math.cos(x)*Math.cos(y)*Math.cos(z))),n=Math.round(km/10)*10;
    const h=document.createElement('b');h.textContent=W('De '+a[0]+' a '+b[0],a[1]+' to '+b[1],'从 '+a[1]+' 到 '+b[1],a[1]+' → '+b[1],a[1]+' – '+b[1]);
    const s=n.toLocaleString(LOC[lg],{useGrouping:'always'}),G=Math.round(g);
    r.append(h,W(`Rumbo ${G}°, ${s} km en línea recta`,`Bearing ${G}°, ${s} km in a straight line`,`方位 ${G}°，直线距离 ${s} 公里`,`방위 ${G}°, 직선거리 ${s} km`,`Kurs ${G}°, ${s} km w linii prostej`));
  }else r.textContent=W('Escriba un puerto de origen y otro de destino, y la aguja gira hacia donde va la carga.','Enter an origin and a destination port and the needle turns to where the cargo is going.','输入起运港和目的港，指针就会转向货物前往的方向。','출발 항구와 도착 항구를 입력하면 바늘이 화물이 가는 방향으로 돌아갑니다.','Wpisz port nadania i port docelowy, a igła obróci się w stronę, w którą płynie ładunek.');
  {const e=$('agf');e.a??=20;girar(e,100,100,g)}
}
function idioma(){
  const lug=$('lug');if(lug)lug.replaceChildren(...L.map(x=>{const o=document.createElement('option');o.value=x[ix()];return o}));
  const sal=W('Buenos días. Quiero hablar con KABOSUR sobre una operación.','Hello. I would like to talk to KABOSUR about a deal.','您好。我想和 KABOSUR 谈一笔交易。','안녕하세요. KABOSUR와 거래에 대해 이야기하고 싶습니다.','Dzień dobry. Chcę porozmawiać z KABOSUR o transakcji.');
  A('.tel',e=>e.replaceChildren(...DATOS.telefonos.map(n=>{const l=document.createElement('li');l.append(tel(n,'',sal));return l})));A('.mai',e=>{e.textContent=DATOS.correo;e.href=corr(sal)});
  ajusta();boton();rotulo();reloj();cotizaciones();titulo();rotmen();rotvid();if($('f'))pinta();
}
const idb=$('idb'),idl=$('idl'),cierraId=()=>{idl.hidden=true;idb.setAttribute('aria-expanded','false')};
idb.onclick=()=>{const s=idl.hidden;idl.hidden=!s;idb.setAttribute('aria-expanded',s);if(s)idl.querySelector('[aria-current]').focus()};
document.addEventListener('click',e=>{if(!e.target.closest('.idi'))cierraId()});
idl.addEventListener('keydown',e=>{const b=[...idl.querySelectorAll('a')],k=b.indexOf(document.activeElement);
  if(e.key==='Escape'){cierraId();idb.focus()}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();b[(k+(e.key==='ArrowDown'?1:b.length-1))%b.length].focus()}else if(e.key==='Tab')cierraId()});
A('.idl a',b=>b.addEventListener('click',()=>{try{localStorage.setItem('kabosur-idioma',b.dataset.l)}catch(e){}}));
if($('f')){
  const lim=s=>s.replace(/[\u0000-\u001f\u007f<>]/g,' ').replace(/\s+/g,' ').trim();
  const marca_=(i,m)=>{const c=$(i),e=$('e-'+i.slice(2));c.setAttribute('aria-invalid',m?'true':'false');if(e){e.textContent=m||'';e.hidden=!m}};
  function valida(){
    for(const i of['f-producto','f-cantidad','f-origen','f-destino']){const c=$(i),x=lim(c.value);if(x!==c.value.trim())c.value=x}
    const p=$('f-producto').value,o=$('f-origen').value,d=$('f-destino').value,a=bus(o),b=bus(d),malos=[];
    const mp=p.length<2?W('Escriba qué producto quiere comprar, vender o representar.','Enter the product you want to buy, sell or have represented.','请填写您想买、卖或代理的产品。','사고팔거나 대리를 맡기려는 제품을 입력하세요.','Wpisz produkt, który chcesz kupić, sprzedać lub powierzyć do reprezentacji.'):'';
    const md=o&&d&&(a&&b?a===b:pl(o)===pl(d))?W('El destino no puede ser igual al origen.','The destination cannot be the same as the origin.','目的地不能与起运地相同。','도착지는 출발지와 같을 수 없습니다.','Miejsce docelowe nie może być takie samo jak pochodzenie.'):'';
    marca_('f-producto',mp);marca_('f-destino',md);if(mp)malos.push('f-producto');if(md)malos.push('f-destino');
    const av=$('avi');av.hidden=!malos.length;av.textContent=malos.length?W('Falta completar el formulario antes de enviar.','The form needs completing before you send.','发送前请先完成表格。','보내기 전에 양식을 완성하세요.','Uzupełnij formularz przed wysłaniem.'):'';
    return malos;
  }
  const antes=e=>{const m=valida();if(m.length){e.preventDefault();e.stopImmediatePropagation();$(m[0]).focus();return true}return false};
  $('f').addEventListener('input',e=>{if(e.target.getAttribute('aria-invalid')==='true'||!$('avi').hidden)valida();pinta()});
  $('f').addEventListener('submit',e=>{e.preventDefault();valida()});
  $('env').addEventListener('click',e=>{if(e.target.closest('a'))antes(e)},true);
  $('emc').addEventListener('click',antes,true);
  const lbl=$('cop').textContent;
  $('cop').onclick=async e=>{if(antes(e))return;const b=$('cop'),t=$('msj').textContent;let ok=true;
    try{await navigator.clipboard.writeText(t)}catch(e){ok=false;const s=getSelection(),r=document.createRange();r.selectNodeContents($('msj'));s.removeAllRanges();s.addRange(r)}
    b.textContent=ok?W('Copiado','Copied','已复制','복사됨','Skopiowano'):W('Seleccionado, ahora cópielo','Selected, now copy it','已选中，请复制','선택됨, 이제 복사하세요','Zaznaczono, teraz skopiuj');setTimeout(()=>b.textContent=lbl,2200)};
}
const G={"o":[391.0,487.0,41.5],"m":[["am",300,214],["eu",510,74],["af",532,214],["as",722,150],["oc",826,318]]},[ox,oy,or]=G.o,RA=Math.PI/180;
const M=G.m.map(([k,x,y])=>({k,a:Math.atan2(x-ox,oy-y)/RA,l:Math.hypot(x-ox,y-oy)}));
const agujas=[...document.querySelectorAll('.giro')].map(e=>({e,c:e.dataset.c})),mapas=[...document.querySelectorAll('.mun')].map(s=>({r:s.querySelector('.rumbo'),t:s.querySelector('.trazo'),p:s.querySelector('.punto')}));
let marca=null,tt=0,ult=0,cua=0,para=false;
const N=M.length,tramos=M.map((m,i)=>{const s=M[(i+1)%N],d=((s.a-m.a)%360+360)%360;return{m,s,d,T:d>120?5600:900+d*66}});
tramos.forEach((r,i)=>{const q=tramos[(i+N-1)%N],w1=2*r.T+q.T,w2=r.T+2*q.T;r.v=(w1+w2)/(w1*q.T/q.d+w2*r.T/r.d)});   
tramos.forEach((r,i)=>r.f=tramos[(i+1)%N].v);
const suave=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
function pose(t){                      
  for(const r of tramos){
    if(t<r.T){
      const u=t/r.T,v=u*u,w=v*u,larga=r.d>120;
      const a=r.m.a+(w-2*v+u)*r.T*r.v+(3*v-2*w)*r.d+(w-v)*r.T*r.f;
      const l=larga?r.m.l*(1-suave(u/.2))+r.s.l*suave((u-.8)/.2):r.m.l+(r.s.l-r.m.l)*suave(u);
      return{a,l,k:u<(larga?.16:.5)?r.m.k:u>(larga?.84:.5)?r.s.k:larga?null:r.s.k};
    }
    t-=r.T;
  }
  return pose(0);
}
const VUELTA=tramos.reduce((s,r)=>s+r.T,0);
function dibuja(p){
  for(const{e,c}of agujas)e.setAttribute('transform',`rotate(${p.a.toFixed(2)} ${c})`);
  const b=((p.a+180)%360+360)%360-180,co=Math.cos(b*RA),y0=Math.abs(b)<84?Math.max(or+7,(or*.85+9)/co):or+7,ve=Math.abs(b)<84&&p.l>y0+14;
  for(const m of mapas){m.r.style.visibility=ve?'':'hidden';if(ve){m.r.setAttribute('transform',`rotate(${p.a.toFixed(2)} ${ox} ${oy})`);m.t.setAttribute('d',`M${ox} ${(oy-y0).toFixed(1)}V${(oy-p.l+6).toFixed(1)}`);m.p.setAttribute('cy',(oy-p.l).toFixed(1))}}
  if(p.k!==marca){marca=p.k;rotulo();A('.tierra',e=>e.classList.toggle('ya',e.dataset.m===marca));if(marca)A('.fon>[data-f]',e=>e.classList.toggle('ya',e.dataset.f===marca));A('[data-m]:not(.tierra)',e=>e.classList.toggle('ya',e.dataset.m===marca))}
}
const CONT={am:W('América','Americas','美洲','아메리카','Ameryki'),eu:W('Europa','Europe','欧洲','유럽','Europa'),af:W('África','Africa','非洲','아프리카','Afryka'),as:W('Asia','Asia','亚洲','아시아','Azja'),oc:W('Oceanía','Oceania','大洋洲','오세아니아','Oceania')};
function rotulo(){const e=document.querySelector('.rb');if(e)e.textContent=marca?CONT[marca]:''}
function anda(n){if(ult)tt=(tt+Math.min(60,n-ult))%VUELTA;ult=n;dibuja(pose(tt));cua=requestAnimationFrame(anda)}
function mueve(){cancelAnimationFrame(cua);ult=0;if(!para)cua=requestAnimationFrame(anda);else dibuja(pose(tt))}
function boton(){$('par').textContent=para?W('Poner en movimiento','Start motion','开始动画','움직임 다시 시작','Wznów ruch'):W('Detener el movimiento','Stop motion','停止动画','움직임 멈추기','Zatrzymaj ruch');document.documentElement.classList.toggle('quieto',para)}
$('par').onclick=()=>{para=!para;boton();mueve();corre()};
function ajusta(){
  const h=document.querySelector('.cor h1');if(!h)return;h.style.fontSize='';if(!h.clientWidth)return;
  for(let i=0;i<3;i++){const w=Math.max(...[...h.children].map(e=>{const g=document.createRange();g.selectNodeContents(e);return g.getBoundingClientRect().width}));if(w<=h.clientWidth)break;h.style.fontSize=parseFloat(h.style.fontSize||getComputedStyle(h).fontSize)*h.clientWidth/w*.985+'px'}
}
document.fonts?.ready.then(ajusta);{let a=innerWidth;addEventListener('resize',()=>{if(innerWidth!==a){a=innerWidth;ajusta()}})}
{const y=()=>setTimeout(()=>A('.fon [data-srcset],.fon [data-src]',e=>{if(e.dataset.srcset){e.srcset=e.dataset.srcset;delete e.dataset.srcset}if(e.dataset.src){e.src=e.dataset.src;delete e.dataset.src}}),900);document.readyState==='complete'?y():addEventListener('load',y,{once:true})}
let corre=()=>{},rotvid=()=>{};const pel=$('pel');
if(pel){
const DU=5,FU=.9,cap=[...pel.children],fig=cap.map(c=>c.querySelector('img')),bes=[...document.querySelectorAll('#esc button')],NE=cap.length;
const CAM=[[1.1,4.5,0,1.14,6.5,0],[1.09,2.4,0,1.02,-.6,0],[1.02,0,0,1.09,1.6,-1],[1.09,0,1.6,1.02,0,-.6],[1.02,0,-.6,1.1,0,2.4],[1.1,-2.6,0,1.04,1,0],[1.03,-1,0,1.09,2,0],[1.09,-2.4,0,1.03,1,0]];
let esa=0,te=0,avista=true,qe=0,ue=0,antes_=-1;
function trae(k){const i=fig[k%NE],o=i.previousElementSibling;if(i.dataset.src){o.srcset=o.dataset.srcset;i.srcset=i.dataset.srcset;i.src=i.dataset.src;delete i.dataset.src}return i}
const lista=k=>{const i=trae(k);return i.complete&&i.naturalWidth>0};
const suav=x=>x*x*(3-2*x);
function pon(k,t){const c=CAM[k],u=Math.min(1,t/(DU+FU));fig[k].style.transform=`translate3d(${c[1]+(c[4]-c[1])*u}%,${c[2]+(c[5]-c[2])*u}%,0) scale(${c[0]+(c[3]-c[0])*u})`}
function escena(){
  const f=antes_<0?1:Math.min(1,te/FU);
  cap.forEach((c,k)=>{const a=k===esa,b=k===antes_&&f<1;c.style.opacity=a?suav(f):b?1:0;c.style.zIndex=a?2:b?1:0;c.style.visibility=a||b?'visible':'hidden'});
  pon(esa,te);if(f<1)pon(antes_,DU+te);else antes_=-1;
  bes.forEach((b,k)=>{b.style.setProperty('--p',k<esa?1:k===esa?Math.min(1,te/DU).toFixed(3):0);const y=k===esa;if(y!==b.classList.contains('ya')){b.classList.toggle('ya',y);b.toggleAttribute('aria-current',y)}});
}
function va(k){if(k===esa){te=0;antes_=-1;return}antes_=esa;esa=k;te=0;trae(k+1)}
function pasa(n){
  const d=Math.min(.1,(n-(ue||n))/1e3);ue=n;te+=d;
  if(te>=DU){if(lista(esa+1))va((esa+1)%NE);else te=DU}
  escena();qe=requestAnimationFrame(pasa);
}
corre=()=>{cancelAnimationFrame(qe);ue=0;if(!para&&avista&&!document.hidden)qe=requestAnimationFrame(pasa);rotvid()};
rotvid=()=>escena();
bes.forEach((b,k)=>b.onclick=()=>{const i=trae(k),y=()=>{va(k);corre()};lista(k)?y():i.addEventListener('load',y,{once:true})});
new IntersectionObserver(([e])=>{avista=e.isIntersecting;corre()},{threshold:.1}).observe(pel);
document.addEventListener('visibilitychange',corre);
{const y=()=>setTimeout(()=>{trae(1);trae(2)},300);document.readyState==='complete'?y():addEventListener('load',y,{once:true})}
}
let cotiza={"metales":{"fecha":"2026-12-17","cobre":[11892.5,11637,11962],"aluminio":[2872.5,2925,2706],"zinc":[3545,3431,3517.5],"niquel":[14925,14830,15125],"plomo":[1863,1862.5,1886],"estano":[41290,40605,41250]},"preciosos":{"fecha":"2026-12-17","oro":[3674.65,3653.55],"plata":[43.23,42.21]},"minerales":{"fecha":"2026-12-17","hierro":[89.62,89.55],"litio":[13523.8,13230.08]},"energia":{"fecha":"2026-12-17","brent":[89.66,86.18],"wti":[81.51,78.34],"gas":[3.62,3.9]},"flete":{"fecha":"2026-12-16","baltico":[3193,3223]},"divisas":{"fecha":"2026-12-17","EUR":[0.935267,0.929738],"GBP":[0.783388,0.778859],"JPY":[162.110275,161.875849],"CLP":[1019.247612,1031.427894]}};const enClaude=location.protocol==='file:'||/claude|localhost/.test(location.hostname),MT=[['cobre','Cobre','Copper','铜','구리','Miedź'],['aluminio','Aluminio','Aluminium','铝','알루미늄','Aluminium'],['zinc','Zinc','Zinc','锌','아연','Cynk'],['niquel','Níquel','Nickel','镍','니켈','Nikiel'],['plomo','Plomo','Lead','铅','납','Ołów'],['estano','Estaño','Tin','锡','주석','Cyna']],PR=[['oro','Oro','Gold','黄金','금','Złoto',' USD/oz'],['plata','Plata','Silver','白银','은','Srebro',' USD/oz']],MI=[['hierro','Mineral de hierro','Iron ore','铁矿石','철광석','Ruda żelaza',' USD/t'],['litio','Carbonato de litio','Lithium carbonate','碳酸锂','탄산리튬','Węglan litu',' USD/t']],EN_=[['brent','Petróleo Brent','Brent crude','布伦特原油','브렌트유','Ropa Brent',0],['wti','Petróleo WTI','WTI crude','WTI 原油','WTI유','Ropa WTI',0],['gas','Gas natural','Natural gas','天然气','천연가스','Gaz ziemny',1]],DV=[['EUR','Euro','Euro','欧元','유로','Euro',1],['GBP','Libra','Pound','英镑','파운드','Funt',1],['JPY','Yen','Yen','日元','엔','Jen',0],['CLP','Peso chileno','Chilean peso','智利比索','칠레 페소','Peso chilijskie',0]];
const BL=['metales','preciosos','minerales','energia','flete','divisas'],nuevo=(a,b)=>a&&b?(a.fecha>b.fecha?a:b):a||b,vale=x=>x&&Date.now()-new Date(x.fecha+'T12:00Z')<8*864e5;
const cifra=(n,d)=>n.toLocaleString(LOC[lg],{minimumFractionDigits:d,maximumFractionDigits:d,useGrouping:'always'});
const dia=f=>new Date(f+'T12:00Z').toLocaleDateString(LOC[lg],{day:'numeric',month:'long',timeZone:'UTC'});
const el=(t,c,...h)=>{const e=document.createElement(t);if(c)e.className=c;e.append(...h.filter(x=>x!=null));return e};
function varia(a,b){if(!(a>0&&b>0))return null;const v=(a/b-1)*100,r=Math.abs(v)<.005,s=document.createElementNS('http://www.w3.org/2000/svg','svg'),q=document.createElementNS(s.namespaceURI,'path');s.setAttribute('viewBox','0 0 10 9');s.setAttribute('aria-hidden','true');q.setAttribute('d',r?'M0 4H10V5.6H0Z':v>0?'M5 0L10 9H0Z':'M5 9L0 0H10Z');q.setAttribute('fill',r?'#A9BEC1':v>0?'#8DB24F':'#C8653A');s.append(q);return el('span','va'+(r?'':v>0?' su':' ba'),s,(v>0&&!r?'+':v<0&&!r?'\u2212':'')+cifra(Math.abs(v),2)+'\u00a0%')}
function tabla(t,cab,fil){const T=el('table','',el('caption','',t)),tr=(h,c)=>el('tr','',...c.map((x,i)=>{const z=el(h||!i?'th':'td',i===2&&cab.length===4?'m3':'',x??'');if(h||!i)z.scope=h?'col':'row';return z}));T.append(el('thead','',tr(1,cab)),el('tbody','',...fil.map(f=>tr(0,f))));return T}
const enlace=(h,x)=>{const a=el('a','',x);a.href=h;a.target='_blank';a.rel='noopener';return a},api=()=>enlace('https://www.exchangerate-api.com','Rates By Exchange Rate API');
function cotizaciones(){
  const k=LG.indexOf(lg)+1,C={};for(const b of BL)C[b]=vale(cotiza[b])&&(b==='divisas'||enClaude||DATOS.licencias[b])?cotiza[b]:null;
  const{metales:m,preciosos:o,minerales:h,energia:e,flete:f,divisas:d}=C,uno=i=>i?' USD':W(' por USD',' per USD',' /美元',' /달러',' za USD'),cam=(x,a)=>x[6]?cifra(1/a,4):cifra(a,2),cv=(x,a,b)=>x[6]?varia(1/a,b&&1/b):varia(a,b);
  const barril=W(' USD por barril',' USD per barrel',' 美元/桶',' 달러/배럴',' USD za baryłkę'),pts=W(' puntos',' points',' 点',' 포인트',' pkt'),btu=' USD/MMBtu';
  const bdi=W('Índice Báltico Seco','Baltic Dry Index','波罗的海干散货指数','발틱 건화물 지수','Indeks Baltic Dry'),ue=x=>x[6]?btu:barril,dec=n=>n<100?2:n%1?1:0;
  const q=(n,v,r)=>el('span','',n,el('b','',v),r),g=(n,b)=>el('span','gf',n+(lg==='zh'?'，':', ')+dia(b.fecha)),I=[];
  if(m)I.push(()=>g(W('Metales','Metals','金属','금속','Metale'),m),...MT.map(x=>()=>q(x[k],cifra(m[x[0]][0],m[x[0]][0]%1?1:0)+' USD/t',varia(m[x[0]][0],m[x[0]][1]))));
  if(o)I.push(()=>g(W('Metales preciosos','Precious metals','贵金属','귀금속','Metale szlachetne'),o),...PR.map(x=>()=>q(x[k],cifra(o[x[0]][0],2)+x[6],varia(...o[x[0]]))));
  if(h)I.push(()=>g(W('Hierro y litio','Iron and lithium','铁和锂','철과 리튬','Żelazo i lit'),h),...MI.map(x=>()=>q(x[k],cifra(h[x[0]][0],dec(h[x[0]][0]))+x[6],varia(...h[x[0]]))));
  if(e)I.push(()=>g(W('Energía','Energy','能源','에너지','Energia'),e),...EN_.map(x=>()=>q(x[k],cifra(e[x[0]][0],2)+ue(x),varia(...e[x[0]]))));
  if(f)I.push(()=>g(W('Flete marítimo','Sea freight','海运运费','해상 운임','Fracht morski'),f),()=>q(bdi,cifra(f.baltico[0],0)+pts,varia(...f.baltico)));
  if(d)I.push(()=>g(W('Divisas','Currencies','外汇','환율','Waluty'),d),...DV.map(x=>()=>q(x[k],cam(x,d[x[0]][0])+uno(x[6]),cv(x,...d[x[0]]))));
  $('cin').hidden=!I.length;if($('f-cotizaciones'))$('f-cotizaciones').hidden=!I.length;
  cinta(I,JSON.stringify([lg,C]));
  $('cre').hidden=!d;if(!$('tmet'))return;
  for(const i of['tmet','tpre','tdiv','tene'])$(i).replaceChildren();$('cnc').hidden=!m;
  const cambio=W('Variación','Change','涨跌','변동','Zmiana'),ref=W('Referencia','Reference','指标','지표','Wskaźnik'),ult=W('Último','Latest','最新','최근','Ostatnio');
  if(m){const D=dia(m.fecha),X=cifra(m.cobre[0]/2204.6226,2);
    $('tmet').append(tabla(W('Bolsa de Metales de Londres','London Metal Exchange','伦敦金属交易所','런던금속거래소','Londyńska Giełda Metali'),[W('USD por tonelada','USD per tonne','美元/吨','톤당 달러','USD za tonę'),W('Contado','Cash','现货','현물','Cash'),W('3 meses','3 months','3个月','3개월','3 miesiące'),cambio],MT.map(x=>{const[a,b,c]=m[x[0]];return[x[k],cifra(a,2),c?cifra(c,2):'',varia(a,b)]})),
      el('p','fue',W(`Precios oficiales del ${D}. El cobre al contado equivale a ${X} USD por libra.`,`Official prices of ${D}. Copper at cash equals ${X} USD per pound.`,`${D}官方价格。现货铜相当于每磅 ${X} 美元。`,`${D} 공식 가격. 현물 구리는 파운드당 ${X}달러에 해당합니다.`,`Ceny oficjalne z ${D}. Miedź cash to ${X} USD za funt.`)))}
  if(o||h){const D=dia((o||h).fecha);
    $('tpre').append(tabla(W('Oro, plata, hierro y litio','Gold, silver, iron and lithium','黄金、白银、铁和锂','금, 은, 철, 리튬','Złoto, srebro, żelazo i lit'),[ref,ult,cambio],[...(o?PR.map(x=>[x[k],cifra(o[x[0]][0],2)+x[6],varia(...o[x[0]])]):[]),...(h?MI.map(x=>[x[k],cifra(h[x[0]][0],dec(h[x[0]][0]))+x[6],varia(...h[x[0]])]):[])]),
      el('p','fue',W(`Del ${D}. Oro, precio de Londres por onza troy; plata, al contado. Mineral de hierro con 62 % de hierro, puesto en China. Carbonato de litio grado batería, en China.`,`As of ${D}. Gold, London price per troy ounce; silver, spot. Iron ore at 62 % iron, delivered to China. Battery-grade lithium carbonate, in China.`,`${D}数据。黄金为伦敦每金衡盎司价格，白银为现货价。铁矿石品位 62%，到岸中国。电池级碳酸锂，中国市场。`,`${D} 기준. 금은 런던 트로이온스당 가격, 은은 현물 가격. 철광석은 철 함량 62 %, 중국 도착 기준. 배터리급 탄산리튬, 중국 시장.`,`Stan z ${D}. Złoto: cena londyńska za uncję trojańską; srebro: cena spot. Ruda żelaza o zawartości 62 % żelaza, z dostawą do Chin. Węglan litu klasy bateryjnej, w Chinach.`)))}
  if(d){const D=dia(d.fecha),n=el('p','fue',W('Cambios del '+D+'. ','Rates of '+D+'. ',D+'汇率。',D+' 기준 환율. ','Kursy z '+D+'. '));n.append(api());$('tdiv').append(tabla(W('Divisas frente al dólar','Currencies against the dollar','兑美元汇率','달러 대비 환율','Waluty wobec dolara'),[W('Divisa','Currency','货币','통화','Waluta'),W('Cambio','Rate','汇率','환율','Kurs'),cambio],DV.map(x=>{const[a,b]=d[x[0]];return[x[k],cam(x,a)+uno(x[6]),cv(x,a,b)]})),n)}
  if(e||f){const P=e&&dia(e.fecha),F=f&&dia(f.fecha);
    $('tene').append(tabla(W('Energía y flete marítimo','Energy and sea freight','能源与海运','에너지와 해상 운임','Energia i fracht morski'),[ref,ult,cambio],[...(e?EN_.map(x=>[x[k],cifra(e[x[0]][0],2)+ue(x),varia(...e[x[0]])]):[]),f&&[bdi,cifra(f.baltico[0],0)+pts,varia(...f.baltico)]].filter(Boolean)),
    el('p','fue',[e&&W('Cierre del '+P+'. Gas natural en Henry Hub, Estados Unidos.','Close of '+P+'. Natural gas at Henry Hub, United States.',P+'收盘价。天然气为美国亨利港价格。',P+' 종가. 천연가스는 미국 헨리 허브 가격.','Zamknięcie z '+P+'. Gaz ziemny w Henry Hub, USA.'),f&&W('Índice Báltico, '+F+': lo que cuesta mover carga seca a granel por mar.','Baltic index, '+F+': the cost of moving dry bulk by sea.','波罗的海指数，'+F+'：海运干散货的成本。','발틱 지수, '+F+': 건화물을 바다로 운송하는 비용.','Indeks bałtycki, '+F+': koszt przewozu suchych ładunków masowych drogą morską.')].filter(Boolean).join(lg==='zh'?'':' ')))}
  $('cre').hidden=!d;
}
const ct=$('cin'),pis=ct.querySelector('.tr'),pab=ct.querySelector('.pa');let an=null,puesta='',items=[],fija=false,encima=false;
function pausa(){if(an)fija||encima?an.pause():an.play();pab.innerHTML=fija?'<svg viewBox="0 0 12 12" aria-hidden="true"><path fill="currentColor" d="M2 0L12 6L2 12Z"/></svg>':'<svg viewBox="0 0 12 12" aria-hidden="true"><path fill="currentColor" d="M1 0H4.5V12H1ZM7.5 0H11V12H7.5Z"/></svg>';pab.setAttribute('aria-label',fija?W('Poner en marcha las cotizaciones','Run the price ticker','开始行情滚动','시세 흐름 재생','Uruchom pasek notowań'):W('Detener las cotizaciones','Stop the price ticker','停止行情滚动','시세 흐름 멈추기','Zatrzymaj pasek notowań'))}
function cinta(I,s){if(s!==puesta){puesta=s;items=I;monta()}pausa()}
function monta(){
  const p=an?(an.currentTime||0)/an.effect.getTiming().duration%1:0;an?.cancel();an=null;if(!items.length){pis.replaceChildren();return}
  const g=()=>el('span','gr',...items.map(f=>f()));pis.replaceChildren(g());
  const w=pis.firstChild.getBoundingClientRect().width;if(!w)return;
  for(let n=Math.ceil(innerWidth/w);n-->0;)pis.append(g());
  const dur=w/46*1e3;an=pis.animate([{transform:'translateX(0)'},{transform:`translateX(${-w}px)`}],{duration:dur,iterations:Infinity});an.currentTime=p*dur;pausa();
}
pab.onclick=()=>{fija=!fija;pausa()};
{const v=ct.querySelector('.vt');v.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){encima=true;pausa()}});v.addEventListener('pointerleave',()=>{encima=false;pausa()})}
document.fonts?.ready.then(monta);{let a=innerWidth;addEventListener('resize',()=>{if(innerWidth!==a){a=innerWidth;monta()}})}
async function alDia(){
  try{const j=await(await fetch(RAIZ+'cotizaciones.json',{cache:'no-store'})).json();cotiza=Object.fromEntries(BL.map(b=>[b,nuevo(j[b],cotiza[b])]))}catch(e){}
  if(!enClaude)try{const j=await(await fetch('https://open.er-api.com/v6/latest/USD')).json(),h=cotiza.divisas,f=new Date(j.time_last_update_unix*1e3).toISOString().slice(0,10);if(j.result==='success'&&(!h||f>h.fecha)){const u=h&&new Date(f)-new Date(h.fecha)<=3*864e5,o={fecha:f};for(const[c]of DV)o[c]=[j.rates[c],u?h[c][0]:null];if(DV.every(([c])=>o[c][0]>0))cotiza.divisas=o}}catch(e){}
  cotizaciones();
}
if(location.protocol!=='file:'){alDia();setInterval(alDia,18e5)}
function reloj(){A('time',e=>{const h=new Intl.DateTimeFormat('es-ES',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:e.dataset.z}).format(new Date());e.textContent=h;e.dateTime=h})}
setInterval(reloj,15000);
dibuja(pose(0));mueve();
try{localStorage.setItem('kabosur-idioma',lg)}catch(e){}
idioma();destino(true);
{
  const ck=$('ck'),CL='kabosur-cookies',lee=()=>{try{return localStorage.getItem(CL)}catch(e){return null}},pon=v=>{try{localStorage.setItem(CL,v)}catch(e){}};
  const id=DATOS.analitica.trim(),hay=/^G-[A-Z0-9]{4,}$/.test(id)||enClaude;
  function mide(){
    if(!/^G-[A-Z0-9]{4,}$/.test(id)||window.gtag||enClaude)return;   
    window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
    gtag('js',new Date());gtag('config',id);
    const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);document.head.append(s);
  }
  function borra(){document.cookie.split(';').map(c=>c.split('=')[0].trim()).filter(n=>/^_ga/.test(n)).forEach(n=>{for(const d of['',location.hostname,'.'+location.hostname.replace(/^www\./,'')])document.cookie=n+'=;Max-Age=0;path=/'+(d?';domain='+d:'')})}
  const abre=()=>{if(!hay)return;ck.hidden=false;$('ck-si').focus()};
  $('ck-si').onclick=()=>{pon('si');ck.hidden=true;mide()};
  $('ck-no').onclick=()=>{const antes=lee();pon('no');ck.hidden=true;borra();if(antes==='si'&&window.gtag)location.reload()};
  A('.ckb,.ckb2',b=>b.onclick=abre);
  document.addEventListener('click',e=>{if(!window.gtag)return;const a=e.target.closest('a[href^="https://wa.me/"],a[href^="mailto:"],#cop');if(!a)return;gtag('event','generate_lead',{method:a.id==='cop'?'copiar':a.href.startsWith('mailto:')?'correo':'whatsapp',pagina:aqui})});
  const v=lee();if(v==='si')mide();else if(v!=='no'&&hay)ck.hidden=false;
}
}
