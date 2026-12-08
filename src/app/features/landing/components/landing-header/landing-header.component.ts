import { Component, HostListener, input, signal } from '@angular/core';
import { HeaderContent } from '../../../../core/models/landing-content.model';

@Component({
  selector: 'app-landing-header',
  standalone: true,
  template: `
    <header class="landing-header">
      <div class="header-inner">
        <div class="header-actions">
          <button
            type="button"
            (click)="toggleMenu()"
            [attr.aria-expanded]="menuOpen()"
            aria-label="Abrir menú de navegación"
            class="hamburger-btn"
          >
            <span class="material-symbols-outlined" aria-hidden="true">menu</span>
          </button>

          <a [href]="data().ctaHref" class="btn-primary cta-desktop">
            <span>{{ data().ctaLabel }}</span>
          </a>
        </div>
      </div>
    </header>

    <div
      class="fullscreen-menu"
      [class.is-open]="menuOpen()"
      [attr.aria-hidden]="!menuOpen()"
      role="dialog"
      aria-modal="true"
      aria-label="Menú principal"
    >
      <div class="menu-top">
        <button
          type="button"
          (click)="closeMenu()"
          aria-label="Cerrar menú"
          class="close-btn"
          [attr.tabindex]="menuOpen() ? 0 : -1"
        >
          <span class="material-symbols-outlined" aria-hidden="true">close</span>
        </button>

        <a
          href="#inicio"
          (click)="closeMenu()"
          class="menu-brand"
          aria-label="Hotel NYX Cancún"
          [attr.tabindex]="menuOpen() ? 0 : -1"
        >
          <svg
            class="menu-wordmark"
            viewBox="0 0 920 150"
            role="img"
            aria-label="HOTEL NYX CANCUN"
          >
            <defs>
              <mask id="nyx-stencil-cut-menu">
                <rect x="0" y="0" width="920" height="150" fill="white" />
                <rect x="240" y="71" width="440" height="10" fill="black" />
              </mask>
            </defs>
            <text
              x="215"
              y="84"
              text-anchor="end"
              fill="currentColor"
              font-family="Montserrat, sans-serif"
              font-size="22"
              font-weight="600"
              letter-spacing="10"
            >
              HOTEL
            </text>
            <g mask="url(#nyx-stencil-cut-menu)">
              <text
                x="460"
                y="124"
                text-anchor="middle"
                fill="currentColor"
                font-family="Montserrat, sans-serif"
                font-size="136"
                font-weight="600"
                letter-spacing="18"
              >
                NYX
              </text>
            </g>
            <text
              x="705"
              y="84"
              text-anchor="start"
              fill="currentColor"
              font-family="Montserrat, sans-serif"
              font-size="22"
              font-weight="600"
              letter-spacing="10"
            >
              CANCUN
            </text>
          </svg>
        </a>
      </div>

      <nav class="menu-nav" aria-label="Secciones de la página">
        @for (link of data().navLinks; track link.href; let idx = $index) {
          <a
            [href]="link.href"
            (click)="closeMenu()"
            class="menu-link"
            [style.transition-delay]="menuOpen() ? 220 + idx * 80 + 'ms' : '0ms'"
            [attr.tabindex]="menuOpen() ? 0 : -1"
          >
            {{ link.label }}
          </a>
        }
      </nav>

      <div class="menu-bottom">
        <a
          [href]="data().ctaHref"
          (click)="closeMenu()"
          class="btn-primary"
          [attr.tabindex]="menuOpen() ? 0 : -1"
        >
          <span>{{ data().ctaLabel }}</span>
        </a>
      </div>
    </div>
  `,
  styles: [
    `
      .landing-header {
        position: absolute;
        top: 0;
        inset-inline: 0;
        z-index: 30;
        background: transparent;
      }

      .header-inner {
        width: 100%;
        height: 80px;
        padding-inline: var(--space-lg);
        display: flex;
        align-items: center;
        justify-content: flex-start;
        gap: var(--space-lg);
      }

      .header-actions {
        display: flex;
        align-items: center;
        gap: var(--space-md);
      }

      .cta-desktop {
        display: none;

        @media (min-width: 640px) {
          display: inline-flex;
        }
      }

      .hamburger-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: var(--space-sm);
        border: none;
        background: transparent;
        color: var(--nyx-on-surface);
        transition: color var(--transition-fast), transform var(--transition-fast);

        .material-symbols-outlined {
          font-size: 30px;
        }

        &:hover {
          color: var(--nyx-primary);
          transform: scale(1.06);
        }
      }

      /* Fullscreen pastel blue menu with expanding circular reveal */
      .fullscreen-menu {
        position: fixed;
        inset: 0;
        z-index: 60;
        background: linear-gradient(155deg, #e7f4fb 0%, #d5eaf6 52%, #c4e1f2 100%);
        color: var(--nyx-on-surface);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding-bottom: var(--space-2xl);
        clip-path: circle(0% at 40px 40px);
        opacity: 0;
        pointer-events: none;
        visibility: hidden;
        transition:
          clip-path 850ms cubic-bezier(0.22, 1, 0.36, 1),
          opacity 500ms ease,
          visibility 850ms;

        &.is-open {
          clip-path: circle(155% at 40px 40px);
          opacity: 1;
          pointer-events: auto;
          visibility: visible;
        }
      }

      .menu-top {
        width: 100%;
        height: 80px;
        padding-inline: var(--space-lg);
        display: flex;
        align-items: center;
        gap: var(--space-md);
      }

      .menu-brand {
        display: inline-flex;
        align-items: center;
        color: var(--nyx-on-surface);
      }

      .menu-wordmark {
        height: 30px;
        width: auto;
        display: block;
      }

      .close-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: var(--space-sm);
        border: none;
        background: transparent;
        color: var(--nyx-on-surface);
        transition: color var(--transition-fast), transform var(--transition-fast);

        .material-symbols-outlined {
          font-size: 32px;
        }

        &:hover {
          color: var(--nyx-primary);
          transform: rotate(90deg);
        }
      }

      .menu-nav {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: var(--space-lg);
        padding-inline: var(--space-lg);
      }

      .menu-link {
        font-family: var(--font-display);
        font-size: 32px;
        line-height: 40px;
        font-weight: 400;
        color: var(--nyx-on-surface);
        letter-spacing: -0.01em;
        opacity: 0;
        transform: translateY(18px);
        transition:
          opacity 520ms ease,
          transform 520ms cubic-bezier(0.22, 1, 0.36, 1),
          color var(--transition-fast);

        @media (min-width: 768px) {
          font-size: 46px;
          line-height: 56px;
        }

        &:hover {
          color: var(--nyx-primary);
        }
      }

      .fullscreen-menu.is-open .menu-link {
        opacity: 1;
        transform: translateY(0);
      }

      .menu-bottom {
        display: flex;
        justify-content: center;
        opacity: 0;
        transform: translateY(14px);
        transition: opacity 520ms ease 480ms, transform 520ms ease 480ms;
      }

      .fullscreen-menu.is-open .menu-bottom {
        opacity: 1;
        transform: translateY(0);
      }
    `,
  ],
})
export class LandingHeaderComponent {
  readonly data = input.required<HeaderContent>();
  readonly menuOpen = signal(false);

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.menuOpen()) {
      this.closeMenu();
    }
  }
}
