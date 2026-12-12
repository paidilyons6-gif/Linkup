{
  const year = document.getElementById('yr');
  if (year) year.textContent = new Date().getFullYear();

  const nav = document.getElementById('nav');
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  if (nav && toggle && links) {
    const setMenu = open => {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => {
      const open = !nav.classList.contains('open');
      setMenu(open);
      if (open) links.querySelector('a')?.focus({ preventScroll: true });
    });
    links.addEventListener('click', event => {
      if (event.target.closest('a')) setMenu(false);
    });
    addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !nav.classList.contains('open')) return;
      setMenu(false);
      toggle.focus();
    });
    document.addEventListener('click', event => {
      if (!nav.contains(event.target)) setMenu(false);
    });
    nav.addEventListener('focusout', event => {
      if (event.relatedTarget && !nav.contains(event.relatedTarget)) setMenu(false);
    });
    const onScroll = () => nav.classList.toggle('stuck', scrollY > 8);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
  }

  const showcase = document.getElementById('showcase');
  if (showcase) {
    const frame = document.getElementById('showcase-frame');
    const fullScreen = document.getElementById('showcase-link');
    const buttons = [...showcase.querySelectorAll('button[data-demo]')];
    const titles = {quiz: 'Guided quiz demo', hub: 'Creator hub demo', race: 'Motorsport hub demo'};
    buttons.forEach(button => button.addEventListener('click', () => {
      const mode = button.dataset.demo;
      if (showcase.dataset.demo === mode) return;
      const params = new URLSearchParams({demo: '1', mode});
      fullScreen.href = '/page.html?' + params;
      params.set('embed', '1');
      frame.title = titles[mode];
      frame.src = '/page.html?' + params;
      showcase.dataset.demo = mode;
      buttons.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
    }));
  }

  const guide = document.getElementById('plan-guide');
  if (guide) {
    const buttons = [...guide.querySelectorAll('button')];
    const tiers = [...document.querySelectorAll('#pricing .tier')];
    const reasons = [
      'Launch includes multiple social accounts, booking links and custom themes.',
      'Guide adds a quiz, welcome video and tap insights.',
      'Scale adds email signup, list export and broadcasts.',
    ];
    guide.hidden = false;
    buttons.forEach((button, index) => button.addEventListener('click', () => {
      const active = button.getAttribute('aria-pressed') !== 'true';
      buttons.forEach((option, i) => option.setAttribute('aria-pressed', String(active && i === index)));
      tiers.forEach((tier, i) => tier.classList.toggle('recommended', active && i === index));
      document.getElementById('plan-answer').textContent = active ? reasons[index] : '';
    }));
  }

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.remove('pending-reveal');
        observer.unobserve(target);
      });
    });
    document.querySelectorAll('.reveal').forEach(element => {
      if (element.getBoundingClientRect().top < innerHeight) return;
      element.classList.add('pending-reveal');
      observer.observe(element);
    });
  }
}
