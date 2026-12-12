/**
 * Scène SVG principale du solide en rotation.
 *
 * Calques nommés (id explicites) et calculés dynamiquement en fonction de θ :
 * - #layer-trajectory : cercle de trajectoire du point A (rayon OA)
 * - #layer-reference  : demi-droite horizontale de référence (θ = 0)
 * - #layer-theta-arc  : arc dynamique de l'angle θ (remplace les 120 SVG du SWF)
 * - #layer-angle-labels : graduations 90°/180°/270° ou π/2, π, 3π/2
 * - #layer-solid      : solide quelconque + repère local + points O, A, B
 * - #layer-radius     : rayon R fléché
 * - #layer-tangent    : droite tangente en A (synchronisée avec θ)
 * - #layer-velocity   : vecteur vitesse V⃗ en A (synchronisé avec θ)
 * - #layer-omega      : flèche courbe ω
 */

import {
  SOLID_OUTLINE_PATH,
  SOLID_POINTS,
  SOLID_AXES,
  RADIUS_OA,
  BASE_ANGLE_A,
} from '../data/solidPath.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}, text = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (text !== null) node.textContent = text;
  return node;
}

export class SolidSceneSvg {
  constructor() {
    this.config = {};
    this.root = this.buildSvg();
  }

  buildSvg() {
    // Repère centré en O(0, 0) avec marges confortables pour la trajectoire,
    // le vecteur vitesse tangent et les repères angulaires.
    const svg = el('svg', {
      id: 'solid-scene-svg',
      class: 'solid-scene-svg',
      viewBox: '-340 -290 680 560',
      role: 'img',
      'aria-label': 'Schéma interactif du solide en rotation autour du point O',
    });

    // Définitions des pointes de flèches vectorielles propres
    const defs = el('defs');
    defs.append(
      this.createMarker('arrow-red', '#dc2626', 8),
      this.createMarker('arrow-red-start', '#dc2626', 7, true),
      this.createMarker('arrow-slate', '#64748b', 7),
    );
    svg.append(defs);

    // 1. Trajectoire circulaire de A
    this.layerTrajectory = el('g', { id: 'layer-trajectory', class: 'svg-layer' });
    this.layerTrajectory.append(
      el('circle', {
        cx: 0,
        cy: 0,
        r: RADIUS_OA.toFixed(1),
        class: 'trajectory-circle',
      }),
    );

    // 2. Demi-droite horizontale de référence (θ = 0)
    this.layerReference = el('g', { id: 'layer-reference', class: 'svg-layer' });
    this.layerReference.append(
      el('line', {
        x1: 0,
        y1: 0,
        x2: 295,
        y2: 0,
        class: 'ref-ray',
      }),
    );

    // 3. Arc dynamique de l'angle θ
    this.layerThetaArc = el('g', { id: 'layer-theta-arc', class: 'svg-layer' });
    this.thetaArcPath = el('path', {
      id: 'theta-arc-path',
      class: 'theta-arc',
      'marker-start': 'url(#arrow-red-start)',
      'marker-end': 'url(#arrow-red)',
    });
    this.thetaLabel = el('text', { x: 245, y: -38, class: 'svg-math-label svg-math-red' }, 'θ');
    this.thetaLiveValue = el('text', { x: 245, y: -14, class: 'svg-angle-readout' }, '0°');
    this.layerThetaArc.append(this.thetaArcPath, this.thetaLabel, this.thetaLiveValue);

    // 4. Repères angulaires (degrés / radians)
    this.layerAngleLabels = el('g', { id: 'layer-angle-labels', class: 'svg-layer' });
    this.labelTop = el('text', { x: 0, y: -242, class: 'svg-unit-marker', 'text-anchor': 'middle' }, '90°');
    this.labelLeft = el('text', { x: -278, y: 6, class: 'svg-unit-marker', 'text-anchor': 'middle' }, '180°');
    this.labelBottom = el('text', { x: 0, y: 248, class: 'svg-unit-marker', 'text-anchor': 'middle' }, '270°');
    this.layerAngleLabels.append(this.labelTop, this.labelLeft, this.labelBottom);

    // 5. Solide quelconque + repère vert + points O, A, B
    this.layerSolid = el('g', { id: 'layer-solid', class: 'svg-layer' });
    const solidFill = el('path', {
      id: 'solid-body',
      d: SOLID_OUTLINE_PATH,
      class: 'solid-body',
    });
    const axisH = el('line', {
      x1: SOLID_AXES.horizontal.x1,
      y1: SOLID_AXES.horizontal.y1,
      x2: SOLID_AXES.horizontal.x2,
      y2: SOLID_AXES.horizontal.y2,
      class: 'solid-axis',
    });
    const axisV = el('line', {
      x1: SOLID_AXES.vertical.x1,
      y1: SOLID_AXES.vertical.y1,
      x2: SOLID_AXES.vertical.x2,
      y2: SOLID_AXES.vertical.y2,
      class: 'solid-axis',
    });

    const pointA = this.createPointMarker('point-A', SOLID_POINTS.A.x, SOLID_POINTS.A.y, 'A', 14, 16);
    const pointB = this.createPointMarker('point-B', SOLID_POINTS.B.x, SOLID_POINTS.B.y, 'B', -24, 14);
    this.layerSolid.append(solidFill, axisH, axisV, pointA, pointB);

    // Centre O fixe au-dessus du solide
    this.layerCenterO = el('g', { id: 'layer-center-O' });
    this.centerRing = el('circle', { cx: 0, cy: 0, r: 10, class: 'center-o-ring' });
    const pointO = this.createPointMarker('point-O', 0, 0, 'O', 14, 22);
    this.layerCenterO.append(this.centerRing, pointO);

    // 6. Rayon R (O -> cercle de trajectoire)
    this.layerRadius = el('g', { id: 'layer-radius', class: 'svg-layer' });
    const rAngle = 0.58; // ~33° en bas à droite, comme sur les frames 28–29
    const rx = Math.cos(rAngle) * RADIUS_OA;
    const ry = Math.sin(rAngle) * RADIUS_OA;
    this.layerRadius.append(
      el('line', {
        x1: 0,
        y1: 0,
        x2: rx.toFixed(1),
        y2: ry.toFixed(1),
        class: 'radius-line',
        'marker-end': 'url(#arrow-slate)',
      }),
      el(
        'text',
        {
          x: (rx * 1.13).toFixed(1),
          y: (ry * 1.13 + 6).toFixed(1),
          class: 'svg-radius-label',
        },
        'R',
      ),
    );

    // 7. Droite tangente verte au point A + repère d'orthogonalité (OA ⊥ tangente)
    this.layerTangent = el('g', { id: 'layer-tangent', class: 'svg-layer' });
    this.radialGuide = el('line', { id: 'radial-guide-oa', class: 'radial-guide' });
    this.rightAngleMark = el('polyline', { id: 'right-angle-mark', class: 'right-angle-mark' });
    this.tangentLine = el('line', { id: 'tangent-line', class: 'tangent-line' });
    this.layerTangent.append(this.radialGuide, this.rightAngleMark, this.tangentLine);

    // 8. Vecteur vitesse V⃗ rouge au point A
    this.layerVelocity = el('g', { id: 'layer-velocity', class: 'svg-layer' });
    this.velocityVector = el('line', {
      id: 'velocity-vector',
      class: 'velocity-vector',
      'marker-end': 'url(#arrow-red)',
    });
    this.velocityAnchor = el('circle', { r: 3.5, class: 'velocity-anchor' });
    this.velocityLabelGroup = el('g', { id: 'velocity-label' });
    this.velocityLabelGroup.append(
      el('text', { x: 0, y: 0, class: 'svg-math-label svg-math-red', 'text-anchor': 'middle' }, 'V'),
      el('line', {
        x1: -10,
        y1: -22,
        x2: 10,
        y2: -22,
        class: 'vec-over-arrow',
        'marker-end': 'url(#arrow-red)',
      }),
    );
    this.layerVelocity.append(this.velocityVector, this.velocityAnchor, this.velocityLabelGroup);

    // 9. Flèche courbe ω (sens anti-horaire, haut droite)
    this.layerOmega = el('g', { id: 'layer-omega', class: 'svg-layer' });
    this.layerOmega.append(
      el('path', {
        d: 'M 248 -142 A 105 105 0 0 0 180 -212',
        class: 'omega-arrow',
        'marker-end': 'url(#arrow-red)',
      }),
      el('text', { x: 254, y: -182, class: 'svg-math-label svg-math-red' }, 'ω'),
    );

    // Ordre d'affichage (z-order) : le solide en arrière-plan, puis les éléments
    // géométriques (trajectoire, repère θ, rayon R, centre O, tangente, V⃗, ω) au-dessus.
    svg.append(
      this.layerSolid,
      this.layerTrajectory,
      this.layerReference,
      this.layerThetaArc,
      this.layerAngleLabels,
      this.layerRadius,
      this.layerCenterO,
      this.layerTangent,
      this.layerVelocity,
      this.layerOmega,
    );

    return svg;
  }

  createMarker(id, color, size, reverse = false) {
    const marker = el('marker', {
      id,
      viewBox: '0 0 10 10',
      refX: reverse ? 2 : 8,
      refY: 5,
      markerWidth: size,
      markerHeight: size,
      orient: 'auto-start-reverse',
    });
    marker.append(
      el('path', {
        d: 'M 1 1.5 L 9 5 L 1 8.5 z',
        fill: color,
      }),
    );
    return marker;
  }

  createPointMarker(id, x, y, label, dx, dy) {
    const g = el('g', { id, transform: `translate(${x}, ${y})` });
    g.append(
      el('line', { x1: -5, y1: -5, x2: 5, y2: 5, class: 'point-cross' }),
      el('line', { x1: -5, y1: 5, x2: 5, y2: -5, class: 'point-cross' }),
      el('text', { x: dx, y: dy, class: 'point-label' }, label),
    );
    return g;
  }

  setConfig(sceneConfig = {}) {
    this.config = sceneConfig;
    const toggle = (node, visible) => node.classList.toggle('is-visible', Boolean(visible));

    toggle(this.layerTrajectory, sceneConfig.showTrajectory);
    toggle(this.layerReference, sceneConfig.showThetaArc);
    toggle(this.layerThetaArc, sceneConfig.showThetaArc);
    toggle(this.layerAngleLabels, Boolean(sceneConfig.angleUnit));
    toggle(this.layerRadius, sceneConfig.showRadiusR);
    toggle(this.layerTangent, sceneConfig.showTangent);
    toggle(this.layerVelocity, sceneConfig.showVelocityVector);
    toggle(this.layerOmega, sceneConfig.showOmegaArrow);

    this.centerRing.classList.toggle('is-highlighted', Boolean(sceneConfig.highlightO));

    if (sceneConfig.angleUnit === 'rad') {
      this.labelTop.textContent = 'π / 2';
      this.labelLeft.textContent = 'π';
      this.labelBottom.textContent = '3π / 2';
    } else {
      this.labelTop.textContent = '90°';
      this.labelLeft.textContent = '180°';
      this.labelBottom.textContent = '270°';
    }
  }

  /**
   * Met à jour la géométrie de tous les calques synchronisés à partir de θ (rad)
   * et du multiplicateur de vitesse courant (pour ajuster la norme de V⃗).
   */
  render(thetaRad, speedMultiplier = 1) {
    const activeTheta = this.config.rotate === false ? 0 : thetaRad;
    const deg = (activeTheta * 180) / Math.PI;

    // 1. Rotation anti-horaire du solide autour de O(0,0)
    this.layerSolid.setAttribute('transform', `rotate(${(-deg).toFixed(2)})`);

    // 2. Arc dynamique θ (de 0 à activeTheta, sens anti-horaire)
    if (this.config.showThetaArc) {
      const arcR = 172;
      const clamped = Math.max(0.05, Math.min(activeTheta, Math.PI * 1.98));
      const endX = arcR * Math.cos(clamped);
      const endY = -arcR * Math.sin(clamped);
      const largeArc = clamped > Math.PI ? 1 : 0;
      const d = `M ${arcR} 0 A ${arcR} ${arcR} 0 ${largeArc} 0 ${endX.toFixed(1)} ${endY.toFixed(1)}`;
      this.thetaArcPath.setAttribute('d', d);

      if (this.config.angleUnit === 'rad') {
        this.thetaLiveValue.textContent = `${activeTheta.toFixed(2)} rad`;
      } else if (this.config.angleUnit === 'deg') {
        this.thetaLiveValue.textContent = `${Math.round(deg)}°`;
      } else {
        this.thetaLiveValue.textContent = `${Math.round(deg)}° · ${activeTheta.toFixed(2)} rad`;
      }
    }

    // 3. Position actuelle du point A et direction tangente anti-horaire
    if (this.config.showTangent || this.config.showVelocityVector) {
      const currentAngleA = BASE_ANGLE_A - activeTheta;
      const ux = Math.cos(currentAngleA); // vecteur unitaire radial (O -> A)
      const uy = Math.sin(currentAngleA);
      const ax = RADIUS_OA * ux;
      const ay = RADIUS_OA * uy;

      // Vecteur unitaire tangent dans le sens anti-horaire (en repère SVG y vers le bas)
      const tx = uy;
      const ty = -ux;

      if (this.config.showTangent) {
        const halfLen = 150;
        this.tangentLine.setAttribute('x1', (ax - tx * halfLen).toFixed(1));
        this.tangentLine.setAttribute('y1', (ay - ty * halfLen).toFixed(1));
        this.tangentLine.setAttribute('x2', (ax + tx * halfLen).toFixed(1));
        this.tangentLine.setAttribute('y2', (ay + ty * halfLen).toFixed(1));

        // Rayon OA discret + petit carré d'angle droit (OA ⊥ tangente)
        this.radialGuide.setAttribute('x1', '0');
        this.radialGuide.setAttribute('y1', '0');
        this.radialGuide.setAttribute('x2', ax.toFixed(1));
        this.radialGuide.setAttribute('y2', ay.toFixed(1));

        const sq = 14;
        const p1x = ax - ux * sq;
        const p1y = ay - uy * sq;
        const p2x = p1x + tx * sq;
        const p2y = p1y + ty * sq;
        const p3x = ax + tx * sq;
        const p3y = ay + ty * sq;
        this.rightAngleMark.setAttribute(
          'points',
          `${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)} ${p3x.toFixed(1)},${p3y.toFixed(1)}`,
        );
      }

      if (this.config.showVelocityVector) {
        // Norme visuelle proportionnelle à ω (bornée pour rester dans le viewBox)
        const vecLen = speedMultiplier <= 0.5 ? 74 : speedMultiplier >= 2 ? 136 : 104;
        const vx = ax + tx * vecLen;
        const vy = ay + ty * vecLen;
        this.velocityAnchor.setAttribute('cx', ax.toFixed(1));
        this.velocityAnchor.setAttribute('cy', ay.toFixed(1));
        this.velocityVector.setAttribute('x1', ax.toFixed(1));
        this.velocityVector.setAttribute('y1', ay.toFixed(1));
        this.velocityVector.setAttribute('x2', vx.toFixed(1));
        this.velocityVector.setAttribute('y2', vy.toFixed(1));

        // Positionne le label V⃗ légèrement à l'extérieur du cercle au milieu du vecteur
        const mx = (ax + vx) / 2 + ux * 28;
        const my = (ay + vy) / 2 + uy * 28;
        this.velocityLabelGroup.setAttribute(
          'transform',
          `translate(${mx.toFixed(1)}, ${my.toFixed(1)})`,
        );
      }
    }
  }
}
