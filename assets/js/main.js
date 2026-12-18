(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const TEL = '+37060165013';
  const MAIL = 'auto.garbanius@gmail.com';
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Ar servisas dabar dirba (Lietuvos laiku): I–V 8–18 */
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Vilnius', weekday: 'short', hour: '2-digit', hourCycle: 'h23'
  }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const weekend = p.weekday === 'Sat' || p.weekday === 'Sun';
  const open = !weekend && +p.hour >= 8 && +p.hour < 18;
  const next = !weekend && +p.hour < 8 ? 'šiandien' : (weekend && p.weekday === 'Sat') || (p.weekday === 'Fri') ? 'pirmadienį' : 'rytoj';
  $$('.js-open').forEach(e => e.textContent = open ? 'Dabar dirbam, iki 18:00' : `Dabar uždaryta, dirbsim ${next} nuo 8:00`);

  /* Skambutis: telefone skambina iš karto, kompiuteryje atidaro langą su numeriu ir QR kodu */
  const dlg = $('#call');
  const desktop = matchMedia('(hover: hover) and (pointer: fine)');
  let lenis;
  $$('.js-call').forEach(a => a.addEventListener('click', e => {
    if (!desktop.matches || !dlg.showModal) return;
    e.preventDefault();
    dlg.showModal();
    lenis && lenis.stop();
  }));
  dlg.addEventListener('click', e => e.target === dlg && dlg.close());
  dlg.addEventListener('close', () => lenis && lenis.start());
  $('.js-copy').addEventListener('click', async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(TEL); b.textContent = 'Nukopijuota'; }
    catch { b.textContent = TEL; }
    setTimeout(() => b.textContent = 'Kopijuoti numerį', 2500);
  });

  /* Užklausa per SMS arba el. paštą, be serverio */
  $('#uzklausa').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = encodeURIComponent(`Sveiki, automobilis: ${f.get('auto')}. Problema: ${f.get('beda')}`);
    location.href = e.submitter && e.submitter.value === 'mail'
      ? `mailto:${MAIL}?subject=${encodeURIComponent('Užklausa iš svetainės: ' + f.get('auto'))}&body=${body}`
      : `sms:${TEL}?body=${body}`;
  });

  /* Paslaugų nuotrauka keičiasi pagal atidarytą eilutę */
  const box = $('.services-photo');
  const rows = $$('.services-list details');
  const show = name => {
    let img = $(`img[src$="/${name}.webp"]`, box);
    if (!img) {
      img = new Image();
      img.alt = '';
      img.src = `assets/img/${name}.webp`;
      box.append(img);
      img.offsetWidth; // kad suveiktų perėjimas
    }
    box.append(img);
    img.offsetWidth;
    const old = $$('img.on', box).filter(i => i !== img);
    img.classList.add('on');
    setTimeout(() => old.forEach(i => i !== box.lastElementChild && i.classList.remove('on')), calm ? 0 : 600);
  };
  rows.forEach(d => d.addEventListener('toggle', () => {
    if (!d.open) return;
    rows.forEach(o => o !== d && (o.open = false)); // senesnėms naršyklėms be details[name]
    show(d.dataset.img);
  }));

  /* Reels'ai: video failas kraunamas tik paspaudus */
  $$('.rail article').forEach(a => {
    const id = a.dataset.video;
    const b = document.createElement('button');
    b.className = 'vid';
    b.type = 'button';
    b.setAttribute('aria-label', 'Paleisti vaizdo įrašą: ' + $('h3', a).textContent);
    b.innerHTML = `<img src="assets/img/${id}-poster.webp" alt="" width="540" height="960" loading="lazy"><i><svg aria-hidden="true"><use href="#i-play"/></svg></i>`;
    b.addEventListener('click', () => {
      const w = document.createElement('div');
      w.className = 'vid';
      const v = document.createElement('video');
      Object.assign(v, { src: `assets/video/${id}.mp4`, poster: `assets/img/${id}-poster.webp`, controls: true, playsInline: true, autoplay: true });
      v.addEventListener('play', () => $$('.rail video').forEach(o => o !== v && o.pause()));
      w.append(v);
      b.replaceWith(w);
      v.focus();
    });
    a.prepend(b);
  });

  /* Stendo video sukasi tik kai matomas */
  const auto = $('.js-auto');
  if (calm) auto.controls = true;
  else new IntersectionObserver(([e]) => e.isIntersecting ? auto.play().catch(() => {}) : auto.pause(), { threshold: .25 }).observe(auto);

  /* Antraštė ir mobili skambučio juosta */
  const onScroll = () => {
    $('.top').classList.toggle('solid', scrollY > 30);
    $('.callbar').classList.toggle('on', scrollY > innerHeight * .6);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Judesys: GSAP + ScrollTrigger + Lenis */
  if (calm || !window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis) {
    lenis = new Lenis({ anchors: { offset: -80 } });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .from('h1 .line > span', { yPercent: 110, duration: .9, stagger: .07 })
    .from('.danila', { yPercent: 14, duration: 1.1 }, .1)
    .from('.curls circle', { scale: 0, duration: .9, stagger: { each: .035, from: 'center' }, ease: 'back.out(1.7)' }, .15)
    .from('.curls path', { opacity: 0, duration: .4 }, .9);

  // garbanos lėtai „kvėpuoja“
  gsap.to('.curls g:first-child circle', { scale: 1.06, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: { each: .3, from: 'random' }, delay: 1.8 });
  gsap.to('.curls', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // video kortelės atvažiuoja iš šono, kartą
  gsap.from('.rail article', { x: 160, duration: 1, ease: 'power3.out', stagger: .06, scrollTrigger: { trigger: '.rail', start: 'top 85%' } });
})();
