import { Component, HostListener, computed, signal } from '@angular/core';

import { ROADMAP_SLIDES } from './roadmap-slides.data';
import type { RoadmapSlide } from './roadmap-slides.model';

@Component({
  selector: 'app-roadmap-presentation',
  standalone: true,
  templateUrl: './roadmap-presentation.component.html',
  styleUrl: './roadmap-presentation.component.scss',
})
export class RoadmapPresentationComponent {
  protected readonly slides: RoadmapSlide[] = ROADMAP_SLIDES;

  protected readonly index = signal(0);

  protected readonly current = computed(() => this.slides[this.index()]);

  protected readonly slideLabel = computed(
    () => `${this.index() + 1} / ${this.slides.length}`,
  );

  protected readonly progressPct = computed(
    () => ((this.index() + 1) / this.slides.length) * 100,
  );

  protected goPrev(): void {
    this.index.update((i) => Math.max(0, i - 1));
  }

  protected goNext(): void {
    this.index.update((i) => Math.min(this.slides.length - 1, i + 1));
  }

  protected goTo(i: number): void {
    const next = Math.max(0, Math.min(this.slides.length - 1, i));
    this.index.set(next);
  }

  @HostListener('document:keydown', ['$event'])
  protected onKeydown(event: KeyboardEvent): void {
    const target = event.target as HTMLElement | null;
    if (target?.closest('a, button, input, textarea, select')) {
      return;
    }

    switch (event.key) {
      case 'ArrowRight':
      case 'PageDown':
      case ' ':
      case 'Enter':
        event.preventDefault();
        this.goNext();
        break;
      case 'ArrowLeft':
      case 'PageUp':
        event.preventDefault();
        this.goPrev();
        break;
      case 'Home':
        event.preventDefault();
        this.goTo(0);
        break;
      case 'End':
        event.preventDefault();
        this.goTo(this.slides.length - 1);
        break;
      default:
        break;
    }
  }
}
