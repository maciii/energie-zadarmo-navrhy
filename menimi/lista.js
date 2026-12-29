// Společná lišta návrhů: číslo, předchozí/další a zpět na seznam.
(() => {
  if (window.top !== window.self) return;
  const me = document.currentScript, n = +me.dataset.n, base = new URL('.', me.src).href;
  const navrhy = [["Horizont", "horizont/"], ["Čtyři panely", "ctyri-panely/"], ["Den s elektrárnou", "den-s-elektrarnou/"], ["Světlý čistý", "navrh-1-svetly/"], ["Fotografie realizací", "navrh-2-foto/"], ["Tmavší prémiový", "navrh-3-tmavy/"], ["Architektonický", "../navrh-1-architektonicky.html"], ["Tmavý high-tech", "../navrh-2-technologicky.html"], ["Sluneční editorial", "../navrh-3-editorial.html"], ["Editorial prémiový", "editorial-premiovy/"], ["Odvážný tech", "odvazny-tech/"], ["Švýcarský bento", "svycarsky-bento/"]];
  const adr = i => new URL(navrhy[(i + 12 - 1) % 12][1], base).href;
  const host = document.createElement('div'), s = host.attachShadow({mode: 'open'});
  s.innerHTML = `<style>
    nav{position:fixed;left:50%;bottom:max(12px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483000;display:flex;align-items:center;gap:2px;padding:5px;max-width:calc(100vw - 20px);box-sizing:border-box;border-radius:12px;background:#1d1d1d;color:#fff;font:500 15px/1.2 system-ui,sans-serif;box-shadow:0 6px 28px rgba(0,0,0,.35),0 0 0 1px rgba(255,255,255,.18)}
    a{display:flex;align-items:center;justify-content:center;min-height:44px;min-width:44px;box-sizing:border-box;padding:0 10px;border-radius:8px;color:#fff;text-decoration:none;white-space:nowrap}
    a:hover{background:#3a3a3a}a:focus-visible{outline:3px solid #f39423}
    .vse{background:#f39423;color:#171717;font-weight:600;padding:0 14px}.vse:hover{background:#ffab45}
    b{padding:0 6px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
    @media(max-width:560px){i{display:none}}i{font-style:normal}
    @media print{nav{display:none}}
  </style><nav aria-label="Přepínání návrhů"><a class="vse" href="${base}">Všechny<i>&nbsp;návrhy</i></a>
  <a href="${adr(n - 1)}" aria-label="Předchozí návrh"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></a>
  <b>${n} z 12<i> – ${navrhy[n - 1][0]}</i></b>
  <a href="${adr(n + 1)}" aria-label="Další návrh"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></a></nav>`;
  document.body.append(host);
  document.body.style.paddingBottom = '76px';
})();
