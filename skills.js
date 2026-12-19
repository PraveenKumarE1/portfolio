// Uses the six groups from content.js. Icons are decorative and use currentColor.
(() => {
  const icons = {
    'Programming Languages': ['gold', 'M7 7 2 12l5 5M17 7l5 5-5 5M14 3l-4 18'],
    'Domains': ['sky', 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM16 8l-2 6-6 2 2-6Z'],
    'Core Areas': ['purple', 'M12 5a3.5 3.5 0 0 0-7 1 4 4 0 0 0-1 7 4 4 0 0 0 1 6 3.6 3.6 0 0 0 7-1ZM12 5a3.5 3.5 0 0 1 7 1 4 4 0 0 1 1 7 4 4 0 0 1-1 6 3.6 3.6 0 0 1-7-1M5 6q3 0 3 3m11-3q-3 0-3 3M8 14q0 3-3 5m11-5q0 3 3 5'],
    'Database': ['green', 'M3 6a9 3.5 0 1 0 18 0A9 3.5 0 1 0 3 6M3 6v12a9 3.5 0 0 0 18 0V6M3 12a9 3.5 0 0 0 18 0'],
    'Frameworks': ['aqua', 'atom'],
    'Tools': ['purple', 'M4 3l4 1 1 4-2 2-4-1-1-4 3 3 2-2ZM9 9l12 12M14 9l5-5 2 2-5 5M11 14l-7 7-2-2 7-7'],
    'Python': ['gold', 'M3 4h18v16H3zM7 9l3 3-3 3m6 0h4'],
    'Java': ['orange','M3 8h14v6a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5ZM17 9h2a3 3 0 0 1 0 6h-2M2 22h17M7 2v3m5-3v3'],
    'HTML': ['orange','M3 2h18l-2 18-7 2-7-2ZM16 7H8l.5 5h7l-.4 4-3.1 1-3-1-.2-1.5'],
    'SQL': ['sky','M3 4h18v16H3ZM3 9h18M9 9v11m6-11v11'],
    'Artificial Intelligence': ['sky', 'M11 4q1 7 8 8-7 1-8 8-1-7-8-8 7-1 8-8ZM19 1v6m-3-3h6m-3 13v5m-2.5-2.5h5'],
    'Data Science': ['purple','M3 20v-6m4 6V3m5 17V7m5 13V10m4 10v-5'],
    'Full-Stack Web Development': ['aqua', 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2q-9 10 0 20 9-10 0-20Z'],
    'AI': ['purple', 'M4 7h16v13H4zM12 7V3M10 3h4M1 12v3m22-3v3M9 12v2m6-2v2'],
    'ML': ['sky', 'Core Areas'],
    'Data Analysis': ['gold','M10 3a9 9 0 1 0 11 11H10ZM14 2v8h8a9 9 0 0 0-8-8Z'],
    'MongoDB': ['green','M4 22Q5 13 13 8M5 17C2 6 11 3 21 3c0 12-5 17-16 14Z'],
    'MySQL': ['sky','Database'],
    'Node.js': ['lime','M12 1 2.5 6.5v11L12 23l9.5-5.5v-11ZM8.5 15V9l7 6V9'],
    'React.js': ['sky','atom'],
    'VS Code': ['sky','M2 4h20v16H2ZM8 10l-2 2 2 2m8-4 2 2-2 2M13 8l-2 8'],
    'Colab': ['gold','M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM10 8l6 4-6 4Z'],
    'GitHub': ['white','M9 22v-3c-4 1-4-2-6-2.5M15 22v-4c0-1-.3-1.7-1-2 4-.5 7-2 7-7 0-1.4-.5-2.6-1.6-3.6.4-1.2.4-2.6-.1-3.6-1.5 0-3.3.9-4.3 1.6a14 14 0 0 0-6 0C8 3.1 6.2 2.2 4.7 2.2c-.5 1-.5 2.4-.1 3.6A5 5 0 0 0 3 9c0 5 3 6.5 7 7-.7.4-1 1.4-1 3'],
    'AWS': ['orange','M7 19h11a4.5 4.5 0 1 0 0-9 7 7 0 0 0-13.5-1A5.1 5.1 0 0 0 7 19Z'],
    'Claude': ['purple','M12 2q1 9 10 10-9 1-10 10Q11 13 2 12 11 11 12 2Z']
  };
  function glyph(label) {
    const [color, key] = icons[label] || ['sky','M3 12h18'];
    const body = key === 'atom'
      ? '<circle cx="12" cy="12" r="1.7" fill="currentColor"/>' + [0,60,120].map(a =>
        '<ellipse cx="12" cy="12" rx="11" ry="4.3" transform="rotate('+a+' 12 12)"/>').join('')
      : '<path d="'+(icons[key]?.[1] || key)+'"/>';
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" class="'+color+'">'+body+'</svg>';
  }
  const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  // An incoming anchor can be resolved before fonts or the story above finish
  // laying out. Align the final element, including after a client remount.
  let incoming = location.hash === '#skills';
  function alignSkills() {
    if (!incoming || location.hash !== '#skills') return;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (incoming && location.hash === '#skills') {
        document.getElementById('skills')?.scrollIntoView({behavior:'instant'});
      }
    }));
  }
  if (incoming) {
    const cancel = () => { incoming = false; };
    for (const evt of ['wheel','touchstart','pointerdown','keydown','hashchange']) {
      window.addEventListener(evt,cancel,{once:true,passive:true});
    }
    window.addEventListener('load',()=>{alignSkills();document.fonts.ready.then(alignSkills)}, {once:true});
    window.addEventListener('intro:ready', alignSkills, {once:true});
  }
  class PortfolioSkills extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) {
        this.refresh();
        return;
      }
      const root = this.attachShadow({mode:'open'});
      root.innerHTML = `
        <style>
          :host { display:block; scroll-margin-top:6.25rem; font:inherit; }
          * { box-sizing:border-box }
          .list {
            --gold:#f6c936; --orange:#ffa25e; --green:#43d58a; --lime:#a7d64e;
            --purple:#b19afb; --sky:#52c1fc; --aqua:#3bd8df; --white:currentColor;
            --divider:#ffffff14; --edge:#ffffff29; --pill:#05091552;
            --pad:clamp(1rem,3.4vw,2.5rem);
            color:#f4f6fc; background:radial-gradient(ellipse at 95% 98%,#20153e55,transparent 62%),
              linear-gradient(140deg,#0c1018,#09141c 47%,#0b1020);
            border:1px solid #37637b; border-radius:clamp(1.2rem,2.6vw,2.1rem);
            box-shadow:0 0 22px #188ad00d; overflow:hidden;
          }
          :host([light]) .list {
            --gold:#986900; --orange:#b84b08; --green:#117647; --lime:#518317;
            --purple:#6c48b7; --sky:#006ba1; --aqua:#00767e;
            --divider:#23355718; --edge:#20345129; --pill:#ffffffa6;
            color:#1b2332; border-color:#a6c0d0; background:linear-gradient(140deg,#fff,#f3f9fc 55%,#f4f2fc);
          }
          header,.row { padding-inline:var(--pad); }
          header { display:flex; align-items:center; justify-content:space-between; gap:.35rem .8rem;
            padding-block:clamp(.85rem,1.65vw,1.4rem); flex-wrap:wrap; }
          h3,h4,ul { margin:0; padding:0; }
          h3 { font-size:clamp(.93rem,1.65vw,1.45rem); letter-spacing:-.025em; font-weight:700; }
          header span { color:var(--purple); font:500 clamp(.68rem,1vw,.88rem)/1.5 ui-monospace,monospace; }
          .row { border-top:1px solid var(--divider); display:grid; align-items:center;
            grid-template-columns:minmax(14rem,26%) 1fr; gap:1rem;
            padding-block:clamp(1rem,1.7vw,1.55rem); }
          .row:nth-of-type(odd) { background:linear-gradient(110deg,#8199be0b,#b0d7fa05); }
          h4 { display:flex; align-items:center; gap:.68em; font-size:clamp(.91rem,1.3vw,1.1rem);
            line-height:1.3; font-weight:650; letter-spacing:-.015em; }
          ul { list-style:none; display:flex; gap:.55rem; flex-wrap:wrap; min-width:0; }
          li { display:inline-flex; align-items:center; max-width:100%; gap:.55em;
            padding:.49em .96em; border:1px solid var(--edge); border-radius:2rem;
            line-height:1.26; font-size:clamp(.83rem,1.1vw,1rem); font-weight:450;
            background:var(--pill); overflow-wrap:anywhere; }
          svg { width:1.05em; height:1.05em; flex:none; fill:none; stroke:currentColor;
            stroke-linecap:round; stroke-linejoin:round; stroke-width:1.75; }
          h4 svg { width:1.17em; height:1.17em; stroke-width:1.9; }
          .gold{color:var(--gold)} .sky{color:var(--sky)} .aqua{color:var(--aqua)}
          .green{color:var(--green)} .lime{color:var(--lime)} .purple{color:var(--purple)} .orange{color:var(--orange)}
          @media(max-width:850px) {
            .row { grid-template-columns:minmax(0,1fr); gap:.8rem; }
            li { font-size:clamp(.765rem,2.95vw,.91rem); padding:.4em .82em; }
            ul { gap:.42rem; }
          }
          @media(max-width:480px) {
            .list { --pad:clamp(.8rem,4.25vw,1.25rem); }
            .row { padding-block:.95rem; }
            h3,h4 { font-size:.865rem; }
            header span { font-size:.655rem; }
            li { padding:.39em .75em; gap:.42em; }
          }
          @media(max-width:400px) {
            .row:first-of-type li,.row:last-of-type li {font-size:clamp(.72rem,3.1vw,.76rem);padding-inline:.63em;gap:.32em}
            ul {gap:.36rem}
          }
          @media(forced-colors:active) { li,.row,.list {border-color:CanvasText} }
        </style>
        <div class="list">
          <header><h3>Complete Skills List</h3><span>All ${SKILLS.length} Categories</span></header>
          ${SKILLS.map(group => `<div class="row">
            <h4>${glyph(group.title)}${escape(group.title)}</h4>
            <ul role="list" aria-label="${escape(group.title)}">${group.items.map(item =>
              `<li>${glyph(item)}${escape(item)}</li>`).join('')}</ul>
          </div>`).join('')}
        </div>`;
      const theme = () => this.toggleAttribute('light', document.documentElement.dataset.mode !== 'dark');
      this.observer = new MutationObserver(theme);
      this.position = new IntersectionObserver(([entry]) => {
        this.toggleAttribute('in-view',entry.isIntersecting);
      });
      this.refresh = () => {
        theme();
        this.observer.observe(document.documentElement, {attributes:true, attributeFilter:['data-mode']});
        this.position.observe(this);
        alignSkills();
      };
      this.refresh();
    }
    disconnectedCallback() { this.observer?.disconnect(); this.position?.disconnect(); }
  }
  customElements.define('portfolio-skills', PortfolioSkills);
})();
