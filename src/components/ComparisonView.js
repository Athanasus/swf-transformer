/**
 * Composant gérant les vues pédagogiques sans scène centrale unique :
 * 1. Distinction « Vitesse de rotation ≠ Vitesse de translation » (slides 12–15)
 * 2. Comparaison « Solide ou point ? » et tableau à 3 colonnes animées (slides 16–20)
 */

import { SOLID_OUTLINE_PATH, SOLID_POINTS, SOLID_AXES } from '../data/solidPath.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs = {}, text = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (text !== null) node.textContent = text;
  return node;
}

function createMiniSolidGroup(id) {
  const g = svgEl('g', { id });
  g.append(
    svgEl('path', { d: SOLID_OUTLINE_PATH, class: 'solid-body solid-body-sm' }),
    svgEl('line', {
      x1: SOLID_AXES.horizontal.x1,
      y1: 0,
      x2: SOLID_AXES.horizontal.x2,
      y2: 0,
      class: 'solid-axis',
    }),
    svgEl('line', {
      x1: 0,
      y1: SOLID_AXES.vertical.y1,
      x2: 0,
      y2: SOLID_AXES.vertical.y2,
      class: 'solid-axis',
    }),
    svgEl('circle', { cx: 0, cy: 0, r: 5, class: 'mini-point-dot' }),
    svgEl('circle', { cx: SOLID_POINTS.A.x, cy: SOLID_POINTS.A.y, r: 5, class: 'mini-point-dot' }),
    svgEl('text', { x: SOLID_POINTS.A.x + 14, y: SOLID_POINTS.A.y + 16, class: 'mini-point-label' }, 'A'),
    svgEl('text', { x: 12, y: 22, class: 'mini-point-label' }, 'O'),
  );
  return g;
}

export class ComparisonView {
  constructor() {
    this.mode = null;
    this.root = document.createElement('div');
    this.root.className = 'comparison-root';
    this.buildViews();
  }

  buildViews() {
    // --- Vue A : Distinction (slides 12–15) ---
    this.distinctionEl = document.createElement('div');
    this.distinctionEl.className = 'distinction-view';
    this.distinctionEl.innerHTML = `
      <div class="distinction-banner">
        <span class="distinction-pill">Vitesse de rotation</span>
        <span class="distinction-neq" aria-label="différent de">≠</span>
        <span class="distinction-pill">Vitesse de translation</span>
      </div>
      <div class="distinction-cards">
        <div class="distinction-card" id="distinction-angular">
          <div class="distinction-anim-label" id="anim-label-angular">
            Vitesse<br />angulaire
          </div>
          <span class="distinction-sub">Mouvement de rotation (<span class="math">ω</span>)</span>
        </div>
        <div class="distinction-card" id="distinction-linear">
          <div class="distinction-anim-label" id="anim-label-linear">
            Vitesse<br />linéaire
          </div>
          <span class="distinction-sub">Mouvement de translation (<span class="math">V</span>)</span>
        </div>
      </div>
    `;
    this.distinctionAngularCard = this.distinctionEl.querySelector('#distinction-angular');
    this.distinctionLinearCard = this.distinctionEl.querySelector('#distinction-linear');
    this.animLabelAngular = this.distinctionEl.querySelector('#anim-label-angular');
    this.animLabelLinear = this.distinctionEl.querySelector('#anim-label-linear');

    // --- Vue B : Intro Solide vs Point (slide 16) ---
    this.introEl = document.createElement('div');
    this.introEl.className = 'comparison-intro';

    const leftBox = document.createElement('div');
    leftBox.className = 'intro-entity-card';
    const leftSvg = svgEl('svg', { viewBox: '-260 -230 520 380', class: 'mini-svg' });
    leftSvg.append(createMiniSolidGroup('intro-solid'));
    const leftCap = document.createElement('div');
    leftCap.className = 'entity-badge';
    leftCap.textContent = 'Un solide';
    leftBox.append(leftSvg, leftCap);

    const rightBox = document.createElement('div');
    rightBox.className = 'intro-entity-card';
    const rightSvg = svgEl('svg', { viewBox: '-120 -120 240 240', class: 'mini-svg mini-svg-point' });
    rightSvg.append(
      svgEl('line', { x1: -12, y1: -12, x2: 12, y2: 12, class: 'point-cross-lg' }),
      svgEl('line', { x1: -12, y1: 12, x2: 12, y2: -12, class: 'point-cross-lg' }),
      svgEl('text', { x: 24, y: -12, class: 'point-label-lg' }, 'A'),
    );
    const rightCap = document.createElement('div');
    rightCap.className = 'entity-badge';
    rightCap.textContent = 'Un point';
    rightBox.append(rightSvg, rightCap);

    this.introEl.append(leftBox, rightBox);

    // --- Vue C : Tableau 3 colonnes animées (slides 17–20) ---
    this.columnsEl = document.createElement('div');
    this.columnsEl.className = 'comparison-columns';

    // Colonne 1 : Solide en rotation (viewBox carré centré pour éviter tout rognage à 360°)
    this.col1 = this.createColumn(
      'col-solid-rotation',
      'Vitesse angulaire d’un <strong>solide</strong>',
      '<span class="col-note">(vitesse linéaire V = 0)</span>',
    );
    const col1Svg = svgEl('svg', { viewBox: '-260 -260 520 520', class: 'col-svg' });
    this.col1Solid = createMiniSolidGroup('col1-solid-rot');
    col1Svg.append(
      this.col1Solid,
      svgEl('path', { d: 'M 200 -150 A 105 105 0 0 0 116 -222', class: 'omega-arrow-sm' }),
      svgEl('polyline', { points: '134,-232 112,-223 128,-205', class: 'col-vel-head' }),
      svgEl('text', { x: 204, y: -188, class: 'svg-math-label svg-math-red' }, 'ω'),
    );
    this.col1.prepend(col1Svg);

    // Colonne 2 : Solide en translation verticale
    this.col2 = this.createColumn(
      'col-solid-translation',
      'Vitesse linéaire d’un <strong>solide</strong>',
      '<span class="col-note">(vitesse angulaire ω = 0)</span>',
    );
    const col2Svg = svgEl('svg', { viewBox: '-270 -260 540 460', class: 'col-svg' });
    this.col2Solid = createMiniSolidGroup('col2-solid-trans');
    col2Svg.append(
      this.col2Solid,
      svgEl('line', { x1: 215, y1: 110, x2: 215, y2: -130, class: 'col-vel-arrow' }),
      svgEl('polyline', { points: '200,-105 215,-135 230,-105', class: 'col-vel-head' }),
      svgEl('text', { x: 242, y: -60, class: 'svg-math-label svg-math-red' }, 'V'),
    );
    this.col2.prepend(col2Svg);

    // Colonne 3 : Point A en translation verticale
    this.col3 = this.createColumn(
      'col-point-translation',
      'Vitesse linéaire d’un <strong>point</strong>',
      '<span class="col-note col-note-crossed">(vitesse angulaire ω = 0)</span>',
    );
    const col3Svg = svgEl('svg', { viewBox: '-160 -200 320 360', class: 'col-svg' });
    this.col3Point = svgEl('g', { id: 'col3-point-trans' });
    this.col3Point.append(
      svgEl('line', { x1: -10, y1: -10, x2: 10, y2: 10, class: 'point-cross-lg' }),
      svgEl('line', { x1: -10, y1: 10, x2: 10, y2: -10, class: 'point-cross-lg' }),
      svgEl('text', { x: 20, y: -12, class: 'point-label-lg' }, 'A'),
    );
    col3Svg.append(
      this.col3Point,
      svgEl('line', { x1: 88, y1: 85, x2: 88, y2: -105, class: 'col-vel-arrow' }),
      svgEl('polyline', { points: '76,-85 88,-110 100,-85', class: 'col-vel-head' }),
      svgEl('text', { x: 112, y: -45, class: 'svg-math-label svg-math-red' }, 'V'),
    );
    this.col3.prepend(col3Svg);

    this.columnsEl.append(this.col1, this.col2, this.col3);
    this.root.append(this.distinctionEl, this.introEl, this.columnsEl);
  }

  createColumn(id, titleHtml, noteHtml) {
    const col = document.createElement('div');
    col.id = id;
    col.className = 'comparison-col';
    const meta = document.createElement('div');
    meta.className = 'comparison-col-meta';
    meta.innerHTML = `<p class="col-title">${titleHtml}</p>${noteHtml}`;
    col.append(meta);
    return col;
  }

  configure(layout, extras = {}) {
    this.mode = layout === 'distinction' ? 'distinction' : extras.mode || 'columns';

    this.distinctionEl.hidden = this.mode !== 'distinction';
    this.introEl.hidden = this.mode !== 'intro';
    this.columnsEl.hidden = this.mode !== 'columns';

    if (this.mode === 'distinction') {
      const stage = extras.stage || 1;
      this.distinctionAngularCard.classList.toggle('is-visible', stage >= 2);
      this.distinctionLinearCard.classList.toggle('is-visible', stage >= 3);
    }

    if (this.mode === 'columns') {
      const n = extras.visibleColumns || 1;
      this.col1.classList.toggle('is-visible', n >= 1);
      this.col2.classList.toggle('is-visible', n >= 2);
      this.col3.classList.toggle('is-visible', n >= 3);
    }
  }

  render({ thetaDeg, elapsedSec }) {
    // Oscillation harmonique (période ~3.3 s, 40 frames à 12 fps dans le SWF)
    const phase = (elapsedSec * 2 * Math.PI) / 3.3;

    if (this.mode === 'distinction') {
      const rot = Math.sin(phase) * 18;
      const shiftX = Math.sin(phase) * 26;
      this.animLabelAngular.style.transform = `rotate(${rot.toFixed(1)}deg)`;
      this.animLabelLinear.style.transform = `translateX(${shiftX.toFixed(1)}px)`;
    }

    if (this.mode === 'columns') {
      this.col1Solid.setAttribute('transform', `rotate(${(-thetaDeg).toFixed(1)})`);
      const dySolid = Math.sin(phase) * 58;
      const dyPoint = Math.sin(phase) * 50;
      this.col2Solid.setAttribute('transform', `translate(-24, ${dySolid.toFixed(1)}) scale(0.76)`);
      this.col3Point.setAttribute('transform', `translate(-30, ${dyPoint.toFixed(1)})`);
    }
  }
}
