const select = (selector, scope = document) => scope.querySelector(selector);
const selectAll = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const projects = [
  {
    name: 'Aurelle Brush',
    id: 'aurelle',
    type: 'UGC con IA',
    filter: 'ai',
    copy: 'En un video estilo UGC con IA, presenté el cepillo como regalo para mamá y mostré el resultado en una pasada.',
    views: '65,2',
    comments: 26,
    network: 'Instagram',
    url: 'https://www.instagram.com/aurellebrush/reel/DffJ4N-xus6/',
    poster: 'cepillo.jpg',
    preview: 'aurelle.mp4',
    video: 'cepillo-hd.mp4'
  },
  {
    name: 'BurbuDibu',
    id: 'burbudibu',
    type: 'Producto con IA',
    filter: 'ai',
    copy: 'Con IA animé una caja que se abre con fuego. El calor vuelve a aparecer cuando el dibujo se infla.',
    views: '22,9',
    comments: 16,
    network: 'Instagram',
    url: 'https://www.instagram.com/reel/DgvU5I0BJ64/',
    poster: 'caja.jpg',
    preview: 'burbudibu.mp4',
    video: 'caja-hd.mp4'
  },
  {
    name: 'PuntoPlast',
    id: 'puntoplast',
    type: 'Sketch · Rodaje',
    filter: 'live',
    copy: 'Un cliente entra por una cosa y se lleva de todo. Escribí el guion, grabé y edité el sketch.',
    views: '91,8',
    comments: 92,
    network: 'TikTok',
    url: 'https://www.tiktok.com/@puntoplast.uio/video/7689929169748217096',
    poster: 'puntoplast-916.jpg',
    preview: 'puntoplast-full.mp4',
    video: 'puntoplast-full.mp4'
  },
  {
    name: 'Borrego Asado',
    id: 'borrego',
    type: 'Gastronomía · Rodaje',
    filter: 'live',
    copy: 'Grabé el recorrido de la carne desde la parrilla hasta el plato. Hice el guion con el equipo.',
    views: '46,7',
    comments: 60,
    network: 'TikTok',
    url: 'https://www.tiktok.com/@borregoasadosanantonio/video/7684746166495382791',
    poster: 'asado.jpg',
    preview: 'plato.mp4',
    video: 'plato.mp4'
  }
];
projects.push({name:'Armando Herrera · Reel',video:'reel.mp4',poster:'cepillo.jpg'},
{name:'PuntoPlast · Comercial',video:'catalogo.mp4',poster:'catalogo.jpg',url:'https://www.tiktok.com/@puntoplast.uio/video/7684001490121395464'},
{name:'TibiFrio',type:'Producto con IA',filter:'ai',preview:'zocalo.mp4',copy:'Abrí con un regalo frente al Zócalo. En el auto mostré los dos usos del portavasos térmico con café caliente y frío.',video:'zocalo.mp4',poster:'portavasos.webp',url:'https://www.instagram.com/reel/Dg3PlKYo1wa/'})
projects.push({name:'Calmito',type:'Storytelling con IA',filter:'ai',copy:'Con IA animé a un osito que se esconde detrás de su manta. La reacción del bebé cierra la escena.',views:'21,5',comments:8,network:'Instagram',url:'https://www.instagram.com/reel/DfJIl2fOpkk/',poster:'osito.webp',preview:'osito.mp4',video:'osito.mp4'})
projects.push({name:'Aurelle · Talking Object',type:'Talking Object con IA',filter:'ai',copy:'El cepillo habla: detecta el frizz antes de la foto, se presenta y muestra el resultado. Versión conceptual del mismo producto.',poster:'aurelle-voz.jpg',preview:'aurelle-voz.mp4',video:'aurelle-voz.mp4'},
{name:'TibiFrio · Animación 3D',type:'Animación 3D',filter:'ai',copy:'Expliqué con un corte 3D por qué el café se enfría y la lata se calienta, y cómo el portavasos invierte ese flujo.',poster:'tibi-3d.jpg',preview:'tibi-3d.mp4',video:'tibi-3d.mp4'})
projects.push({name:'¿Por qué se esponja el pelo?',type:'Estilo Zack D. Films',filter:'ai',copy:'Explicador 3D con rayos X: la humedad abre las escamas del pelo y el calor las cierra. Veo 3.1 y Nano Banana, montado con ffmpeg.',poster:'zackd-pelo.jpg',preview:'zackd-pelo.mp4',video:'zackd-pelo.mp4'})
const showcase=[0,8,10,1,7,6,9,2,3]
const $=select,all=selectAll,hero=$('.preview video'),cin=$('#cinema'),film=$('.film video'),zoom=$('#zoom'),cut=$('#cut'),reduce=matchMedia('(prefers-reduced-motion:reduce)')
let playing=null,index=0,paused=reduce.matches,visible=true,hover=null
const time=t=>'00:'+String(Math.floor(t)).padStart(2,'0')+'.'+String(Math.floor(t%1*100)).padStart(2,'0')
function stop(){if(hover){hover.pause();hover.remove();hover=null}}
function sync(){
 if(!paused&&visible&&!document.hidden&&!cin.open&&!zoom.open&&cut.paused&&!hover&&!playing)hero.play().catch(()=>{})
 else hero.pause()
}
function motion(){
 stop();document.body.classList.toggle('paused',paused)
 $('#motion').textContent=paused?'▶':'Ⅱ';$('#motion').setAttribute('aria-label',paused?'Reanudar movimiento':'Pausar movimiento');sync()
}
reduce.onchange=()=>{paused=reduce.matches;motion()}
$('#motion').onclick=()=>{paused=!paused;motion()}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(hero)
document.addEventListener('visibilitychange',()=>{if(document.hidden){cut.pause();stop()}sync()})
function choose(n){
 index=(n+showcase.length)%showcase.length
 const item=projects[showcase[index]]
 if(!hero.src.endsWith(item.preview)){
 hero.poster='img/'+item.poster;hero.src='img/'+item.preview;hero.load()
 if(!paused&&!reduce.matches)hero.animate([{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0)'}],{duration:280,easing:'ease-out'})
 }
 $('#brand').textContent=item.name;$('#kind').textContent=item.type
 $('#metric').textContent=item.views?item.views+' mil vistas':item.type
 $('.preview').setAttribute('aria-label','Reproducir '+item.name)
 all('#tracks button').forEach((el,i)=>el.setAttribute('aria-pressed',index===i))
 sync()
}
hero.ontimeupdate=()=>{$('#time').textContent=time(hero.currentTime);$('#tracks').style.setProperty('--progress',hero.currentTime/hero.duration||0)}
$('#prev').onclick=()=>choose(index-1);$('#next').onclick=()=>choose(index+1)
$('.preview').onclick=()=>play(showcase[index])
function closeInline(){if(!playing)return;playing.v.pause();playing.v.remove();playing.b.classList.remove('on');playing=null;sync()}
function inline(b,x){
 const same=playing&&playing.b===b;closeInline();if(same)return
 stop();cut.pause()
 const v=document.createElement('video');v.className='inline';v.src='img/'+x.video;v.poster='img/'+x.poster;v.controls=true;v.playsInline=true
 v.onclick=e=>e.stopPropagation();b.append(v);b.classList.add('on');playing={b,v};hero.pause();v.play().catch(()=>{})
}
function play(n){
 closeInline()
 stop();cut.pause()
 const item=projects[n]
 $('#title').textContent=item.name+(n===0?' · Original HD':'')
 $('#original').hidden=!item.url;$('#original').href=item.url||'#'
 $('#original').textContent=n===0?'Ver publicación con texto ↗':'Ver publicación ↗'
 film.poster='img/'+item.poster;film.src='img/'+item.video
 cin.showModal();sync();film.play().catch(()=>{})
}
function expand(f,alt){stop();cut.pause();$('#zoom img').src='img/'+f;$('#zoom img').alt=alt;zoom.showModal();sync()}
all('#cinema,#zoom').forEach(d=>{
 $('.close',d).onclick=()=>d.close()
 d.onclick=e=>{if(e.target===d)d.close()}
 d.onclose=()=>{film.pause();film.removeAttribute('src');film.load();sync()}
})
all('[data-play]').forEach(b=>b.onclick=()=>play(+b.dataset.play))
all('[data-image]').forEach(b=>b.onclick=()=>expand(b.dataset.image,$('img',b).alt))
showcase.forEach((id,i)=>{
 const x=projects[id]
 const t=document.createElement('button');t.dataset.n='0'+(i+1);t.innerHTML='<img alt="" src="img/'+x.poster+'">'+x.name;t.setAttribute('aria-label',x.name);t.onclick=()=>choose(i);$('#tracks').append(t)
 const a=document.createElement('article');a.className='case'
 a.innerHTML='<button class="poster" aria-label="Ver '+x.name+'"><img loading="lazy" alt="" src="img/'+x.poster+'"><span>▶</span></button><h3>'+x.name+'</h3><p>'+x.copy+'</p><a href="'+x.url+'" target="_blank" rel="noopener"><b>'+x.views+' mil vistas <span>↗</span></b>'+x.comments+' comentarios · '+x.network+'</a>'
 if(!x.views){if(x.url)$('a',a).innerHTML='<b>Ver reel ↗</b>Instagram';else $('a',a).outerHTML='<span class="concept"><b>Pieza conceptual</b>'+x.type+'</span>'}
 const b=$('button',a);b.onclick=()=>inline(b,x)
 b.onpointerenter=e=>{
  if(e.pointerType!=='mouse'||paused||reduce.matches||cin.open)return
  stop();const v=document.createElement('video');v.muted=true;v.playsInline=true;v.src='img/'+x.preview;v.setAttribute('aria-hidden','true')
  hover=v;b.insertBefore(v,b.lastChild);sync();v.play().catch(()=>{});v.onended=()=>{if(hover===v){stop();sync()}}
 }
 b.onpointerleave=()=>{stop();sync()};$('#work').append(a)
})
all('.filters button').forEach((b,k)=>b.onclick=()=>{
 stop();sync();all('.filters button').forEach(ele=>ele.setAttribute('aria-pressed',b===ele))
 $('#work').classList.toggle('pair',k===2);$('.more').hidden=k===1
 all('.case').forEach((a,i)=>a.hidden=!!k&&projects[showcase[i]].filter!==(k===1?'ai':'live'))
})
choose(0);motion()
const planes=[[0,0,'El regalo'],[3.83,1,'El empaque'],[5.67,2,'El portavasos'],[9.67,5,'Bebida caliente'],[13.33,8,'Bebida fría']]
let current=-1
function update(t){
 const idx=t<2.6?0:t<5.25?1:t<6.8?2:t<10.65?3:4
 if(idx!==current){
 current=idx;const p=planes[idx];$('#base').src='img/base'+p[1]+'.webp';$('#base').alt=p[2]
 all('#chapters button').forEach((b,i)=>b.setAttribute('aria-pressed',idx===i))
 }
 $('#range').value=t;$('#stamp').textContent=time(t)
}
function prime(){if(!cut.hasAttribute('src'))cut.src=cut.dataset.src}
function seek(t){prime();cut.pause();cut.currentTime=t;update(t)}
new IntersectionObserver(([e],ob)=>{if(e.isIntersecting){prime();ob.disconnect()}},{rootMargin:'260px'}).observe(cut)
planes.forEach(([t,id,name])=>{
 const b=document.createElement('button');b.innerHTML='<img alt="" loading="lazy" src="img/base'+id+'.webp"><span>'+t.toFixed(1)+' s</span>';b.setAttribute('aria-label',name);b.title=name;b.onclick=()=>seek(t);$('#chapters').append(b)
})
$('#still').onclick=()=>expand('base'+planes[current][1]+'.webp',planes[current][2])
$('#range').oninput=e=>seek(+e.target.value)
cut.ontimeupdate=()=>update(cut.currentTime)
cut.onplay=cut.onpause=()=>{$('#go').textContent=cut.paused?'▶':'Ⅱ';$('#go').setAttribute('aria-label',cut.paused?'Reproducir comparación':'Pausar comparación');sync()}
$('#go').onclick=()=>{prime();if(cut.paused)cut.play().catch(()=>{});else cut.pause()}
new IntersectionObserver(([e])=>{if(!e.isIntersecting)cut.pause()}).observe(cut)
update(0)
const names={chatgpt:'Dot de ChatGPT',claude:'Claude Duet',gemini:'Gemini',nano:'Nano Banana',flow:'Google Flow',photoshop:'Photoshop',seed:'Seedance',wan:'Wan 3.0',happy:'HappyWan',capcut:'CapCut',premiere:'Premiere',after:'After Effects',code:'VS Code'}
all('[data-tools]').forEach(el=>{el.className='tools';el.innerHTML=el.dataset.tools.split(' ').map((k,j)=>'<span><img loading="lazy" alt="" src="icons/'+k+'.png">'+((el.dataset.names||'').split(',')[j]||names[k])+'</span>').join('')})
const obs=new IntersectionObserver(rows=>rows.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');obs.unobserve(e.target)}}),{threshold:.07})
all('.pad').forEach(s=>obs.observe(s))
$('.cover').onpointermove=e=>{if(e.pointerType==='mouse'&&!reduce.matches&&!paused){$('.art').style.setProperty('--x',12*(e.clientX/innerWidth-.5)+'px');$('.art').style.setProperty('--y',10*(e.clientY/innerHeight-.5)+'px')}}


all('.actions a[href="#proyectos"],.skip,.rail a[href="#proyectos"]').forEach(a=>a.addEventListener('click',()=>$('.filters button').click()))
