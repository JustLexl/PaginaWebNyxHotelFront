import {
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
  computed,
  input,
  signal,
} from '@angular/core';
import { HeroContent, HeroSlide } from '../../../../core/models/landing-content.model';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  template: `
    <section class="hero-section">
      <!-- Full-Bleed Main Carousel / Video Stage -->
      <div class="hero-stage">
        @if (data().videoUrl) {
          <video
            #heroVideo
            class="hero-media"
            [src]="data().videoUrl"
            [poster]="data().imageUrl"
            autoplay
            [muted]="isMuted()"
            loop
            playsinline
          ></video>
        } @else {
          @for (slide of slides(); track slide.imageUrl; let idx = $index) {
            <img
              [src]="slide.imageUrl"
              [alt]="slide.imageAlt"
              class="hero-media hero-slide ambient-motion"
              [class.active]="idx === currentSlideIndex()"
              [class.ambient-paused]="!isPlaying()"
            />
          }
        }

        <div class="mist-top" aria-hidden="true"></div>
        <div class="mist-bottom" aria-hidden="true"></div>

        <!-- Centered Brand Lockup Over Hero Carousel Photos -->
        <div class="hero-brand-overlay" aria-label="Hotel NYX Cancún">
          <h1 class="sr-only">Hotel NYX Cancún</h1>
          <svg
            class="nyx-wordmark"
            viewBox="0 0 920 150"
            role="img"
            aria-label="HOTEL NYX CANCUN"
          >
            <defs>
              <!-- Horizontal stencil cut across NYX -->
              <mask id="nyx-stencil-cut">
                <rect x="0" y="0" width="920" height="150" fill="white" />
                <rect x="240" y="71" width="440" height="10" fill="black" />
              </mask>
            </defs>

            <!-- HOTEL (left) -->
            <text
              x="215"
              y="84"
              text-anchor="end"
              fill="#FFFFFF"
              font-family="Montserrat, sans-serif"
              font-size="22"
              font-weight="600"
              letter-spacing="10"
            >
              HOTEL
            </text>

            <!-- NYX (center with horizontal split) -->
            <g mask="url(#nyx-stencil-cut)">
              <text
                x="460"
                y="124"
                text-anchor="middle"
                fill="#FFFFFF"
                font-family="Montserrat, sans-serif"
                font-size="136"
                font-weight="600"
                letter-spacing="18"
              >
                NYX
              </text>
            </g>

            <!-- CANCUN (right) -->
            <text
              x="705"
              y="84"
              text-anchor="start"
              fill="#FFFFFF"
              font-family="Montserrat, sans-serif"
              font-size="22"
              font-weight="600"
              letter-spacing="10"
            >
              CANCUN
            </text>
          </svg>
        </div>

        @if (!data().videoUrl && slides().length > 1) {
          <button
            type="button"
            (click)="prevSlide()"
            aria-label="Imagen anterior"
            class="carousel-arrow carousel-arrow-prev"
          >
            <span class="material-symbols-outlined" aria-hidden="true">chevron_left</span>
          </button>
          <button
            type="button"
            (click)="nextSlide()"
            aria-label="Imagen siguiente"
            class="carousel-arrow carousel-arrow-next"
          >
            <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>
          </button>

          <div class="hero-indicators" role="tablist" aria-label="Seleccionar imagen del carrusel">
            @for (slide of slides(); track slide.imageUrl; let idx = $index) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="idx === currentSlideIndex()"
                [attr.aria-label]="'Ir a imagen ' + (idx + 1)"
                (click)="goToSlide(idx)"
                class="carousel-dot"
                [class.active]="idx === currentSlideIndex()"
              ></button>
            }
          </div>
        }
      </div>

      <!-- Centered Action Buttons BELOW Main Carousel -->
      <div class="nyx-container editorial-wrap">
        <div class="cta-row">
          <a [href]="data().primaryCtaHref" class="btn-primary">
            <span>{{ data().primaryCtaLabel }}</span>
          </a>
          <a [href]="data().secondaryCtaHref" class="btn-outline">
            <span>{{ data().secondaryCtaLabel }}</span>
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .hero-section {
        width: 100%;
        display: flex;
        flex-direction: column;
      }

      .hero-stage {
        position: relative;
        width: 100%;
        min-height: 680px;
        overflow: hidden;
        background-color: var(--nyx-surface-low);

        @media (min-width: 1024px) {
          min-height: 820px;
        }
      }

      .hero-media {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .hero-slide {
        opacity: 0;
        transition: opacity 700ms ease;
        pointer-events: none;

        &.active {
          opacity: 1;
        }
      }

      .carousel-arrow {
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
        opacity: 0.85;
        transition: opacity var(--transition-fast), transform var(--transition-fast);

        .material-symbols-outlined {
          font-size: 40px;
        }

        &:hover {
          opacity: 1;
          transform: translateY(-50%) scale(1.12);
        }
      }

      .carousel-arrow-prev {
        left: var(--space-lg);
      }

      .carousel-arrow-next {
        right: var(--space-lg);
      }

      .mist-top {
        position: absolute;
        inset-inline: 0;
        top: 0;
        height: 176px;
        background: linear-gradient(
          to bottom,
          rgba(213, 234, 246, 0.9) 0%,
          rgba(213, 234, 246, 0.5) 55%,
          transparent 100%
        );
        pointer-events: none;
        z-index: 10;
      }

      .mist-bottom {
        position: absolute;
        inset-inline: 0;
        bottom: 0;
        height: 128px;
        background: linear-gradient(
          to top,
          #d5eaf6 0%,
          rgba(213, 234, 246, 0.55) 50%,
          transparent 100%
        );
        pointer-events: none;
        z-index: 10;
      }

      .hero-brand-overlay {
        position: absolute;
        inset: 0;
        z-index: 15;
        display: flex;
        align-items: center;
        justify-content: center;
        padding-inline: var(--space-lg);
        pointer-events: none;
      }

      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }

      .nyx-wordmark {
        width: min(92vw, 760px);
        height: auto;
        filter: drop-shadow(0 4px 20px rgba(11, 35, 51, 0.55));
      }

      .hero-indicators {
        position: absolute;
        bottom: var(--space-lg);
        left: 50%;
        transform: translateX(-50%);
        z-index: 20;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .carousel-dot {
        width: 8px;
        height: 8px;
        padding: 0;
        border: none;
        border-radius: var(--radius-full);
        background-color: rgba(11, 35, 51, 0.28);
        transition: width 200ms ease, background-color var(--transition-fast);

        &.active {
          width: 28px;
          background-color: var(--nyx-primary);
        }
      }

      .editorial-wrap {
        padding-top: var(--space-xl);
      }

      .cta-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: var(--space-md);
      }
    `,
  ],
})
export class HeroSectionComponent implements OnInit, OnDestroy {
  readonly data = input.required<HeroContent>();

  @ViewChild('heroVideo') heroVideo?: ElementRef<HTMLVideoElement>;

  readonly isPlaying = signal(true);
  readonly isMuted = signal(true);
  readonly currentSlideIndex = signal(0);

  private autoPlayTimer: ReturnType<typeof setInterval> | null = null;

  readonly slides = computed<HeroSlide[]>(() => {
    const hero = this.data();
    if (hero.slides && hero.slides.length > 0) {
      return hero.slides;
    }
    return [{ imageUrl: hero.imageUrl, imageAlt: hero.imageAlt, caption: hero.videoTitle }];
  });

  readonly activeCaption = computed(() => {
    const current = this.slides()[this.currentSlideIndex()];
    return current?.caption || this.data().videoTitle;
  });

  readonly slideCounter = computed(() => {
    if (this.data().videoUrl) {
      return this.data().videoMeta;
    }
    const total = this.slides().length;
    const index = this.currentSlideIndex() + 1;
    return `${String(index).padStart(2, '0')} / ${String(total).padStart(2, '0')} · Galería`;
  });

  ngOnInit(): void {
    this.startAutoPlay();
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  private startAutoPlay(): void {
    this.stopAutoPlay();
    this.autoPlayTimer = setInterval(() => {
      if (this.isPlaying() && !this.data().videoUrl && this.slides().length > 1) {
        this.nextSlide();
      }
    }, 6000);
  }

  private stopAutoPlay(): void {
    if (this.autoPlayTimer) {
      clearInterval(this.autoPlayTimer);
      this.autoPlayTimer = null;
    }
  }

  prevSlide(): void {
    const total = this.slides().length;
    if (total <= 1) return;
    this.currentSlideIndex.update((i) => (i - 1 + total) % total);
  }

  nextSlide(): void {
    const total = this.slides().length;
    if (total <= 1) return;
    this.currentSlideIndex.update((i) => (i + 1) % total);
  }

  goToSlide(index: number): void {
    this.currentSlideIndex.set(index);
  }

  togglePlay(): void {
    const next = !this.isPlaying();
    this.isPlaying.set(next);
    const videoEl = this.heroVideo?.nativeElement;
    if (videoEl) {
      if (next) {
        videoEl.play().catch(() => undefined);
      } else {
        videoEl.pause();
      }
    }
  }

  toggleMute(): void {
    const next = !this.isMuted();
    this.isMuted.set(next);
    const videoEl = this.heroVideo?.nativeElement;
    if (videoEl) {
      videoEl.muted = next;
    }
  }
}
