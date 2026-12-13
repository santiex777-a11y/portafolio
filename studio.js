const select = (selector, scope = document) => scope.querySelector(selector);
const selectAll = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const projects = [
  {
    name: 'Aurelle Brush',
    id: 'aurelle',
    type: 'UGC con IA',
    filter: 'ai',
    copy: 'Mostré cómo se usa el cepillo en un anuncio dirigido a madres.',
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
    copy: 'De una caja quemada a un trazo que se levanta con calor.',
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
    copy: 'Colaboré en el guion, la cámara y la edición del sketch.',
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
    copy: 'Grabé con el equipo, de la parrilla al plato.',
    views: '46,7',
    comments: 60,
    network: 'TikTok',
    url: 'https://www.tiktok.com/@borregoasadosanantonio/video/7684746166495382791',
    poster: 'asado.jpg',
    preview: 'plato.mp4',
    video: 'plato.mp4'
  }
];

const tibifrio = {
  name: 'TibiFrio · Portavasos',
  url: 'https://www.instagram.com/reel/Dg3PlKYo1wa/',
  poster: 'portavasos.webp',
  video: 'zocalo.mp4'
};

const media = file => 'img/' + file;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const canHover = matchMedia('(any-hover: hover) and (any-pointer: fine)');
const screen = select('.screen');
const screenMedia = select('.screen-media', screen);
const monitorStatus = select('#monitor-status');
const monitorTime = select('#monitor-time');
const hero = select('video', screen);
const tracks = select('.tracks');
const motion = select('#motion');
const modal = select('dialog');
const film = select('.film video');
const gallery = select('#gallery');

let active = 0;
let visible = !('IntersectionObserver' in window);
let paused = reduced.matches;
let returnFocus = null;
let preview = null;
let cut = null;
let introOpen = true;
let introStill;
let introTimer;
let previewTimer;

function motionAllowed() {
  return !paused && !reduced.matches;
}

function clearIntro() {
  introOpen = false;
  clearTimeout(introTimer);
  introStill?.remove();
  introStill = null;
}

function runIntro() {
  if (!introOpen) return;
  introOpen = false;
  const deadline = performance.now() + 550;
  const still = new Image();
  still.alt = '';
  still.className = 'intro-still';
  still.fetchPriority = 'low';
  still.addEventListener('load', () => {
    if (!visible || !motionAllowed() || document.hidden || modal.open ||
        performance.now() > deadline || active !== 0 || introStill !== still) return;
    screenMedia.append(still);
    introTimer = setTimeout(clearIntro, 190);
  }, { once: true });
  introStill = still;
  still.src = media(projects[1].poster);
}

function syncHero() {
  if (visible && motionAllowed() && !modal.open && !document.hidden && !preview) {
    const source = media(projects[active].preview);
    if (hero.getAttribute('src') !== source) hero.src = source;
    runIntro();
    hero.play().catch(() => {});
  } else {
    hero.pause();
  }
}

function stopPreview() {
  clearTimeout(previewTimer);
  if (!preview) return;
  const { button, video } = preview;
  previewObserver?.unobserve(button);
  preview = null;
  button.classList.remove('previewing');
  video.pause();
  video.removeAttribute('src');
  video.load();
  video.remove();
  syncHero();
}

function startPreview(button, project) {
  if (!motionAllowed() || modal.open || document.hidden || preview?.button === button) return;
  stopPreview();

  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.loop = true;
  video.src = media(project.preview);
  video.setAttribute('aria-hidden', 'true');
  video.addEventListener('playing', () => button.classList.add('previewing'), { once: true });
  button.insertBefore(video, button.lastElementChild);
  preview = { button, video };
  previewObserver?.observe(button);
  syncHero();
  video.play().catch(() => {
    if (preview?.video === video) stopPreview();
  });
}

function setMotion() {
  document.body.classList.toggle('paused', !motionAllowed());
  motion.hidden = reduced.matches;
  const label = paused ? 'Reanudar movimiento' : 'Pausar movimiento';
  motion.firstElementChild.textContent = paused ? '▶' : 'Ⅱ';
  motion.setAttribute('aria-label', label);
  motion.title = label;
  if (!motionAllowed()) {
    clearIntro();
    cut?.cancel();
    selectAll('.revealed').forEach(element => element.classList.remove('revealed'));
    stopPreview();
  }
  syncHero();
}

motion.addEventListener('click', () => {
  paused = !paused;
  setMotion();
});
reduced.addEventListener('change', () => {
  paused = reduced.matches;
  setMotion();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    clearIntro();
    stopPreview();
  }
  syncHero();
});

const previewObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting && preview?.button === entry.target) stopPreview();
  })
  : null;

if ('IntersectionObserver' in window) {
  const monitorObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible && introStill) clearIntro();
    syncHero();
  });
  monitorObserver.observe(screen);
}

function timecode(time) {
  const centiseconds = Math.floor(time * 100);
  const minutes = String(Math.floor(centiseconds / 6000)).padStart(2, '0');
  const seconds = String(Math.floor(centiseconds / 100) % 60).padStart(2, '0');
  return minutes + ':' + seconds + '.' + String(centiseconds % 100).padStart(2, '0');
}

function updateProgress() {
  const progress = hero.duration > 0 ? hero.currentTime / hero.duration : 0;
  tracks.style.setProperty('--progress', Number.isFinite(progress) ? progress : 0);
  monitorTime.textContent = timecode(hero.currentTime);
}

function setRecording(recording) {
  monitorStatus.textContent = recording ? 'REC' : 'STBY';
  monitorStatus.parentElement.classList.toggle('recording', recording);
}

hero.addEventListener('timeupdate', updateProgress);
hero.addEventListener('emptied', () => {
  setRecording(false);
  updateProgress();
});
hero.addEventListener('playing', () => setRecording(!hero.paused));
['pause', 'waiting', 'error'].forEach(event => {
  hero.addEventListener(event, () => setRecording(false));
});

function cue(index, pointer = false) {
  const next = (index + projects.length) % projects.length;
  const project = projects[next];
  if (active !== next) {
    clearIntro();
    cut?.cancel();
    hero.removeAttribute('src');
    hero.poster = media(project.poster);
    hero.load();
    setRecording(false);
    if (pointer && motionAllowed() && hero.animate) {
      cut = hero.animate(
        [{ opacity: .55 }, { opacity: 1 }],
        { duration: 150, easing: 'cubic-bezier(.22, 1, .36, 1)' }
      );
    }
  }

  active = next;
  select('#brand').textContent = project.name;
  select('#data').textContent = project.type;
  screen.setAttribute('aria-label', 'Reproducir ' + project.name);
  selectAll('.track', tracks).forEach((track, position) => {
    track.setAttribute('aria-pressed', position === active);
  });
  syncHero();
}

select('#prev').addEventListener('click', event => cue(active - 1, event.detail > 0));
select('#next').addEventListener('click', event => cue(active + 1, event.detail > 0));

let inline = null;
function stopInline() {
  if (!inline) return;
  inline.video.pause();
  inline.video.remove();
  inline.button.classList.remove('playing');
  inline.button.setAttribute('aria-label', inline.label);
  inline = null;
}

function playInline(button, project) {
  if (inline?.button === button) return stopInline();
  stopInline();
  stopPreview();
  const video = document.createElement('video');
  video.className = 'inline-video';
  video.src = media(project.video);
  video.poster = media(project.poster);
  video.controls = true;
  video.playsInline = true;
  video.loop = true;
  video.addEventListener('click', event => event.stopPropagation());
  button.append(video);
  button.classList.add('playing');
  inline = { button, video, label: button.getAttribute('aria-label') };
  button.setAttribute('aria-label', 'Cerrar ' + project.name);
  video.play().catch(() => {});
}

function openVideo(project, trigger) {
  stopInline();
  clearIntro();
  cut?.cancel();
  returnFocus = trigger;
  select('#movie').textContent = project.name;
  const original = select('#original');
  original.href = project.url;
  film.poster = media(project.poster);
  film.src = media(project.video);
  modal.showModal();
  stopPreview();
  syncHero();
  if (!reduced.matches) film.play().catch(() => {});
}

screen.addEventListener('click', () => openVideo(projects[active], screen));
select('#full').addEventListener('click', event => openVideo(tibifrio, event.currentTarget));
select('#close').addEventListener('click', () => modal.close());
modal.addEventListener('click', event => {
  if (event.target === modal) modal.close();
});
modal.addEventListener('close', () => {
  film.pause();
  film.removeAttribute('src');
  film.load();
  returnFocus?.focus({ preventScroll: true });
  returnFocus = null;
  syncHero();
});

projects.forEach((project, index) => {
  const track = document.createElement('button');
  track.type = 'button';
  track.className = 'track';
  track.setAttribute('aria-label', project.name);
  track.innerHTML = '<span class="track-index" aria-hidden="true">0' + (index + 1) +
    '</span><span class="track-name">' + project.name + '</span>';
  track.addEventListener('click', event => cue(index, event.detail > 0));
  tracks.append(track);

  const card = document.createElement('article');
  card.className = 'case chapter';
  card.dataset.filter = project.filter;
  card.dataset.reveal = '';
  card.id = project.id;
  card.setAttribute('aria-labelledby', project.id + '-title');
  const number = String(index + 1).padStart(2, '0');
  const result = '<a class="metric" href="' + project.url + '" target="_blank" rel="noopener">' +
    '<strong>' + project.views + ' mil</strong><span class="views-label">reproducciones ↗</span>' +
    '<span class="comments">' + project.comments + ' comentarios · ' + project.network + '</span></a>';

  card.innerHTML = '<header class="case-copy"><div class="chapter-number" aria-hidden="true">' +
    number + '</div><div class="platform">' + project.type + '</div><div class="reveal-mask">' +
    '<h3 id="' + project.id + '-title" class="reveal-title">' + project.name + '</h3></div>' +
    '<p>' + project.copy + '</p>' + result + '</header>' +
    '<div class="case-media"><button class="clip" type="button" aria-label="Reproducir ' + project.name +
    '"><img src="' + media(project.poster) + '" alt="" loading="lazy" decoding="async">' +
    '<span class="play" aria-hidden="true">▶</span></button></div>';

  const button = select('.clip', card);
  button.addEventListener('click', () => playInline(button, project));
  button.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && canHover.matches && motionAllowed()) {
      previewTimer = setTimeout(() => startPreview(button, project), 180);
    }
  });
  button.addEventListener('pointerleave', () => {
    clearTimeout(previewTimer);
    if (preview?.button === button) stopPreview();
  });

  if (project.id === 'burbudibu') card.append(select('#tienda'));
  gallery.append(card);
});

const filterButtons = selectAll('.filters button');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    stopPreview();
    filterButtons.forEach(control => control.setAttribute('aria-pressed', control === button));
    selectAll('.case', gallery).forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.filter !== filter;
    });
  });
});

const seek = select('#seek');
const sample = select('.compare-frames video');
const caption = select('#compare-note');
const stamp = select('#stamp');
const steps = selectAll('.steps button');
const notes = [
  caption.textContent,
  'Abrí el lazo para revelar el producto antes del cambio de escena.',
  'Mostré cómo encaja el vaso y dónde se ajusta la temperatura.'
];
let currentStep = 0;

function scan() {
  const time = Number(seek.value);
  const step = time === 0 ? 0 : time < 5 ? 1 : 2;
  if (sample.readyState >= 1 && Number.isFinite(sample.duration)) {
    sample.currentTime = Math.min(time, Math.max(0, sample.duration - .04));
  }
  stamp.textContent = timecode(time);
  seek.setAttribute('aria-valuetext', (time === 0 ? 'Imagen base, inicio' : time.toFixed(2) + ' segundos'));
  if (step === currentStep) return;
  currentStep = step;
  caption.textContent = notes[step];
  steps.forEach((button, index) => button.setAttribute('aria-pressed', step === index));
}

function loadSample() {
  if (sample.hasAttribute('src')) return;
  sample.preload = 'metadata';
  sample.src = sample.dataset.src;
}

if ('IntersectionObserver' in window) {
  const sampleObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    sampleObserver.disconnect();
    loadSample();
  }, { rootMargin: '160px' });
  sampleObserver.observe(sample);
}

seek.addEventListener('input', () => {
  loadSample();
  scan();
});
sample.addEventListener('loadedmetadata', () => {
  seek.max = Math.floor(sample.duration * 100) / 100;
  scan();
});
steps.forEach(button => {
  button.addEventListener('click', () => {
    loadSample();
    seek.value = button.dataset.time;
    scan();
  });
});
scan();

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      revealObserver.unobserve(entry.target);
      if (motionAllowed() && !entry.target.matches(':focus-within')) {
        const element = entry.target;
        element.classList.add('revealed');
        setTimeout(() => element.classList.remove('revealed'), 650);
      }
    });
  }, { threshold: .08 });
  selectAll('[data-reveal]').forEach(element => revealObserver.observe(element));
}

cue(0);
setMotion();
