/* Native, dependency-free interactions. No wheel hijacking or CDN dependencies. */
(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const body = document.body;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const mobile = matchMedia('(max-width: 880px)');
  const hero = $('#top');
  const header = $('#portfolioHeader');
  const menu = $('#sectionMenuButton');
  const directory = $('.profile-directory', header);
  const compactNav = matchMedia('(max-width: 72rem)');
  const progress = $('#readingProgress');
  const navLinks = [$('.portfolio-brand', header), ...$$('.section-nav a', header)];
  const sections = navLinks.map(link => $(link.hash)).filter(Boolean);
  let scrollFrame = 0;
  let active = null;
  let sectionTops = [];

  function setMenu(open) {
    header.toggleAttribute('data-menu-open', open);
    menu.setAttribute('aria-expanded', String(open));
    if (!open) directory.open = false;
  }

  header.setAttribute('data-interactive', '');
  menu.addEventListener('click', () => setMenu(!header.hasAttribute('data-menu-open')));
  compactNav.addEventListener('change', () => setMenu(false));
  document.addEventListener('pointerdown', event => {
    if (!header.contains(event.target)) setMenu(false);
    else if (!directory.contains(event.target)) directory.open = false;
  });
  header.addEventListener('focusout', event => {
    if (!event.relatedTarget || !header.contains(event.relatedTarget)) setMenu(false);
    else if (!directory.contains(event.relatedTarget)) directory.open = false;
  });
  header.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (directory.open) {
      directory.open = false;
      directory.querySelector('summary').focus();
    } else if (header.hasAttribute('data-menu-open')) {
      setMenu(false);
      menu.focus();
    }
  });

  function setActive(link) {
    if (active === link) return;
    if (active) active.removeAttribute('aria-current');
    if (link) link.setAttribute('aria-current', 'location');
    active = link;
  }

  $$('a[href^="#"]').forEach(link => link.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = $(link.hash);
    if (!target) return;
    event.preventDefault();
    const fromOpenMenu = header.hasAttribute('data-menu-open');
    setMenu(false);
    history.pushState(null, '', link.hash);
    target.scrollIntoView({behavior: reduced.matches ? 'instant' : 'smooth', block: 'start'});
    if (event.detail === 0 || fromOpenMenu) {
      target.setAttribute('tabindex', '-1');
      target.focus({preventScroll:true});
      target.addEventListener('blur', () => target.removeAttribute('tabindex'), {once:true});
    }
  }));
  function measure() {
    sectionTops = sections
      .map(section => ({section, top: section.getBoundingClientRect().top + scrollY}))
      .sort((first, second) => first.top - second.top);
    updateScroll();
  }
  function updateScroll() {
    scrollFrame = 0;
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.width = (max > 0 ? Math.min(y / max * 100, 100) : 0) + '%';
    body.classList.toggle('reading', y > hero.offsetHeight - innerHeight * .35);
    const readingLine = y + header.offsetHeight + Math.min(120, innerHeight * .16);
    let current = sections[0];
    for (const item of sectionTops) if (item.top <= readingLine) current = item.section;
    if (y > 0 && y >= max - 1) current = sections.at(-1);
    setActive(navLinks.find(item => item.hash === '#' + current.id));
    if (!reduced.matches && !mobile.matches && y < hero.offsetHeight) {
      $('.intro-copy').style.transform = `translateY(${-y * .085}px)`;
      $('.intro-copy').style.opacity = String(Math.max(.1, 1 - y / hero.offsetHeight * .9));
    }
  }
  addEventListener('scroll', () => { if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll); }, {passive:true});
  addEventListener('resize', measure, {passive:true});
  addEventListener('load', measure);
  addEventListener('hashchange', updateScroll);
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe($('.content'));
  const reveals = $$('.content section, .publication, .timeline-item, .news li');
  function setMotion() {
    body.classList.toggle('motion-on', !reduced.matches);
    if (reduced.matches) {
      $('.intro-copy').style.transform = '';
      $('.intro-copy').style.opacity = '';
      reveals.forEach(item => item.classList.add('is-visible'));
    }
  }
  setMotion(); reduced.addEventListener('change', setMotion);
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
    }), {threshold: .04, rootMargin:'0px 0px -22px 0px'});
    reveals.forEach((item, i) => {
      item.classList.add('reveal-item');
      item.style.setProperty('--reveal-delay', item.matches('section') ? '0ms' : Math.min(i % 3 * 55, 110) + 'ms');
      revealObserver.observe(item);
    });
  }
  const filters = $$('.filter');
  const publications = $$('.publication');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => { item.classList.toggle('active', item === button); item.setAttribute('aria-pressed', String(item === button)); });
    publications.forEach(item => {
      item.hidden = button.dataset.filter !== 'all' && item.dataset.status !== button.dataset.filter;
      if (!item.hidden) {
        item.classList.add('is-visible');
        if (!reduced.matches) item.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}], {duration:420,easing:'cubic-bezier(.22,1,.36,1)'});
      }
    });
    measure();
  }));
  $('#year').textContent = new Date().getFullYear();
  measure();
  // Keep the native cursor, adding only an unobtrusive, inert follower.
  const orb = document.createElement('div'); orb.className = 'cursor-orb'; orb.setAttribute('aria-hidden','true'); body.append(orb);
  let x=-100,y=-100,tx=-100,ty=-100,frame=0;
  function follow() {
    frame=0;
    if (reduced.matches || !fine.matches || document.hidden) { orb.classList.remove('visible'); return; }
    x+=(tx-x)*.19; y+=(ty-y)*.19;
    orb.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
    if (Math.abs(tx-x)+Math.abs(ty-y)>.15) frame=requestAnimationFrame(follow);
  }
  document.addEventListener('pointermove', event => {
    if (!fine.matches || reduced.matches || event.pointerType==='touch') return;
    tx=event.clientX;ty=event.clientY;
    orb.classList.add('visible');orb.classList.toggle('focus',Boolean(event.target.closest('a,button')));
    if(!frame)frame=requestAnimationFrame(follow);
  },{passive:true});
  document.addEventListener('pointerleave',()=>orb.classList.remove('visible'));
  document.addEventListener('pointerdown',()=>orb.classList.add('pressed'),{passive:true});
  document.addEventListener('pointerup',()=>orb.classList.remove('pressed'),{passive:true});
  addEventListener('blur',()=>orb.classList.remove('visible'));
  $$('.magnetic').forEach(button => {
    button.addEventListener('pointermove',event=>{
      if(reduced.matches||!fine.matches)return;
      const r=button.getBoundingClientRect();
      button.style.transform=`translate(${(event.clientX-r.left-r.width/2)*.075}px,${(event.clientY-r.top-r.height/2)*.1}px)`;
    });
    button.addEventListener('pointerleave',()=>button.style.transform='');
  });
})();
