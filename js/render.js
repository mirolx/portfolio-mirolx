/* Builds the project grid (index.html) and the detail page (project.html) from PROJECTS.
   Runs before main.js, which then applies the saved language to every [data-ko] element. */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pair = v => Array.isArray(v) ? v : [v, v];

// applyLang() writes data-ko/data-en as HTML, so attribute values are escaped twice
const t = (tag, value, attrs = '') => {
  const [ko, en] = pair(value);
  return `<${tag} ${attrs} data-ko="${esc(esc(ko))}" data-en="${esc(esc(en))}">${esc(ko)}</${tag}>`;
};

const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8.5 7H17v8.5"/></svg>';
const PICTURE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="3"/><circle cx="8.5" cy="10" r="1.6"/><path d="m4 17.5 5-4.5 3.5 3 3.5-3.5 4.5 4"/></svg>';
const placeholder = label => `<span class="img-empty">${PICTURE}${t('span', label)}</span>`;
const projectUrl = p => `project.html?id=${encodeURIComponent(p.id)}`;

/* ---------- Grid ---------- */
const cardVisual = p => `
  <span class="work-card-visual${p.cover.logo ? ' is-logo' : ''}">
    ${p.cover.src
      ? `<picture>${p.cover.narrow ? `<source media="(max-width: 1000px)" srcset="${esc(p.cover.narrow)}">` : ''}<img src="${esc(p.cover.src)}" alt="" loading="lazy"${p.cover.scale ? ` style="--logo-scale:${p.cover.scale}"` : ''}></picture>`
      : placeholder(['이미지 준비 중', 'Image coming soon'])}
  </span>`;

// Small cards, and any project without a cover, have no picture: role and period fill the bottom instead
const isText = p => p.size === 'small' || !p.cover;
const smallMeta = p => {
  const items = [...(p.role || []), ...(p.timeline || [])].map(pair);
  return t('span', [0, 1].map(lang => items.map(i => i[lang]).join(' · ')), 'class="work-card-meta"');
};

const grid = document.getElementById('workGrid');
if (grid) {
  grid.innerHTML = PROJECTS.map(p => `
    <a class="work-card is-${p.size}${isText(p) ? ' is-text' : ''} reveal" href="${projectUrl(p)}">
      <div class="work-card-head">
        <div class="work-card-text">
          ${t('h3', p.title)}
          ${t('span', p.summary, 'class="work-card-sub"')}
        </div>
        <span class="work-card-arrow">${ARROW}</span>
      </div>
      ${isText(p) ? smallMeta(p) : cardVisual(p)}
    </a>`).join('');
}

/* ---------- Detail ---------- */
const detail = document.getElementById('projectDetail');
if (detail) {
  const index = PROJECTS.findIndex(p => p.id === new URLSearchParams(location.search).get('id'));
  const p = PROJECTS[index];

  if (!p) {
    detail.innerHTML = `
      <div class="case-head">
        ${t('h1', ['프로젝트를 찾을 수 없어요', 'Project not found'])}
        <p class="case-sub"><a href="index.html#projects">${t('span', ['전체 프로젝트 보기', 'See all projects'])}</a></p>
      </div>`;
  } else {
    document.title = `${pair(p.title)[0]} — 이승윤 / Erin Lee`;

    const fact = (label, items) => items?.length
      ? `<div class="case-fact">${t('h2', label)}<ul>${items.map(i => t('li', i)).join('')}</ul></div>` : '';
    const text = (label, paras) => paras?.length
      ? `<section class="case-text">${t('h2', label)}${paras.map(x => t('p', x)).join('')}</section>` : '';
    const neighbour = (q, label, cls) =>
      `<a class="case-next ${cls}" href="${projectUrl(q)}">${t('span', label, 'class="case-next-label"')}${t('strong', q.title)}</a>`;
    const n = PROJECTS.length;

    detail.innerHTML = `
      <article class="case">
        <header class="case-head">
          ${t('h1', p.title)}
          ${t('p', p.summary, 'class="case-sub"')}
        </header>

        <div class="case-body">
          <aside class="case-facts">
            ${fact(['역할', 'Role'], p.role)}
            ${fact(['소속', 'Organisation'], p.org)}
            ${fact(['도구', 'Tools'], p.tools)}
            ${fact(['기간', 'Timeline'], p.timeline)}
          </aside>
          <div class="case-story">
            ${text(['배경', 'Context'], p.context)}
            ${text(['과정', 'Process'], p.process)}
            ${text(['결과', 'Result'], p.result)}
            ${p.link ? `<a class="btn" href="${esc(p.link.url)}" target="_blank" rel="noopener noreferrer">${t('span', p.link.label)}${ARROW}</a>` : ''}
          </div>
        </div>
      </article>

      ${p.images?.length ? `
      <div class="case-gallery">
        ${p.images.map(i => `
          <figure class="case-shot${i.wide ? ' is-wide' : ''}">
            ${i.src
              ? `<img src="${esc(i.src)}" alt="${esc(pair(i.caption)[0])}" loading="lazy">${t('figcaption', i.caption)}`
              : placeholder(i.caption)}
          </figure>`).join('')}
      </div>` : ''}

      <nav class="case-nav" aria-label="다른 프로젝트">
        ${neighbour(PROJECTS[(index - 1 + n) % n], ['이전', 'Previous'], 'is-prev')}
        ${neighbour(PROJECTS[(index + 1) % n], ['다음', 'Next'], 'is-next')}
      </nav>`;
  }
}
