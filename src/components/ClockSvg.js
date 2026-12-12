/**
 * Composant SVG vectoriel du chronomètre / horloge (slide 7 / frame 8 du SWF).
 * Remplace la collection de formes et textes séparés par un cadran net
 * avec trotteuse synchronisée sur la boucle d'animation.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}, text = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (text !== null) node.textContent = text;
  return node;
}

export class ClockSvg {
  constructor() {
    this.root = this.buildSvg();
  }

  buildSvg() {
    const svg = el('svg', {
      id: 'clock-svg',
      class: 'clock-svg',
      viewBox: '-70 -70 140 140',
      role: 'img',
      'aria-label': 'Chronomètre mesurant le temps t',
    });

    // Boîtier et cadran
    svg.append(
      el('circle', { cx: 0, cy: 0, r: 62, class: 'clock-bezel' }),
      el('circle', { cx: 0, cy: 0, r: 54, class: 'clock-face' }),
    );

    // 12 graduations principales
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      const inner = i % 3 === 0 ? 41 : 45;
      svg.append(
        el('line', {
          x1: (Math.sin(a) * inner).toFixed(1),
          y1: (-Math.cos(a) * inner).toFixed(1),
          x2: (Math.sin(a) * 50).toFixed(1),
          y2: (-Math.cos(a) * 50).toFixed(1),
          class: i % 3 === 0 ? 'clock-tick-major' : 'clock-tick',
        }),
      );
    }

    // Chiffres clés
    const labels = [
      { x: 0, y: -29, t: '60' },
      { x: 31, y: 4, t: '15' },
      { x: 0, y: 37, t: '30' },
      { x: -31, y: 4, t: '45' },
    ];
    for (const l of labels) {
      svg.append(el('text', { x: l.x, y: l.y, class: 'clock-num', 'text-anchor': 'middle' }, l.t));
    }

    // Aiguille des secondes (trotteuse)
    this.secondHand = el('line', {
      id: 'clock-second-hand',
      x1: 0,
      y1: 10,
      x2: 0,
      y2: -42,
      class: 'clock-hand',
    });
    svg.append(
      this.secondHand,
      el('circle', { cx: 0, cy: 0, r: 4, class: 'clock-pivot' }),
    );

    return svg;
  }

  /**
   * 1 tour complet toutes les 5 secondes (60 frames à 12 fps dans le SWF).
   */
  render(elapsedSec) {
    const deg = ((elapsedSec % 5) / 5) * 360;
    this.secondHand.setAttribute('transform', `rotate(${deg.toFixed(1)})`);
  }
}
