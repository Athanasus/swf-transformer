/**
 * Boucle d'animation centrale basée sur requestAnimationFrame.
 *
 * Maintient un temps continu (en secondes) et l'angle de rotation θ (en radians)
 * afin que tous les composants SVG (solide, arc θ, tangente, vecteur vitesse,
 * chronomètre et vue comparative) restent parfaitement synchronisés.
 */

const TWO_PI = Math.PI * 2;
export const SPEED_PRESETS = Object.freeze([0.5, 1, 2]);

export class AnimationLoop {
  /**
   * @param {object} options
   * @param {number} [options.rotationPeriodSec=10] Durée d'un tour complet à 1× (120 frames à 12 fps dans le SWF)
   * @param {number} [options.physicalRadiusM=0.5] Rayon physique R (en mètres) pour illustrer V = ω · R
   */
  constructor({ rotationPeriodSec = 10, physicalRadiusM = 0.5 } = {}) {
    this.rotationPeriodSec = rotationPeriodSec;
    this.baseOmega = TWO_PI / rotationPeriodSec; // rad/s à 1× (~0.628 rad/s)
    this.physicalRadiusM = physicalRadiusM;
    this.speedMultiplier = 1;
    this.theta = 0; // rad [0, 2π)
    this.elapsedSec = 0;
    this.playing = true;
    this.rafId = null;
    this.lastTimestamp = null;
    this.listeners = new Set();
  }

  get omega() {
    return this.baseOmega * this.speedMultiplier;
  }

  subscribe(callback) {
    this.listeners.add(callback);
    callback(this.getState());
    return () => this.listeners.delete(callback);
  }

  getState() {
    const omega = this.omega;
    const rpm = (omega * 60) / TWO_PI;
    const velocity = omega * this.physicalRadiusM;
    return {
      theta: this.theta,
      thetaDeg: (this.theta * 180) / Math.PI,
      elapsedSec: this.elapsedSec,
      playing: this.playing,
      speedMultiplier: this.speedMultiplier,
      omega,
      rpm,
      radiusM: this.physicalRadiusM,
      velocity,
    };
  }

  setSpeedMultiplier(multiplier) {
    this.speedMultiplier = multiplier;
    this.notify();
  }

  cycleSpeed() {
    const idx = SPEED_PRESETS.indexOf(this.speedMultiplier);
    const next = SPEED_PRESETS[(idx + 1) % SPEED_PRESETS.length];
    this.setSpeedMultiplier(next);
    return next;
  }

  start() {
    if (this.rafId !== null) return;
    this.lastTimestamp = null;
    const tick = (timestamp) => {
      if (this.lastTimestamp !== null && this.playing) {
        const dt = Math.min((timestamp - this.lastTimestamp) / 1000, 0.05);
        this.elapsedSec += dt * this.speedMultiplier;
        this.theta = (this.theta + this.omega * dt) % TWO_PI;
        this.notify();
      }
      this.lastTimestamp = timestamp;
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  setPlaying(isPlaying) {
    this.playing = Boolean(isPlaying);
    this.lastTimestamp = null;
    this.notify();
  }

  toggle() {
    this.setPlaying(!this.playing);
    return this.playing;
  }

  resetAngle() {
    this.theta = 0;
    this.notify();
  }

  notify() {
    const state = this.getState();
    for (const listener of this.listeners) {
      listener(state);
    }
  }
}
