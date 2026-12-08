import { Component, computed, inject, input } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { LocationConciergeContent } from '../../../../core/models/landing-content.model';

@Component({
  selector: 'app-location-concierge-section',
  standalone: true,
  template: `
    <section id="ubicacion" class="location-section">
      <!-- Centered Editorial Header & Info (matching the other sections) -->
      <div class="nyx-container location-header">
        <span class="eyebrow">{{ data().eyebrow }}</span>
        <h2 class="section-title">{{ data().title }}</h2>
        <p class="address-line">{{ data().address }}</p>
        <p class="section-description">{{ data().description }}</p>

        <div class="contact-row tabular-nums">
          <a [href]="'mailto:' + data().email" class="contact-item">
            <span class="material-symbols-outlined icon-sm" aria-hidden="true">mail</span>
            <span>{{ data().email }}</span>
          </a>
          <span class="dot-sep" aria-hidden="true">·</span>
          <span class="contact-item">
            <span class="material-symbols-outlined icon-sm" aria-hidden="true">call</span>
            <span>{{ data().phone }}</span>
          </span>
        </div>
      </div>

      <!-- Integrated Full-Bleed Google Maps Pin -->
      <div class="map-stage">
        <iframe
          [src]="safeMapUrl()"
          title="Mapa de ubicación de Hotel Nyx Cancún"
          class="map-frame"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen
        ></iframe>
      </div>
    </section>
  `,
  styles: [
    `
      .location-section {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: var(--space-2xl);
        scroll-margin-top: 80px;
      }

      .location-header {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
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

      .address-line {
        font-family: var(--font-title);
        font-size: 16px;
        line-height: 24px;
        font-weight: 600;
        color: var(--nyx-on-surface);
      }

      .section-description {
        max-width: 720px;
        margin-inline: auto;
        font-family: var(--font-body);
        font-size: 17px;
        line-height: 30px;
        font-weight: 500;
        color: var(--nyx-on-surface-variant);
        text-wrap: pretty;
      }

      .contact-row {
        margin-top: var(--space-sm);
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: var(--space-sm) var(--space-md);
        font-family: var(--font-mono);
        font-size: 13px;
        color: var(--nyx-on-surface);
      }

      .contact-item {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        transition: color var(--transition-fast);

        &:hover {
          color: var(--nyx-primary);
        }
      }

      .icon-sm {
        font-size: 16px;
        color: var(--nyx-primary);
      }

      .dot-sep {
        color: var(--nyx-outline);
      }

      .map-stage {
        width: 100%;
        height: 420px;
        background-color: var(--nyx-surface-low);

        @media (min-width: 1024px) {
          height: 500px;
        }
      }

      .map-frame {
        width: 100%;
        height: 100%;
        border: 0;
        display: block;
      }
    `,
  ],
})
export class LocationConciergeSectionComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly data = input.required<LocationConciergeContent>();

  readonly safeMapUrl = computed<SafeResourceUrl>(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(this.data().mapEmbedUrl)
  );
}
