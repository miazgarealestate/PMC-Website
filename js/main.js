// PM Contracting — shared site behavior (mobile nav)
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.nav');
  const links = document.querySelector('.nav .links');
  const header = nav?.closest('header');
  if (!nav || !links || !header) return;

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'menu-toggle';
  toggle.setAttribute('aria-label', 'Toggle menu');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'mobile-menu');
  toggle.innerHTML = '&#9776;';
  const cta = nav.querySelector('.nav-cta');
  nav.insertBefore(toggle, cta);

  const panel = document.createElement('nav');
  panel.id = 'mobile-menu';
  panel.className = 'mobile-panel';
  panel.setAttribute('aria-label', 'Mobile navigation');
  panel.innerHTML = links.innerHTML;
  if (cta) {
    const panelCta = document.createElement('a');
    panelCta.href = cta.getAttribute('href');
    panelCta.textContent = cta.textContent;
    panelCta.className = 'panel-cta';
    panel.appendChild(panelCta);
  }
  header.appendChild(panel);

  const style = document.createElement('style');
  style.textContent = `
    .mobile-panel{
      display:none; position:absolute; top:100%; left:0; right:0;
      background:rgba(13,12,11,0.98);
      border-bottom:1px solid var(--line-strong);
      flex-direction:column; padding:10px 20px 24px;
      max-height:calc(100vh - 80px); max-height:calc(100dvh - 80px);
      overflow-y:auto;
    }
    @media (max-width:1100px){.mobile-panel.open{display:flex;}}
    .mobile-panel a.panel-cta{color:var(--bronze-bright); border-bottom:none;}
    .mobile-panel a{
      font-family:var(--mono); font-size:0.85rem; letter-spacing:0.05em;
      text-transform:uppercase; color:var(--stone); padding:14px 0;
      border-bottom:1px solid var(--line);
    }
    .mobile-panel a.active{color:var(--bronze-bright);}
  `;
  document.head.appendChild(style);

  const setOpen = (open) => {
    panel.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setOpen(!panel.classList.contains('open')));
  panel.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && panel.classList.contains('open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia('(max-width: 1100px)').addEventListener('change', (event) => {
    if (!event.matches) setOpen(false);
  });
});
