import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { catchError, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { DEFAULT_LANDING_CONTENT } from '../data/default-landing-content';
import { LandingContent } from '../models/landing-content.model';

@Injectable({
  providedIn: 'root',
})
export class LandingService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/landing`;

  readonly content = signal<LandingContent>(DEFAULT_LANDING_CONTENT);
  readonly loading = signal<boolean>(false);

  loadContent(): void {
    this.loading.set(true);
    this.http
      .get<LandingContent>(this.apiUrl)
      .pipe(
        tap((data) => {
          if (data && data.header && data.hero) {
            this.content.set(data);
          }
          this.loading.set(false);
        }),
        catchError(() => {
          // Si el backend aún no está conectado, mantenemos el contenido base de la landing
          this.loading.set(false);
          return of(DEFAULT_LANDING_CONTENT);
        })
      )
      .subscribe();
  }

  updateContent(updated: LandingContent) {
    return this.http.put<LandingContent>(this.apiUrl, updated).pipe(
      tap((saved) => {
        if (saved) {
          this.content.set(saved);
        }
      })
    );
  }
}
