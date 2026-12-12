/**
 * Barre de navigation moderne :
 * - Boutons Précédent / Suivant accessibles (flèches SVG + clavier)
 * - Bouton Lecture / Pause sur les animations géométriques
 * - Compteur de slide (ex. 4 / 28) et barre de progression interactive
 */

export class NavigationBar {
  constructor({ onPrev, onNext, onTogglePlay, onCycleSpeed, onSeek }) {
    this.onPrev = onPrev;
    this.onNext = onNext;
    this.onTogglePlay = onTogglePlay;
    this.onCycleSpeed = onCycleSpeed;
    this.onSeek = onSeek;
    this.total = 1;
    this.root = this.build();
  }

  build() {
    const nav = document.createElement('nav');
    nav.className = 'nav-bar';
    nav.setAttribute('aria-label', 'Navigation du cours');

    nav.innerHTML = `
      <div class="nav-progress-track" role="slider" tabindex="0" aria-label="Progression du cours" aria-valuemin="1" aria-valuemax="28" aria-valuenow="1">
        <div class="nav-progress-fill"></div>
      </div>
      <div class="nav-controls">
        <button type="button" class="nav-btn nav-btn-prev" aria-label="Slide précédente">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>Précédent</span>
        </button>

        <div class="nav-center">
          <button type="button" class="nav-btn nav-btn-play" aria-label="Mettre en pause l'animation" aria-pressed="false">
            <span class="play-icon" aria-hidden="true">❚❚</span>
            <span class="play-label">Pause</span>
          </button>
          <button type="button" class="nav-btn nav-btn-speed" title="Changer la vitesse de rotation (ralenti / normal / rapide)" aria-label="Vitesse de rotation : normale (1×)">
            1×
          </button>
          <span class="nav-counter" aria-live="polite">1 / 28</span>
        </div>

        <button type="button" class="nav-btn nav-btn-next nav-btn-primary" aria-label="Slide suivante">
          <span>Suivant</span>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M9 18l6-6-6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
    `;

    this.progressTrack = nav.querySelector('.nav-progress-track');
    this.progressFill = nav.querySelector('.nav-progress-fill');
    this.prevBtn = nav.querySelector('.nav-btn-prev');
    this.nextBtn = nav.querySelector('.nav-btn-next');
    this.playBtn = nav.querySelector('.nav-btn-play');
    this.playIcon = nav.querySelector('.play-icon');
    this.playLabel = nav.querySelector('.play-label');
    this.speedBtn = nav.querySelector('.nav-btn-speed');
    this.counterEl = nav.querySelector('.nav-counter');

    this.prevBtn.addEventListener('click', () => this.onPrev());
    this.nextBtn.addEventListener('click', () => this.onNext());
    this.playBtn.addEventListener('click', () => this.onTogglePlay());
    this.speedBtn.addEventListener('click', () => this.onCycleSpeed?.());

    // Clic direct sur la barre de progression pour sauter à une slide
    this.progressTrack.addEventListener('click', (event) => {
      const rect = this.progressTrack.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      const targetIndex = Math.round(ratio * (this.total - 1));
      this.onSeek(targetIndex);
    });

    return nav;
  }

  updateSlide({ number, total, progress, canPrev, canNext }) {
    this.total = total;
    this.counterEl.textContent = `${number} / ${total}`;
    this.progressFill.style.width = `${progress.toFixed(1)}%`;
    this.progressTrack.setAttribute('aria-valuemax', String(total));
    this.progressTrack.setAttribute('aria-valuenow', String(number));
    this.prevBtn.disabled = !canPrev;
    this.nextBtn.disabled = !canNext;
  }

  updatePlaying(isPlaying) {
    this.playBtn.setAttribute('aria-pressed', String(!isPlaying));
    this.playBtn.setAttribute(
      'aria-label',
      isPlaying ? 'Mettre en pause l’animation' : 'Reprendre l’animation',
    );
    this.playIcon.textContent = isPlaying ? '❚❚' : '▶';
    this.playLabel.textContent = isPlaying ? 'Pause' : 'Lecture';
  }

  updateSpeed(multiplier) {
    const labelMap = {
      0.5: 'ralentie (0,5×)',
      1: 'normale (1×)',
      2: 'rapide (2×)',
    };
    this.speedBtn.textContent = `${multiplier}×`;
    this.speedBtn.classList.toggle('is-modified', multiplier !== 1);
    this.speedBtn.setAttribute(
      'aria-label',
      `Vitesse de rotation : ${labelMap[multiplier] || `${multiplier}×`}`,
    );
  }
}
