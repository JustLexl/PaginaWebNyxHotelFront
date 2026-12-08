import { Component, OnInit, inject } from '@angular/core';
import { LandingService } from '../../core/services/landing.service';
import { ExperienceSectionComponent } from './components/experience-section/experience-section.component';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { LandingFooterComponent } from './components/landing-footer/landing-footer.component';
import { LandingHeaderComponent } from './components/landing-header/landing-header.component';
import { LocationConciergeSectionComponent } from './components/location-concierge-section/location-concierge-section.component';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [
    LandingHeaderComponent,
    HeroSectionComponent,
    ExperienceSectionComponent,
    LocationConciergeSectionComponent,
    LandingFooterComponent,
  ],
  template: `
    <div class="landing-shell">
      <app-landing-header [data]="content().header" />

      <main id="inicio" class="landing-main">
        <div class="hero-band">
          <app-hero-section [data]="content().hero" />
        </div>

        @for (section of content().experiences; track section.id; let idx = $index) {
          <app-experience-section [data]="section" [alternateTone]="idx % 2 === 1" />
        }

        <div class="location-band">
          <app-location-concierge-section [data]="content().location" />
        </div>
      </main>

      <app-landing-footer [data]="content().footer" />
    </div>
  `,
  styles: [
    `
      .landing-shell {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        position: relative;
      }

      .landing-main {
        flex: 1;
        display: flex;
        flex-direction: column;
      }

      .hero-band {
        padding-bottom: 72px;
        background: linear-gradient(
          to bottom,
          #d5eaf6 0%,
          #d5eaf6 78%,
          #e7f4fb 100%
        );
      }

      .location-band {
        background:
          linear-gradient(to bottom, #e7f4fb 0%, rgba(231, 244, 251, 0) 90px),
          radial-gradient(
            ellipse 68% 78% at 50% 34%,
            #b7d9ed 0%,
            #d5eaf6 45%,
            #f4fafe 82%,
            #ffffff 100%
          );
        padding-top: 96px;
      }
    `,
  ],
})
export class LandingComponent implements OnInit {
  private readonly landingService = inject(LandingService);

  readonly content = this.landingService.content;

  ngOnInit(): void {
    this.landingService.loadContent();
  }
}
