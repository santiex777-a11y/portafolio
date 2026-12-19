const $=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)]

// Piezas. "preview" es un avance ligero sin sonido; "video" es el archivo completo y solo carga al reproducir.
const P={
 rodbici:{name:'Rodaluz · Bicicleta',video:'rodbici.mp4',poster:'rodbici.jpg'},
 rodmoto:{name:'Rodaluz · Moto',video:'rodmoto.mp4',poster:'rodmoto.jpg'},
 rodauto:{name:'Rodaluz · Auto',video:'rodauto.mp4',poster:'rodauto.jpg'},
 aurelle:{short:'Aurelle',name:'Aurelle Brush',meta:'Marca propia · Demo con IA',type:'Demo con IA',filter:'ai',copy:'Lo presenté como regalo para mamá y mostré el resultado en una pasada. Hice el guion, las imágenes con IA y la edición.',views:'65,2',comments:27,network:'Instagram',url:'https://www.instagram.com/aurellebrush/reel/DffJ4N-xus6/',poster:'cepillo.jpg',preview:'aurelle.mp4',video:'cepillo-hd.mp4',title:'Aurelle Brush · Original HD',origLabel:'Ver publicación con texto ↗',extra:['https://www.instagram.com/aurellebrush/reel/DfvjLHPRyQX/','Otra versión · 81,3 mil vistas ↗']},
 burbudibu:{short:'BurbuDibu',name:'BurbuDibu',meta:'Marca propia · Producto con IA',type:'Producto con IA',filter:'ai',copy:'El gancho es una caja que se abre con fuego y el mismo calor infla el dibujo al final. Animé la caja con IA y edité el video.',views:'23,5',comments:19,network:'Instagram',url:'https://www.instagram.com/reel/DgvU5I0BJ64/',poster:'caja.jpg',preview:'burbudibu.mp4',video:'caja-hd.mp4',extra:['#tienda','Ver la tienda ↓']},
 puntoplast:{short:'PuntoPlast',name:'PuntoPlast',meta:'Cliente · Sketch con rodaje',type:'Sketch · Rodaje',filter:'live',copy:'Un cliente entra por una cosa y se lleva de todo. En equipo, me encargué del guion, la cámara y la edición.',views:'91,8',comments:92,network:'TikTok',url:'https://www.tiktok.com/@puntoplast.uio/video/7689929169748217096',poster:'puntoplast-916.jpg',preview:'puntoplast-full.mp4',video:'puntoplast-full.mp4'},
 calmito:{short:'Calmito',name:'Calmito',meta:'Marca propia · Historia con IA',type:'Historia con IA',filter:'ai',copy:'Conté cómo un osito se esconde detrás de su manta y cerré con la reacción del bebé. Animé el osito con IA y edité.',views:'21,6',comments:8,network:'Instagram',url:'https://www.instagram.com/reel/DfJIl2fOpkk/',poster:'osito.webp',preview:'osito.mp4',video:'osito.mp4'},
 tibifrio:{short:'TibiFrio',name:'TibiFrio',meta:'Marca propia · Producto con IA',type:'Producto con IA',filter:'ai',copy:'Abrí con un regalo frente al Zócalo y llevé el portavasos al auto para mostrarlo con café caliente y frío.',link:'Ver reel',network:'Instagram',url:'https://www.instagram.com/reel/Dg3PlKYo1wa/',poster:'portavasos.webp',preview:'portavasos.mp4',video:'zocalo.mp4',extra:['#proceso','Comparar imagen base y video ↓']},
 tibi3d:{short:'TibiFrio 3D',name:'TibiFrio · Animación 3D',meta:'Marca propia · Animación 3D',type:'Animación 3D',filter:'ai',copy:'Expliqué con un corte 3D ilustrativo cómo se pierde el calor de una bebida y dónde actúa el portavasos.',concept:'Pieza conceptual',poster:'tibi-3d.jpg',preview:'tibi-3d.mp4',video:'tibi-3d.mp4'},
 pelo:{short:'Frizz',name:'¿Por qué se esponja el pelo?',meta:'Concepto · Explicador con IA',type:'Explicador con IA',filter:'ai',copy:'Usé un corte 3D del cabello para explicar el frizz, con un solo personaje y una sola voz.',concept:'Pieza conceptual',poster:'zackd-pelo.jpg',preview:'zackd-pelo.mp4',video:'zackd-pelo.mp4'},
 borrego:{short:'Borrego',name:'Borrego Asado',meta:'Cliente · Rodaje gastronómico',type:'Gastronomía · Rodaje',filter:'live',copy:'Seguí la carne desde la parrilla hasta el plato. Grabé y edité; el guion lo hicimos en equipo.',views:'46,7',comments:60,network:'TikTok',url:'https://www.tiktok.com/@borregoasadosanantonio/video/7684746166495382791',poster:'asado.jpg',preview:'plato.mp4',video:'plato.mp4'},
 reel:{name:'Armando Herrera · Reel',video:'reel.mp4',poster:'cepillo.jpg'},
 catalogo:{name:'PuntoPlast · Comercial',video:'catalogo.mp4',poster:'catalogo.jpg',url:'https://www.tiktok.com/@puntoplast.uio/video/7684001490121395464'}
}
const order=['aurelle','burbudibu','puntoplast','calmito','tibifrio','tibi3d','pelo','borrego']
const N=order.length,pad=n=>String(n).padStart(2,'0')
const hero=$('.preview video'),cin=$('#cinema'),film=$('.film video'),zoom=$('#zoom'),cut=$('#cut'),idx=$('#indice'),reduce=matchMedia('(prefers-reduced-motion:reduce)'),small=matchMedia('(max-width:760px)')
let index=0,paused=reduce.matches,visible=true,hover=null,playing=null,loaded=document.readyState==='complete'
const clock=t=>pad(Math.floor(t/60))+':'+pad(Math.floor(t%60))

// ---- Un solo reproductor con sonido ----
// Los reproductores que inicia el visitante: video de la tarjeta, sala de cine y comparación.
const players=()=>[playing&&playing.v,film,cut].filter(Boolean)
function hush(except){players().forEach(v=>{if(v!==except&&!v.paused)v.pause()})}
document.addEventListener('play',e=>{const v=e.target;if(players().includes(v)){hush(v);stopHover();sync()}},true)
function stopHover(){if(hover){hover.pause();hover.removeAttribute('src');hover.load();hover.remove();hover=null}}
function anyOpen(){return cin.open||zoom.open||idx.open}
function sync(){
 const busy=anyOpen()||!cut.paused||hover||(playing&&!playing.v.paused)
 if(loaded&&!paused&&visible&&!document.hidden&&!busy){if(!hero.src)hero.src='img/avance/'+P[order[index]].preview;hero.play().catch(()=>{})}
 else hero.pause()
}
addEventListener('load',()=>{loaded=true;sync()})
function motion(){stopHover();document.body.classList.toggle('paused',paused);$('#motion').textContent=paused?'▶':'Ⅱ';$('#motion').setAttribute('aria-label',paused?'Reanudar movimiento':'Pausar movimiento');sync()}
reduce.onchange=()=>{paused=reduce.matches;motion()}
$('#motion').onclick=()=>{paused=!paused;motion()}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(hero)
document.addEventListener('visibilitychange',()=>{if(document.hidden){hush();stopHover()}sync()})

// ---- Portada: monitor, pistas de escritorio y selector móvil ----
function choose(n){
 index=(n+N)%N;const k=order[index],x=P[k]
 hero.poster='img/'+x.poster
 if(hero.src&&!hero.src.endsWith('/'+x.preview)||loaded&&!hero.src){hero.src='img/avance/'+x.preview;hero.load()}
 if(hero.src&&!paused&&!reduce.matches)hero.animate([{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0)'}],{duration:260,easing:'cubic-bezier(.22,.61,.36,1)'})
 const ev=x.views?x.views+' mil vistas':x.concept||x.network
 $('#brand').textContent=x.name;$('#kind').textContent=x.type;$('#metric').textContent=ev;$('#pos').textContent=pad(index+1)+' / '+pad(N)
 $('.preview').setAttribute('aria-label','Ver anuncio de '+x.name+' con sonido')
 const pk=$('#picker');$('img',pk).src='img/'+x.poster;$('strong',pk).textContent=x.short;$('small',pk).textContent=pad(index+1)+' / '+pad(N)+' · '+ev
 all('#tracks button').forEach((b,i)=>b.setAttribute('aria-pressed',index===i))
 sync()
}
hero.ontimeupdate=()=>$('#tracks').style.setProperty('--progress',hero.currentTime/hero.duration||0)
all('.prev').forEach(b=>b.onclick=()=>choose(index-1));all('.next').forEach(b=>b.onclick=()=>choose(index+1))
$('.preview').onclick=()=>play(order[index],$('.preview'))

// ---- Galería ----
function closeInline(){if(!playing)return;playing.v.pause();playing.v.removeAttribute('src');playing.v.load();playing.v.remove();playing.b.classList.remove('on');playing=null;sync()}
const offscreen=new IntersectionObserver(r=>r.forEach(e=>{if(!e.isIntersecting&&playing&&e.target===playing.b)playing.v.pause()}),{threshold:.2})
function inline(b,x){
 const same=playing&&playing.b===b;closeInline();if(same)return
 stopHover()
 const v=document.createElement('video');v.className='inline';v.poster='img/'+x.poster;v.controls=true;v.playsInline=true;v.preload='auto';v.src='img/'+x.video
 v.onclick=e=>e.stopPropagation();b.append(v);b.classList.add('on');playing={b,v};offscreen.observe(b);v.play().catch(()=>{});sync()
}
let returnTo=null
function play(k,from){
 closeInline();stopHover();hush()
 const x=P[k];returnTo=from||document.activeElement
 $('#title').textContent=x.title||x.name
 $('#original').hidden=!x.url;$('#original').href=x.url||'#';$('#original').textContent=x.origLabel||'Ver publicación ↗'
 film.poster='img/'+x.poster;film.src='img/'+x.video
 cin.showModal();film.play().catch(()=>{});sync()
}
function expand(f,alt,from){stopHover();hush();returnTo=from;$('#zoom img').src='img/'+f;$('#zoom img').alt=alt;zoom.showModal();sync()}
all('#cinema,#zoom').forEach(d=>{
 $('.close',d).onclick=()=>d.close()
 d.onclick=e=>{if(e.target===d)d.close()}
 d.onclose=()=>{film.pause();film.removeAttribute('src');film.load();if(returnTo&&returnTo.isConnected&&!idx.open)returnTo.focus({preventScroll:true});returnTo=null;sync()}
})
all('[data-play]').forEach(b=>b.addEventListener('click',()=>play(b.dataset.play,b)))
all('[data-image]').forEach(b=>b.onclick=()=>expand(b.dataset.image,($('img',b)||{}).alt||'',b))

const work=$('#work')
order.forEach((k,i)=>{
 const x=P[k]
 const t=document.createElement('button');t.innerHTML='<img alt="" loading="lazy" src="img/'+x.poster+'"><span>'+x.short+'</span>';t.setAttribute('aria-label',x.name);t.onclick=()=>choose(i);$('#tracks').append(t)
 const a=document.createElement('article');a.className='case';a.dataset.filter=x.filter;a.id='pieza-'+k
 const ev=x.views?'<a class="ev" href="'+x.url+'" target="_blank" rel="noopener"><b>'+x.views+' mil vistas <span aria-hidden="true">↗</span></b>'+x.comments+' comentarios · '+x.network+'</a>'
  :x.url?'<a class="ev" href="'+x.url+'" target="_blank" rel="noopener"><b>'+x.link+' <span aria-hidden="true">↗</span></b>'+x.network+'</a>'
  :'<span class="ev concept"><b>'+x.concept+'</b>Sin publicar · '+x.type+'</span>'
 a.innerHTML='<button class="poster" aria-label="Ver '+x.name+' con sonido"><img loading="lazy" alt="" src="img/'+x.poster+'" width="540" height="840"><span aria-hidden="true">▶</span></button><small>'+x.meta+'</small><h3>'+x.name+'</h3><p>'+x.copy+'</p>'+(x.extra?'<a class="jump" href="'+x.extra[0]+'">'+x.extra[1]+'</a>':'')+ev
 const b=$('.poster',a);b.onclick=()=>inline(b,x)
 b.onpointerenter=e=>{
  if(playing||e.pointerType!=='mouse'||paused||reduce.matches||anyOpen())return
  stopHover();const v=document.createElement('video');v.muted=true;v.playsInline=true;v.loop=true;v.src='img/avance/'+x.preview;v.setAttribute('aria-hidden','true')
  hover=v;b.insertBefore(v,b.lastChild);sync();v.play().catch(()=>{})
 }
 b.onpointerleave=()=>{stopHover();sync()}
 work.append(a)
})
all('.filters button').forEach(b=>b.onclick=()=>{
 closeInline();stopHover();hush()
 all('.filters button').forEach(e=>e.setAttribute('aria-pressed',b===e))
 const f=b.dataset.f;work.classList.toggle('pair',f==='live');$('.more').hidden=f==='ai'
 all('.case').forEach(a=>a.hidden=!!f&&a.dataset.filter!==f)
 sync()
})
choose(0);motion()

// ---- Índice de pantalla completa ----
const list=$('#indexList'),fig=$('.indexBody figure'),clip=$('video',fig),cover=$('img',fig),trig=$('#indexBtn')
let clipTimer
order.forEach((k,i)=>{
 const x=P[k],li=document.createElement('li')
 li.innerHTML='<a href="#pieza-'+k+'" data-k="'+k+'"><img alt="" loading="lazy" src="img/'+x.poster+'"><b>'+pad(i+1)+'</b><span class="t">'+x.name+'</span><small>'+x.meta+'</small></a>'
 list.append(li)
})
const links=all('a',list)
function clearClip(){clearTimeout(clipTimer);clip.pause();clip.style.opacity=0;clip.removeAttribute('src');clip.load()}
function showPiece(a){
 links.forEach(l=>l.classList.toggle('picked',l===a))
 if(small.matches)return
 const x=P[a.dataset.k];clearClip();cover.src='img/'+x.poster;$('figcaption',fig).textContent=x.meta
 if(reduce.matches||paused)return
 clipTimer=setTimeout(()=>{clip.src='img/avance/'+x.preview;clip.play().catch(()=>{})},140)
}
clip.onplaying=()=>clip.style.opacity=1
links.forEach((a,i)=>{
 a.onpointerenter=e=>{if(e.pointerType==='mouse')showPiece(a)}
 a.onfocus=()=>showPiece(a)
 a.onclick=e=>{e.preventDefault();idx.close();play(a.dataset.k,trig)}
 a.onkeydown=e=>{
  const m={ArrowDown:i+1,ArrowUp:i-1,Home:0,End:N-1}[e.key]
  if(m!==undefined){e.preventDefault();links[(m+N)%N].focus()}
 }
})
trig.onclick=()=>{closeInline();stopHover();hush();idx.showModal();trig.setAttribute('aria-expanded','true');links[Math.max(0,index)].focus();sync()}
$('#exitIndex').onclick=()=>idx.close()
idx.onclose=()=>{clearClip();trig.setAttribute('aria-expanded','false');if(!cin.open)trig.focus({preventScroll:true});sync()}
all('.indexFoot nav a').forEach(a=>a.onclick=e=>{e.preventDefault();idx.close();const t=$(a.hash);t.scrollIntoView({behavior:reduce.matches?'auto':'smooth'});t.setAttribute('tabindex','-1');t.focus({preventScroll:true})})

// ---- Cabecera: compacta al bajar, se oculta mientras bajas, vuelve al subir ----
const topBar=$('#top'),navLinks=all('header nav a');let lastY=scrollY,frame=0
function track(){
 frame=0;const y=scrollY
 topBar.classList.toggle('floating',y>16)
 topBar.classList.toggle('away',y>lastY&&y>window.innerHeight*.6&&!topBar.contains(document.activeElement))
 lastY=y
 let cur=null;navLinks.forEach(a=>{const s=$(a.hash);if(s&&s.getBoundingClientRect().top<innerHeight*.4)cur=a})
 navLinks.forEach(a=>a===cur?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
}
addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(track)},{passive:true})
topBar.addEventListener('focusin',()=>topBar.classList.remove('away'))
track()

// ---- TibiFrio: uso en el auto / explicación 3D, con una sola instancia del reproductor ----
const planes=[[0,0,'El regalo'],[3.83,1,'El empaque'],[5.67,2,'El portavasos'],[9.67,5,'Bebida caliente'],[13.33,8,'Bebida fría']]
const modes={
 auto:{src:'img/portavasos.mp4',poster:'img/inicio.jpg',max:15,label:'Video final',text:'Mostrar cuándo lo usarías. Preparé una imagen por plano para que el portavasos conservara color, forma y controles al animarlo.',watch:['tibifrio','▶ Ver anuncio completo <b>00:15</b>']},
 '3d':{src:'img/tibi-3d.mp4',poster:'img/tibi-3d.jpg',max:19,label:'Corte ilustrativo · Animación 3D',text:'Explicar cómo actúa sobre la bebida. Un corte 3D ilustrativo muestra por dónde se pierde el calor y dónde actúa el portavasos.',watch:['tibi3d','▶ Ver animación completa <b>00:19</b>']}
}
let mode='auto',current=-1
function update(t){
 if(mode==='auto'){
  const i=t<2.6?0:t<5.25?1:t<6.8?2:t<10.65?3:4
  if(i!==current){current=i;const p=planes[i];$('#base').src='img/base'+p[1]+'.webp';$('#base').alt=p[2];all('#chapters button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}
 }
 $('#range').value=t;$('#stamp').textContent=clock(t)
}
function prime(){if(!cut.getAttribute('src'))cut.src=modes[mode].src}
function seek(t){prime();cut.pause();cut.currentTime=t;update(t)}
function setMode(m){
 if(m===mode)return;mode=m;const c=modes[m]
 cut.pause();cut.removeAttribute('src');cut.load();cut.poster=c.poster;current=-1
 all('.modes button').forEach(b=>b.setAttribute('aria-selected',b.dataset.mode===m))
 $('.bench').classList.toggle('is3d',m==='3d');$('#modeText').textContent=c.text;$('#cutLabel').textContent=c.label
 $('#range').max=c.max;$('#watch').dataset.play=c.watch[0];$('#watch').innerHTML=c.watch[1]
 update(0)
}
all('.modes button').forEach((b,i,arr)=>{b.onclick=()=>setMode(b.dataset.mode);b.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const n=arr[(i+1)%2];n.focus();setMode(n.dataset.mode)}}})
planes.forEach(([t,id,name])=>{
 const b=document.createElement('button');b.innerHTML='<img alt="" loading="lazy" src="img/base'+id+'.webp"><span>'+name+'</span>';b.setAttribute('aria-label','Ir a '+name);b.onclick=()=>seek(t);$('#chapters').append(b)
})
$('#still').onclick=()=>expand('base'+planes[Math.max(current,0)][1]+'.webp',planes[Math.max(current,0)][2],$('#still'))
$('#range').oninput=e=>seek(+e.target.value)
cut.ontimeupdate=()=>update(cut.currentTime)
cut.onloadedmetadata=()=>{$('#range').max=cut.duration.toFixed(2)}
cut.onplay=cut.onpause=()=>{$('#go').textContent=cut.paused?'▶':'Ⅱ';$('#go').setAttribute('aria-label',cut.paused?'Reproducir comparación':'Pausar comparación');sync()}
$('#go').onclick=()=>{prime();if(cut.paused)cut.play().catch(()=>{});else cut.pause()}
new IntersectionObserver(([e])=>{if(!e.isIntersecting)cut.pause()}).observe(cut)
update(0)

// ---- Herramientas, entradas de sección y luz de portada ----
all('[data-tools]').forEach(el=>{const n=el.dataset.names.split(',');el.className='tools';el.innerHTML=el.dataset.tools.split(' ').map((k,j)=>'<span><img loading="lazy" alt="" src="icons/'+k+'.png" width="28" height="28">'+n[j]+'</span>').join('')})
const obs=new IntersectionObserver(rows=>rows.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');obs.unobserve(e.target)}}),{threshold:.07})
all('.pad').forEach(s=>obs.observe(s))
$('.cover').onpointermove=e=>{if(e.pointerType==='mouse'&&!reduce.matches&&!paused){$('.art').style.setProperty('--x',10*(e.clientX/innerWidth-.5)+'px');$('.art').style.setProperty('--y',8*(e.clientY/innerHeight-.5)+'px')}}
all('a[href="#proyectos"]').forEach(a=>a.addEventListener('click',()=>{if($('.filters [aria-pressed=true]').dataset.f)$('.filters button').click()}))
