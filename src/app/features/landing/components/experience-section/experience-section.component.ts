import {
  Component,
  OnDestroy,
  OnInit,
  computed,
  input,
  signal,
} from '@angular/core';
import {
  ExperienceImage,
  ExperienceSectionContent,
} from '../../../../core/models/landing-content.model';

@Component({
  selector: 'app-experience-section',
  standalone: true,
  template: `
    <section [id]="data().id" class="experience-band">
      <!-- 1. Full-Width Auto-Carousel ON TOP -->
      <div class="media-stage" [class.is-split]="isSplitDiagonal()">
        @if (isSplitDiagonal()) {
          @for (pair of slideGroups(); track $index; let idx = $index) {
            <div class="slide-layer split-layer" [class.active]="idx === activeIndex()">
              @if (pair[0]; as leftImg) {
                <div class="diagonal-slot slot-left">
                  @if (leftImg.url) {
                    <img [src]="leftImg.url" [alt]="leftImg.alt" class="slide-img" />
                  } @else {
                    <div class="slide-placeholder">
                      <span class="material-symbols-outlined placeholder-icon" aria-hidden="true">
                        {{ data().icon }}
                      </span>
                      <span class="placeholder-caption">{{ leftImg.caption || data().title }}</span>
                    </div>
                  }
                </div>
              }
              @if (pair[1]; as rightImg) {
                <div class="diagonal-slot slot-right">
                  @if (rightImg.url) {
                    <img [src]="rightImg.url" [alt]="rightImg.alt" class="slide-img" />
                  } @else {
                    <div class="slide-placeholder">
                      <span class="material-symbols-outlined placeholder-icon" aria-hidden="true">
                        {{ data().icon }}
                      </span>
                      <span class="placeholder-caption">{{ rightImg.caption || data().title }}</span>
                    </div>
                  }
                </div>
              }
            </div>
          }
        } @else {
          @for (group of slideGroups(); track $index; let idx = $index) {
            @if (group[0]; as img) {
              <div class="slide-layer" [class.active]="idx === activeIndex()">
                @if (img.url) {
                  <img [src]="img.url" [alt]="img.alt" class="slide-img" />
                } @else {
                  <div class="slide-placeholder">
                    <span class="material-symbols-outlined placeholder-icon" aria-hidden="true">
                      {{ data().icon }}
                    </span>
                    <span class="placeholder-caption">{{ img.caption || data().title }}</span>
                    <span class="placeholder-hint">Espacio listo para fotografía</span>
                  </div>
                }
              </div>
            }
          }
        }

        <div class="mist-top" aria-hidden="true"></div>
        <div class="mist-bottom" aria-hidden="true"></div>

        @if (slideGroups().length > 1) {
          <button
            type="button"
            (click)="prevSlide()"
            aria-label="Imagen anterior"
            class="nav-arrow nav-prev"
          >
            <span class="material-symbols-outlined" aria-hidden="true">chevron_left</span>
          </button>
          <button
            type="button"
            (click)="nextSlide()"
            aria-label="Imagen siguiente"
            class="nav-arrow nav-next"
          >
            <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>
          </button>

          <div class="slide-indicators" role="tablist" aria-label="Diapositivas de la sección">
            @for (group of slideGroups(); track $index; let idx = $index) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="idx === activeIndex()"
                [attr.aria-label]="'Ir a diapositiva ' + (idx + 1)"
                (click)="goToSlide(idx)"
                class="indicator-dot"
                [class.active]="idx === activeIndex()"
              ></button>
            }
          </div>
        }
      </div>

      <!-- 2. Centered Title + 3. Description BELOW -->
      <div class="nyx-container copy-stage">
        <div class="copy-inner">
          <div class="header-stage">
            <div class="meta-row">
              <span class="eyebrow">{{ data().eyebrow }}</span>
              @if (data().schedule) {
                <span class="meta-divider" aria-hidden="true">·</span>
                <span class="schedule tabular-nums">{{ data().schedule }}</span>
              }
            </div>
            <h2 class="section-title">{{ data().title }}</h2>
          </div>

          <p class="section-description">{{ data().description }}</p>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .experience-band {
        --band-bg: #e7f4fb;
        width: 100%;
        background-color: var(--band-bg);
        padding-bottom: 76px;
        display: flex;
        flex-direction: column;
        scroll-margin-top: 80px;
      }

      .media-stage {
        position: relative;
        width: 100%;
        height: 460px;
        overflow: hidden;
        background-color: var(--band-bg);

        @media (min-width: 768px) {
          height: 600px;
        }

        @media (min-width: 1024px) {
          height: 740px;
        }

        @media (min-width: 1440px) {
          height: 840px;
        }
      }

      .slide-layer {
        position: absolute;
        inset: 0;
        opacity: 0;
        transition: opacity 800ms ease;
        pointer-events: none;

        &.active {
          opacity: 1;
        }
      }

      /* Diagonal split union (only for sections with layout === 'split-diagonal') */
      .diagonal-slot {
        position: absolute;
        top: 0;
        bottom: 0;
        overflow: hidden;
      }

      .slot-left {
        left: 0;
        width: 100%;

        @media (min-width: 768px) {
          width: 56%;
          clip-path: polygon(0 0, 100% 0, 78.57% 100%, 0 100%);
        }
      }

      .slot-right {
        display: none;

        @media (min-width: 768px) {
          display: block;
          right: 0;
          width: 56%;
          clip-path: polygon(21.43% 0, 100% 0, 100% 100%, 0 100%);
        }
      }

      .slide-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
      }

      .slide-placeholder {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: var(--space-sm);
        padding: var(--space-xl);
        text-align: center;
        background: linear-gradient(
          135deg,
          rgba(36, 108, 151, 0.14) 0%,
          var(--band-bg) 100%
        );
      }

      .placeholder-icon {
        font-size: 44px;
        color: var(--nyx-primary);
        opacity: 0.72;
      }

      .placeholder-caption {
        font-family: var(--font-headline);
        font-size: 22px;
        color: var(--nyx-on-surface);
      }

      .placeholder-hint {
        font-family: var(--font-mono);
        font-size: 12px;
        color: var(--nyx-on-surface-variant);
      }

      .mist-top {
        position: absolute;
        inset-inline: 0;
        top: 0;
        height: 64px;
        background: linear-gradient(to bottom, var(--band-bg) 0%, transparent 100%);
        pointer-events: none;
        z-index: 10;
      }

      .mist-bottom {
        position: absolute;
        inset-inline: 0;
        bottom: 0;
        height: 92px;
        background: linear-gradient(to top, var(--band-bg) 0%, transparent 100%);
        pointer-events: none;
        z-index: 10;
      }

      .nav-arrow {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        z-index: 20;
        padding: var(--space-sm);
        border: none;
        background: transparent;
        color: #ffffff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        text-shadow: 0 2px 10px rgba(11, 35, 51, 0.55);
        opacity: 0;
        transition: opacity 200ms ease, transform var(--transition-fast);

        .material-symbols-outlined {
          font-size: 40px;
        }

        &:hover {
          transform: translateY(-50%) scale(1.12);
        }
      }

      .media-stage:hover .nav-arrow,
      .nav-arrow:focus-visible {
        opacity: 1;
      }

      .nav-prev {
        left: var(--space-lg);
      }

      .nav-next {
        right: var(--space-lg);
      }

      .slide-indicators {
        position: absolute;
        bottom: var(--space-lg);
        left: 50%;
        transform: translateX(-50%);
        z-index: 20;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .indicator-dot {
        width: 8px;
        height: 8px;
        padding: 0;
        border: none;
        border-radius: var(--radius-full);
        background-color: rgba(11, 35, 51, 0.28);
        transition: width 220ms ease, background-color var(--transition-fast);

        &.active {
          width: 28px;
          background-color: var(--nyx-primary);
        }
      }

      .copy-stage {
        padding-top: var(--space-xl);
      }

      .copy-inner {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: var(--space-lg);
      }

      .header-stage {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--space-xs);
      }

      .meta-row {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: var(--space-sm);
      }

      .eyebrow {
        font-family: var(--font-mono);
        font-size: 12px;
        line-height: 16px;
        letter-spacing: 0.1em;
        font-weight: 500;
        text-transform: uppercase;
        color: var(--nyx-primary);
      }

      .meta-divider {
        color: var(--nyx-outline);
      }

      .schedule {
        font-family: var(--font-mono);
        font-size: 12px;
        line-height: 16px;
        color: var(--nyx-on-surface-variant);
      }

      .section-title {
        font-family: var(--font-headline);
        font-size: 32px;
        line-height: 40px;
        font-weight: 400;
        color: var(--nyx-on-surface);

        @media (min-width: 1024px) {
          font-size: 46px;
          line-height: 54px;
          letter-spacing: -0.35px;
        }
      }

      .section-description {
        max-width: 760px;
        margin-inline: auto;
        font-family: var(--font-body);
        font-size: 17px;
        line-height: 30px;
        letter-spacing: 0.1px;
        font-weight: 500;
        color: var(--nyx-on-surface-variant);
        text-wrap: pretty;
      }
    `,
  ],
})
export class ExperienceSectionComponent implements OnInit, OnDestroy {
  readonly data = input.required<ExperienceSectionContent>();
  readonly alternateTone = input<boolean>(false);

  readonly activeIndex = signal(0);

  private autoPlayTimer: ReturnType<typeof setInterval> | null = null;

  readonly isSplitDiagonal = computed(() => this.data().layout === 'split-diagonal');

  readonly slideGroups = computed<ExperienceImage[][]>(() => {
    const imgs = this.data().images;
    if (!imgs.length) return [];

    if (!this.isSplitDiagonal()) {
      return imgs.map((img) => [img]);
    }

    if (imgs.length === 1) return [[imgs[0]]];

    const pairs: ExperienceImage[][] = [];
    for (let i = 0; i < imgs.length; i += 2) {
      const first = imgs[i];
      const second = imgs[i + 1] ?? imgs[0];
      pairs.push([first, second]);
    }
    return pairs;
  });

  ngOnInit(): void {
    this.startAutoPlay();
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  private startAutoPlay(): void {
    this.stopAutoPlay();
    const intervalMs = this.alternateTone() ? 6200 : 5200;
    this.autoPlayTimer = setInterval(() => {
      if (this.slideGroups().length > 1) {
        this.nextSlide();
      }
    }, intervalMs);
  }

  private stopAutoPlay(): void {
    if (this.autoPlayTimer) {
      clearInterval(this.autoPlayTimer);
      this.autoPlayTimer = null;
    }
  }

  prevSlide(): void {
    const total = this.slideGroups().length;
    if (total <= 1) return;
    this.activeIndex.update((i) => (i - 1 + total) % total);
  }

  nextSlide(): void {
    const total = this.slideGroups().length;
    if (total <= 1) return;
    this.activeIndex.update((i) => (i + 1) % total);
  }

  goToSlide(index: number): void {
    this.activeIndex.set(index);
  }
}
