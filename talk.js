// Beamer-like footline: author | title | venue + frame number (appendix frames are numbered A1, A2…)
const FOOT_A = 'M. Acher (INSA Rennes · IRISA · Inria)';
const FOOT_B = 'Coding Agents and Software Variability';
const FOOT_C = 'EnhanceR Symposium · 30 Nov. 2026';

function addFootlines() {
  const slides = Reveal.getSlides();
  const backupStart = slides.findIndex(s => s.classList.contains('backup-start'));
  const nMain = backupStart >= 0 ? backupStart : slides.length;
  slides.forEach((s, i) => {
    if (s.classList.contains('titlepage') || s.querySelector(':scope > .footline')) return;
    const num = i < nMain ? `${i + 1} / ${nMain}` : (i === backupStart ? 'Appendix' : `A${i - backupStart}`);
    const f = document.createElement('div');
    f.className = 'footline';
    f.innerHTML = `<span class="fl-a">${FOOT_A}</span><span class="fl-b">${FOOT_B}</span>` +
                  `<span class="fl-c"><span>${FOOT_C}</span><span>${num}</span></span>`;
    s.appendChild(f);
  });
}

// Final variant (final.html, <html class="final">): no reference lines; the body of each content frame is zoomed to fill
// the frame, text and figures together: the largest zoom (between FIT_MIN and FIT_MAX) that fits the height and makes
// nothing overflow sideways (code, tables) more than it already did
const FINAL = document.documentElement.classList.contains('final');
const FIT_MIN = 0.85, FIT_MAX = 1.35;

function fitSlides() {
  Reveal.getSlides().forEach(sec => {
    const title = sec.querySelector(':scope > h2:first-child');
    if (!title || sec.matches('.titlepage, .question-slide, .section-slide, .closing') || sec.querySelector(':scope > .fitwrap')) return;
    const wrap = document.createElement('div'), box = document.createElement('div');
    wrap.className = 'fitwrap';
    box.className = 'fitbox';
    wrap.appendChild(box);
    [...sec.children].filter(el => el !== title && !el.matches('aside.notes, .footline, .ref, .pubs')).forEach(el => box.appendChild(el));
    title.after(wrap);
    const display = sec.style.display;    // reveal hides far-away slides (display: none): show them while measuring
    if (getComputedStyle(sec).display === 'none') sec.style.display = 'flex';
    const cs = getComputedStyle(sec);
    const avail = sec.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const blocks = [box, ...box.querySelectorAll('*')].filter(el => !el.closest('svg') && el.clientWidth > 0);
    const over = () => blocks.map(el => el.scrollWidth - el.clientWidth);
    box.style.zoom = 1;
    const over1 = over();
    const fits = z => { box.style.zoom = z; return wrap.offsetHeight <= avail && over().every((o, i) => o <= Math.max(over1[i], 0) + 2); };
    let lo = FIT_MIN, hi = +sec.dataset.fitMax || FIT_MAX;     // <!-- .slide: data-fit-max="1.1" -->: a lower cap
    if (fits(hi)) lo = hi;
    else for (let i = 0; i < 10; i++) { const z = (lo + hi) / 2; if (fits(z)) lo = z; else hi = z; }
    box.style.zoom = lo.toFixed(3);
    sec.style.display = display;
  });
}

const imagesLoaded = () => Promise.all([...document.querySelectorAll('.reveal .slides img')].map(img =>
  img.complete ? null : new Promise(r => { img.onload = img.onerror = r; })));

// Inline the SVG diagrams (img[data-inline]) so that they use the page fonts (Latin Modern).
// SVG groups with class="fragment" become reveal fragments (animations): once every SVG is inlined,
// reveal is re-synced so that they animate.
function inlineSvgs() {
  const jobs = [...document.querySelectorAll('.reveal img[data-inline]')].map(img =>
    fetch(img.getAttribute('src')).then(r => r.text()).then(txt => {
      const box = document.createElement('div');
      box.innerHTML = txt;
      const svg = box.querySelector('svg');
      if (!svg) return;
      svg.classList.add('inline-svg');
      if (img.className) img.className.split(' ').forEach(c => c && svg.classList.add(c));
      if (img.getAttribute('style')) svg.setAttribute('style', img.getAttribute('style'));
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', img.alt || '');
      // data-static: show the figure in its final state, without steps (e.g., an overview of figures animated elsewhere)
      if (img.hasAttribute('data-static')) svg.querySelectorAll('.fragment').forEach(g => g.classList.remove('fragment'));
      img.replaceWith(svg);
    }).catch(() => { /* file:// or offline: keep the <img> */ }));
  // (in the PDF export, talk.css shows these fragments in their final state)
  Promise.all(jobs).then(() => FINAL && Promise.all([document.fonts.ready, imagesLoaded()])).then(() => {
    if (/print-pdf/.test(window.location.search)) {
      // reveal lays out the print pages (.pdf-page) on its own schedule: wait for them, then expand the steps
      const done = () => {
        if (FINAL) fitSlides();
        if (/steps/.test(window.location.search)) expandStepsForPrint();
        window.__printReady = true;
      };
      const wait = () => document.querySelector('.reveal .slides .pdf-page') ? setTimeout(done, 300) : setTimeout(wait, 100);
      wait();
      return;
    }
    // reveal numbered the HTML fragments before the SVGs were inlined, so they would play before the SVG steps:
    // on slides with an inlined, animated SVG, renumber every fragment in document order (data-with-prev: same step)
    document.querySelectorAll('.reveal .slides section').forEach(sec => {
      if (!sec.querySelector('svg.inline-svg .fragment')) return;
      const frags = [...sec.querySelectorAll('.fragment')];
      stepKeys(frags).forEach((k, i) => frags[i].setAttribute('data-fragment-index', k));
    });
    if (FINAL) fitSlides();
    Reveal.sync();
  });
}

// Steps of fragments in document order: a fragment with data-with-prev shows with the previous one
function stepKeys(frags) {
  let k = -1;
  return frags.map(f => f.hasAttribute('data-with-prev') && k >= 0 ? k : ++k);
}

// PDF with animations (?print-pdf&steps): one page per step, as when presenting. Steps follow the live order: on slides
// with an animated SVG, every fragment in document order (see stepKeys); elsewhere, by data-fragment-index (fragments sharing an index
// appear together), then the others in document order. The original page stays last, with every step shown.
function expandStepsForPrint() {
  document.documentElement.classList.add('print-steps');
  const pages = [...document.querySelectorAll('.reveal .slides .pdf-page')];
  pages.forEach(page => {
    const frags = [...page.querySelectorAll('section .fragment')];
    if (!frags.length) return;
    const bySvg = !!page.querySelector('svg.inline-svg .fragment');
    const explicit = frags.map(f => f.hasAttribute('data-fragment-index') ? +f.getAttribute('data-fragment-index') : null);
    const top = Math.max(-1, ...explicit.filter(v => v !== null));
    const key = bySvg ? stepKeys(frags) : frags.map((f, i) => explicit[i] === null ? top + 1 + i : explicit[i]);
    const steps = [...new Set(key)].sort((a, b) => a - b);
    const show = (root, upto) => {
      [...root.querySelectorAll('section .fragment')].forEach((f, i) => {
        const s = steps.indexOf(key[i]);
        f.classList.toggle('visible', s < upto);
        f.classList.toggle('current-fragment', s === upto - 1);
      });
    };
    for (let k = 0; k < steps.length; k++) {
      const copy = page.cloneNode(true);
      show(copy, k);
      page.parentNode.insertBefore(copy, page);
    }
    show(page, steps.length);
  });
}

// In Markdown, a trailing <!-- .element: class="fragment" --> attaches to the last element before it: in a bullet
// with bold or code inside, that is the last <strong>, not the bullet. Move such fragments up to their <li>/<p>.
function liftInlineFragments() {
  const inline = new Set(['STRONG', 'B', 'EM', 'I', 'CODE', 'A', 'SPAN', 'SMALL', 'SUB', 'SUP']);
  document.querySelectorAll('.reveal .slides li > .fragment, .reveal .slides p > .fragment').forEach(el => {
    const parent = el.parentElement;
    if (!inline.has(el.tagName) || el.nextElementSibling || parent.classList.contains('fragment')) return;
    el.classList.remove('fragment');
    parent.classList.add('fragment');
    ['data-fragment-index', 'data-with-prev'].forEach(a => {
      if (!el.hasAttribute(a)) return;
      parent.setAttribute(a, el.getAttribute(a));
      el.removeAttribute(a);
    });
  });
  Reveal.sync();
}

Reveal.initialize({
  hash: true,
  slideNumber: false,
  controls: false,
  progress: false,
  center: false,
  display: 'flex',
  transition: 'none',
  width: 1280,
  height: 720,
  margin: 0,
  pdfSeparateFragments: false,
  plugins: [ RevealMarkdown, RevealHighlight, RevealNotes, RevealZoom ]
}).then(() => { liftInlineFragments(); addFootlines(); inlineSvgs(); });
