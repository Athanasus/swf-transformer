/**
 * Définition déclarative des 28 slides pédagogiques du cours
 * « Mouvement de rotation » (frames 2 à 29 de swf-export/1_translation_base_cours/).
 *
 * La frame 1 (préchargeur EC ligne) et les scripts legacy (suivie_eleve,
 * raccourci clavier f-i-g-e, ContextMenu) sont volontairement écartés.
 */

export const COURSE_META = Object.freeze({
  id: 'mouvement-de-rotation',
  title: 'Mouvement de rotation',
  subtitle: 'Vitesse angulaire, vitesse linéaire et relation V = ω · R',
  sourceDir: 'swf-export/1_translation_base_cours/',
  totalSlides: 28,
});

/**
 * Chaque slide décrit :
 * - id : numéro de slide (1 à 28)
 * - sourceFrame : numéro de frame correspondant dans l'export SWF (2 à 29)
 * - section : titre de section pour le fil d'Ariane
 * - layout : 'title' | 'scene' | 'distinction' | 'comparison' | 'summary'
 * - captionHtml : légende pédagogique affichée en bas de scène (HTML sémantique)
 * - captionStyle : optionnel ('highlight' pour la règle de tangence)
 * - scene : configuration des calques SVG actifs (pour layouts 'scene' et 'summary')
 * - extras : éléments complémentaires (horloge, encadrés de formules, étapes de comparaison)
 */
export const SLIDES_ROTATION = [
  {
    id: 1,
    sourceFrame: 2,
    section: 'Introduction',
    layout: 'title',
    title: 'Mouvement de rotation',
    hint: 'Utilisez les flèches pour avancer dans le cours.',
    captionHtml: '',
  },
  {
    id: 2,
    sourceFrame: 3,
    section: 'Le solide en rotation',
    layout: 'scene',
    captionHtml: 'Prenons un solide quelconque, et mettons-le en rotation.',
    scene: {
      rotate: false,
      resetAngle: true,
    },
  },
  {
    id: 3,
    sourceFrame: 4,
    section: 'Le solide en rotation',
    layout: 'scene',
    captionHtml: 'Son centre de rotation est <strong>O</strong>.',
    scene: {
      rotate: true,
      highlightO: true,
    },
  },
  {
    id: 4,
    sourceFrame: 5,
    section: 'Repérage angulaire',
    layout: 'scene',
    captionHtml: 'On peut repérer sa position par l’angle <span class="math">θ</span>.',
    scene: {
      rotate: true,
      resetAngle: true,
      showThetaArc: true,
    },
  },
  {
    id: 5,
    sourceFrame: 6,
    section: 'Repérage angulaire',
    layout: 'scene',
    captionHtml: '<span class="math">θ</span> en degrés',
    scene: {
      rotate: true,
      showThetaArc: true,
      angleUnit: 'deg',
    },
  },
  {
    id: 6,
    sourceFrame: 7,
    section: 'Repérage angulaire',
    layout: 'scene',
    captionHtml: 'ou en radians',
    scene: {
      rotate: true,
      showThetaArc: true,
      angleUnit: 'rad',
    },
  },
  {
    id: 7,
    sourceFrame: 8,
    section: 'Vitesse de rotation',
    layout: 'scene',
    captionHtml: 'En divisant cette position par le temps, on obtient…',
    scene: {
      rotate: true,
      showThetaArc: true,
    },
    extras: {
      showClock: true,
    },
  },
  {
    id: 8,
    sourceFrame: 9,
    section: 'Vitesse de rotation',
    layout: 'scene',
    captionHtml: '… la <strong>vitesse de rotation</strong> du solide.',
    scene: {
      rotate: true,
      showThetaArc: true,
    },
    extras: {
      showOmegaFormula: true,
    },
  },
  {
    id: 9,
    sourceFrame: 10,
    section: 'Vitesse de rotation',
    layout: 'scene',
    captionHtml:
      'Par convention, on l’appelle <span class="math">ω</span> quand on l’exprime en <span class="unit">rad/s</span> et <span class="math">N</span> quand on l’exprime en <span class="unit">tr/min</span>.',
    scene: {
      rotate: true,
      showThetaArc: true,
    },
    extras: {
      showOmegaFormula: true,
    },
  },
  {
    id: 10,
    sourceFrame: 11,
    section: 'Vitesse de rotation',
    layout: 'scene',
    captionHtml:
      'Par convention, on l’appelle <span class="math">ω</span> quand on l’exprime en <span class="unit">rad/s</span> et <span class="math">N</span> quand on l’exprime en <span class="unit">tr/min</span>.',
    scene: {
      rotate: true,
      showThetaArc: true,
    },
    extras: {
      showOmegaFormula: true,
      showUnitsCard: true,
    },
  },
  {
    id: 11,
    sourceFrame: 12,
    section: 'Rotation vs Translation',
    layout: 'scene',
    captionHtml:
      'Ce solide tourne… mais ne se déplace pas ! Sa vitesse de translation est nulle.',
    scene: {
      rotate: true,
    },
  },
  {
    id: 12,
    sourceFrame: 13,
    section: 'Rotation vs Translation',
    layout: 'distinction',
    captionHtml: 'Il faut bien séparer ces deux vitesses !',
    extras: {
      stage: 1,
    },
  },
  {
    id: 13,
    sourceFrame: 14,
    section: 'Rotation vs Translation',
    layout: 'distinction',
    captionHtml: 'On les appelle :',
    extras: {
      stage: 2,
    },
  },
  {
    id: 14,
    sourceFrame: 15,
    section: 'Rotation vs Translation',
    layout: 'distinction',
    captionHtml: 'et',
    extras: {
      stage: 3,
    },
  },
  {
    id: 15,
    sourceFrame: 16,
    section: 'Rotation vs Translation',
    layout: 'distinction',
    captionHtml: 'Il faut bien faire attention de quelle vitesse on parle…',
    extras: {
      stage: 3,
    },
  },
  {
    id: 16,
    sourceFrame: 17,
    section: 'Solide ou point ?',
    layout: 'comparison',
    captionHtml: 'Mais aussi de quoi on parle ! Un <strong>solide</strong> ou un <strong>point</strong> ?',
    extras: {
      mode: 'intro',
    },
  },
  {
    id: 17,
    sourceFrame: 18,
    section: 'Solide ou point ?',
    layout: 'comparison',
    captionHtml: 'Le solide, s’il tourne, a une <strong>vitesse angulaire</strong>.',
    extras: {
      mode: 'columns',
      visibleColumns: 1,
    },
  },
  {
    id: 18,
    sourceFrame: 19,
    section: 'Solide ou point ?',
    layout: 'comparison',
    captionHtml: 'Le solide, s’il se déplace, a une <strong>vitesse linéaire</strong>.',
    extras: {
      mode: 'columns',
      visibleColumns: 2,
    },
  },
  {
    id: 19,
    sourceFrame: 20,
    section: 'Solide ou point ?',
    layout: 'comparison',
    captionHtml: 'Pour le point, on ne parle que de <strong>vitesse linéaire</strong> !',
    extras: {
      mode: 'columns',
      visibleColumns: 3,
    },
  },
  {
    id: 20,
    sourceFrame: 21,
    section: 'Solide ou point ?',
    layout: 'comparison',
    captionHtml:
      'Ne pas confondre : <span class="math">V<sub>point</sub> ≠ V<sub>solide</sub></span> &nbsp;—&nbsp; <span class="math">V<sub>A 1/2</sub> ≠ V<sub>1/2</sub></span>',
    extras: {
      mode: 'columns',
      visibleColumns: 3,
    },
  },
  {
    id: 21,
    sourceFrame: 22,
    section: 'Vitesse d’un point',
    layout: 'scene',
    captionHtml: 'Retrouvons notre solide en rotation.',
    scene: {
      rotate: true,
    },
  },
  {
    id: 22,
    sourceFrame: 23,
    section: 'Vitesse d’un point',
    layout: 'scene',
    captionHtml: 'Le solide a une vitesse angulaire <span class="math">ω</span>.',
    scene: {
      rotate: true,
      showOmegaArrow: true,
    },
  },
  {
    id: 23,
    sourceFrame: 24,
    section: 'Vitesse d’un point',
    layout: 'scene',
    captionHtml: 'La trajectoire du point <strong>A</strong> est ce cercle.',
    scene: {
      rotate: true,
      showOmegaArrow: true,
      showTrajectory: true,
    },
  },
  {
    id: 24,
    sourceFrame: 25,
    section: 'Vitesse d’un point',
    layout: 'scene',
    captionHtml: 'La vitesse d’un point est <strong>TOUJOURS tangente</strong> à la trajectoire !',
    captionStyle: 'highlight',
    scene: {
      rotate: true,
      showOmegaArrow: true,
      showTrajectory: true,
    },
  },
  {
    id: 25,
    sourceFrame: 26,
    section: 'Vitesse d’un point',
    layout: 'scene',
    captionHtml: 'Donc notre vitesse a cette direction-là !',
    scene: {
      rotate: true,
      resetAngle: true,
      showOmegaArrow: true,
      showTrajectory: true,
      showTangent: true,
    },
  },
  {
    id: 26,
    sourceFrame: 27,
    section: 'Vitesse d’un point',
    layout: 'scene',
    captionHtml: 'On représentera notre vecteur vitesse <span class="math vec">V</span> comme cela.',
    scene: {
      rotate: true,
      resetAngle: true,
      showOmegaArrow: true,
      showTrajectory: true,
      showTangent: true,
      showVelocityVector: true,
    },
  },
  {
    id: 27,
    sourceFrame: 28,
    section: 'Relation V = ω · R',
    layout: 'scene',
    captionHtml:
      'On a la relation : <span class="math">V = ω · R</span> &nbsp;avec <span class="math">ω</span> en <span class="unit">rad/s</span>.',
    scene: {
      rotate: true,
      showOmegaArrow: true,
      showTrajectory: true,
      showTangent: true,
      showVelocityVector: true,
      showRadiusR: true,
    },
  },
  {
    id: 28,
    sourceFrame: 29,
    section: 'Synthèse',
    layout: 'summary',
    captionHtml: 'Pour résumer !',
    scene: {
      rotate: true,
      showOmegaArrow: true,
      showTrajectory: true,
      showTangent: true,
      showVelocityVector: true,
      showRadiusR: true,
    },
  },
];
