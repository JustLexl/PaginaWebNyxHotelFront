import { Component, input } from '@angular/core';
import { FooterContent } from '../../../../core/models/landing-content.model';

@Component({
  selector: 'app-landing-footer',
  standalone: true,
  template: `
    <footer class="landing-footer">
      <div class="nyx-container footer-inner">
        <span class="footer-brand">{{ data().brandName }}</span>
        <span class="footer-copy">{{ data().copyrightText }}</span>
      </div>
    </footer>
  `,
  styles: [
    `
      .landing-footer {
        border-top: 1px solid var(--nyx-outline-variant);
        background-color: var(--nyx-surface);
      }

      .footer-inner {
        padding-block: var(--space-xl);
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: space-between;
        gap: var(--space-lg);

        @media (min-width: 768px) {
          flex-direction: row;
          align-items: center;
        }
      }

      .footer-brand {
        font-family: var(--font-headline);
        font-size: 22px;
        line-height: 28px;
        font-weight: 400;
        color: var(--nyx-on-surface);
      }

      .footer-copy {
        font-family: var(--font-body);
        font-size: 14px;
        line-height: 22px;
        letter-spacing: 0.15px;
        font-weight: 500;
        color: var(--nyx-on-surface-variant);
      }
    `,
  ],
})
export class LandingFooterComponent {
  readonly data = input.required<FooterContent>();
}
