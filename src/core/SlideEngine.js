/**
 * Moteur de navigation des slides (remplace la timeline Flash et les stop()).
 * Gère l'index courant, les bornes, la navigation clavier et la notification des vues.
 */

export class SlideEngine {
  constructor(slides, initialIndex = 0) {
    this.slides = slides;
    this.currentIndex = Math.max(0, Math.min(initialIndex, slides.length - 1));
    this.listeners = new Set();
  }

  get count() {
    return this.slides.length;
  }

  get currentSlide() {
    return this.slides[this.currentIndex];
  }

  get canPrev() {
    return this.currentIndex > 0;
  }

  get canNext() {
    return this.currentIndex < this.slides.length - 1;
  }

  subscribe(callback) {
    this.listeners.add(callback);
    callback(this.getState());
    return () => this.listeners.delete(callback);
  }

  getState() {
    return {
      index: this.currentIndex,
      number: this.currentIndex + 1,
      total: this.slides.length,
      progress: ((this.currentIndex + 1) / this.slides.length) * 100,
      slide: this.currentSlide,
      canPrev: this.canPrev,
      canNext: this.canNext,
    };
  }

  goTo(index) {
    const clamped = Math.max(0, Math.min(index, this.slides.length - 1));
    if (clamped === this.currentIndex) return;
    this.currentIndex = clamped;
    this.notify();
  }

  next() {
    if (this.canNext) this.goTo(this.currentIndex + 1);
  }

  prev() {
    if (this.canPrev) this.goTo(this.currentIndex - 1);
  }

  notify() {
    const state = this.getState();
    for (const listener of this.listeners) {
      listener(state);
    }
  }
}
