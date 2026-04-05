import { Routes } from '@angular/router';

import { RoadmapPresentationComponent } from './presentation/roadmap-presentation.component';

export const routes: Routes = [
  { path: '', component: RoadmapPresentationComponent },
  { path: '**', redirectTo: '' },
];
