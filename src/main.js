/**
 * Point d'entrée principal de l'application swf-transformer
 * Cours : Mouvement de rotation (reconstruit depuis swf-export/1_translation_base_cours/)
 */

import { COURSE_META, SLIDES_ROTATION } from './data/slidesRotation.js';
import { AnimationLoop } from './core/AnimationLoop.js';
import { SlideEngine } from './core/SlideEngine.js';
import { NavigationBar } from './components/NavigationBar.js';
import { SolidSceneSvg } from './components/SolidSceneSvg.js';
import { ClockSvg } from './components/ClockSvg.js';
import { ComparisonView } from './components/ComparisonView.js';

const titleEl = document.getElementById('course-title');
const sectionEl = document.getElementById('slide-section');
const viewportEl = document.getElementById('stage-viewport');
const captionEl = document.getElementById('stage-caption');
const navMountEl = document.getElementById('nav-mount');

titleEl.textContent = COURSE_META.title;

const engine = new SlideEngine(SLIDES_ROTATION, 0);
const loop = new AnimationLoop({ rotationPeriodSec: 10 });

const solidScene = new SolidSceneSvg();
const clockSvg = new ClockSvg();
const comparisonView = new ComparisonView();

const navBar = new NavigationBar({
  onPrev: () => engine.prev(),
  onNext: () => engine.next(),
  onTogglePlay: () => loop.toggle(),
  onCycleSpeed: () => loop.cycleSpeed(),
  onSeek: (idx) => engine.goTo(idx),
});
navMountEl.append(navBar.root);

// Éléments réutilisables pour le layout 'scene'
const sceneStageEl = document.createElement('div');
sceneStageEl.className = 'scene-stage';
sceneStageEl.append(solidScene.root);

const telemetryEl = document.createElement('div');
telemetryEl.className = 'scene-overlay overlay-telemetry';
telemetryEl.hidden = true;

const clockOverlayEl = document.createElement('div');
clockOverlayEl.className = 'scene-overlay overlay-clock';
clockOverlayEl.append(clockSvg.root);

const formulaLeftEl = document.createElement('div');
formulaLeftEl.className = 'scene-overlay overlay-formula-left formula-card';
formulaLeftEl.innerHTML = '<span class="math">ω = θ / t</span>';

const unitsRightEl = document.createElement('div');
unitsRightEl.className = 'scene-overlay overlay-units-right formula-card';
unitsRightEl.innerHTML =
  '<div><span class="math">ω</span> : <span class="unit">rad/s</span></div>' +
  '<div><span class="math">N</span> : <span class="unit">tr/min</span></div>';

sceneStageEl.append(telemetryEl, clockOverlayEl, formulaLeftEl, unitsRightEl);

// Vue Titre (slide 1)
const titleViewEl = document.createElement('div');
titleViewEl.className = 'title-slide';
titleViewEl.innerHTML = `
  <span class="title-kicker">Cours interactif de mécanique</span>
  <h2 class="title-heading">${COURSE_META.title}</h2>
  <p class="title-subtitle">${COURSE_META.subtitle}</p>
  <div class="title-hint">Appuyez sur <strong>Suivant</strong> ou la touche <strong>→</strong> pour commencer</div>
`;

// Vue Synthèse finale (slide 28)
const summaryViewEl = document.createElement('div');
summaryViewEl.className = 'summary-layout';
const summaryCenterSlot = document.createElement('div');
summaryCenterSlot.className = 'summary-center';

const summaryLeft = document.createElement('div');
summaryLeft.className = 'summary-side';
summaryLeft.innerHTML = `
  <div class="summary-card summary-card-accent">
    <div><span class="math">V = ω · R</span></div>
    <div id="summary-live-v" class="summary-live-value">0,63 × 0,50 = 0,31 m/s</div>
  </div>
  <div class="summary-card"><strong>V</strong> d’un point<br /><span class="math" style="color:var(--accent-red)">≠</span><br /><strong>V</strong> d’un solide</div>
  <div class="summary-card">Vitesse <strong>angulaire</strong> (<span class="math">ω</span>)</div>
`;
const summaryLiveVEl = summaryLeft.querySelector('#summary-live-v');

const summaryRight = document.createElement('div');
summaryRight.className = 'summary-side';
summaryRight.innerHTML = `
  <div class="summary-card summary-card-accent"><span class="math">ω = θ / t</span></div>
  <div class="summary-card">
    <span class="math">ω</span> : <span class="unit">rad/s</span><br />
    <span class="math">N</span> : <span class="unit">tr/min</span>
  </div>
  <div class="summary-card">Vitesse <strong>linéaire</strong> (<span class="math">V</span>)</div>
`;

const summaryRule = document.createElement('div');
summaryRule.className = 'summary-rule';
summaryRule.textContent =
  'La vitesse d’un point est TOUJOURS tangente à la trajectoire !';

summaryViewEl.append(summaryLeft, summaryCenterSlot, summaryRight, summaryRule);

let activeLayout = null;
let activeSlide = null;

function fmtFr(value, digits = 2) {
  return value.toFixed(digits).replace('.', ',');
}

function updateTelemetry(slide, animState) {
  if (!slide) return;

  if (slide.layout === 'summary') {
    summaryLiveVEl.textContent =
      `${fmtFr(animState.omega)} × ${fmtFr(animState.radiusM)} = ${fmtFr(animState.velocity)} m/s`;
    return;
  }

  if (slide.layout !== 'scene') {
    telemetryEl.hidden = true;
    return;
  }

  const sc = slide.scene || {};
  const ex = slide.extras || {};

  if (sc.showRadiusR && sc.showVelocityVector) {
    telemetryEl.hidden = false;
    telemetryEl.innerHTML =
      `<span class="tele-item"><strong>ω</strong> = ${fmtFr(animState.omega)} rad/s</span>` +
      `<span class="tele-sep">·</span>` +
      `<span class="tele-item"><strong>R</strong> = ${fmtFr(animState.radiusM)} m</span>` +
      `<span class="tele-sep">·</span>` +
      `<span class="tele-item tele-highlight"><strong>V = ω·R</strong> = ${fmtFr(animState.velocity)} m/s</span>`;
  } else if (ex.showOmegaFormula) {
    telemetryEl.hidden = false;
    telemetryEl.innerHTML =
      `<span class="tele-item"><strong>θ</strong> = ${fmtFr(animState.theta)} rad</span>` +
      `<span class="tele-sep">·</span>` +
      `<span class="tele-item tele-highlight"><strong>ω</strong> = ${fmtFr(animState.omega)} rad/s</span>` +
      `<span class="tele-sep">·</span>` +
      `<span class="tele-item"><strong>N</strong> = ${fmtFr(animState.rpm, 1)} tr/min</span>`;
  } else if (sc.showThetaArc) {
    telemetryEl.hidden = false;
    if (sc.angleUnit === 'deg') {
      telemetryEl.innerHTML = `<span class="tele-item tele-highlight"><strong>θ</strong> = ${Math.round(animState.thetaDeg)}°</span>`;
    } else if (sc.angleUnit === 'rad') {
      telemetryEl.innerHTML = `<span class="tele-item tele-highlight"><strong>θ</strong> = ${fmtFr(animState.theta)} rad</span>`;
    } else {
      telemetryEl.innerHTML =
        `<span class="tele-item tele-highlight"><strong>θ</strong> = ${Math.round(animState.thetaDeg)}°</span>` +
        `<span class="tele-sep">·</span>` +
        `<span class="tele-item">${fmtFr(animState.theta)} rad</span>`;
    }
  } else {
    telemetryEl.hidden = true;
  }
}

function renderSlide(state) {
  const { slide } = state;
  activeLayout = slide.layout;
  activeSlide = slide;
  sectionEl.textContent = slide.section;
  navBar.updateSlide(state);

  // Légende HTML sémantique
  if (slide.captionHtml) {
    captionEl.hidden = false;
    captionEl.innerHTML = slide.captionHtml;
    captionEl.classList.toggle('is-highlight', slide.captionStyle === 'highlight');
  } else {
    captionEl.hidden = true;
    captionEl.innerHTML = '';
    captionEl.classList.remove('is-highlight');
  }

  // Montage du bon layout dans le viewport
  viewportEl.replaceChildren();

  if (slide.layout === 'title') {
    viewportEl.append(titleViewEl);
  } else if (slide.layout === 'scene') {
    if (solidScene.root.parentNode !== sceneStageEl) {
      sceneStageEl.prepend(solidScene.root);
    }
    solidScene.setConfig(slide.scene);
    if (slide.scene?.resetAngle) {
      loop.resetAngle();
    }
    clockOverlayEl.hidden = !slide.extras?.showClock;
    formulaLeftEl.hidden = !slide.extras?.showOmegaFormula;
    unitsRightEl.hidden = !slide.extras?.showUnitsCard;
    viewportEl.append(sceneStageEl);
    const animState = loop.getState();
    solidScene.render(animState.theta, animState.speedMultiplier);
    updateTelemetry(slide, animState);
  } else if (slide.layout === 'distinction' || slide.layout === 'comparison') {
    comparisonView.configure(slide.layout, slide.extras);
    viewportEl.append(comparisonView.root);
    comparisonView.render(loop.getState());
  } else if (slide.layout === 'summary') {
    solidScene.setConfig(slide.scene);
    summaryCenterSlot.replaceChildren(solidScene.root);
    viewportEl.append(summaryViewEl);
    const animState = loop.getState();
    solidScene.render(animState.theta, animState.speedMultiplier);
    updateTelemetry(slide, animState);
  }
}

// Abonnements réactifs
engine.subscribe(renderSlide);

loop.subscribe((animState) => {
  navBar.updatePlaying(animState.playing);
  navBar.updateSpeed(animState.speedMultiplier);

  if (activeLayout === 'scene' || activeLayout === 'summary') {
    solidScene.render(animState.theta, animState.speedMultiplier);
    updateTelemetry(activeSlide, animState);
    if (!clockOverlayEl.hidden) {
      clockSvg.render(animState.elapsedSec);
    }
  } else if (activeLayout === 'distinction' || activeLayout === 'comparison') {
    comparisonView.render(animState);
  }
});

// Navigation clavier moderne (Flèches + Espace pour Lecture/Pause + S pour vitesse)
window.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') {
    event.preventDefault();
    engine.next();
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault();
    engine.prev();
  } else if (event.key === ' ') {
    event.preventDefault();
    loop.toggle();
  } else if (event.key.toLowerCase() === 's') {
    event.preventDefault();
    loop.cycleSpeed();
  }
});

loop.start();
