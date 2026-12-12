/**
 * Géométrie vectorielle nettoyée du solide quelconque, extraite de
 * swf-export/1_translation_base_cours/shapes/22.svg et recentrée sur O(0, 0).
 *
 * Toutes les coordonnées sont exprimées dans le repère local du solide
 * avec le centre de rotation O placé à l'origine (0, 0), de sorte qu'une
 * rotation anti-horaire d'angle θ s'applique simplement par rotate(-θ).
 */

export const SOLID_OUTLINE_PATH =
  'M 211.2 -0.5 ' +
  'Q 210.8 -12.1 208.0 -23.9 205.7 -33.5 195.9 -34.7 ' +
  '165.2 -38.4 141.8 -55.9 L 135.7 -60.9 ' +
  'Q 131.2 -64.8 127.1 -69.1 118.3 -78.4 114.5 -91.2 ' +
  '112.0 -99.2 106.8 -106.2 86.6 -133.1 81.0 -165.7 ' +
  '57.4 -182.0 27.8 -185.4 L -30.1 -191.2 ' +
  'Q -66.8 -194.3 -103.5 -193.9 -114.0 -193.2 -124.2 -191.3 ' +
  'L -125.4 -191.0 Q -134.5 -178.4 -141.1 -163.9 ' +
  '-142.2 -161.8 -143.6 -159.6 -156.4 -140.6 -176.3 -131.1 ' +
  '-182.4 -128.2 -189.2 -126.8 -200.6 -124.8 -207.7 -115.7 ' +
  '-215.5 -84.5 -217.7 -52.4 -219.9 -19.6 -217.2 13.1 ' +
  '-215.3 36.1 -210.2 58.7 -190.1 70.1 -166.3 74.3 ' +
  '-81.1 89.6 5.8 82.2 29.6 80.2 53.3 82.4 ' +
  '95.3 86.3 137.3 83.8 160.0 82.4 174.1 65.3 ' +
  '187.4 49.2 205.2 39.1 211.8 19.5 211.2 -0.5 Z';

export const SOLID_POINTS = Object.freeze({
  O: { x: 0, y: 0 },
  A: { x: -108.3, y: -170.4 },
  B: { x: -58.3, y: 19.7 },
});

export const SOLID_AXES = Object.freeze({
  horizontal: { x1: -208, y1: 0, x2: 248, y2: 0 },
  vertical: { x1: 0, y1: -164, x2: 0, y2: 82 },
});

/** Rayon OA de la trajectoire circulaire du point A (en unités SVG locales) */
export const RADIUS_OA = Math.hypot(SOLID_POINTS.A.x, SOLID_POINTS.A.y);

/** Angle initial (en radians SVG, y vers le bas) du segment OA lorsque θ = 0 */
export const BASE_ANGLE_A = Math.atan2(SOLID_POINTS.A.y, SOLID_POINTS.A.x);
