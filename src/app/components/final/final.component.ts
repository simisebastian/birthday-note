import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { surpriseData } from '../../data/surprise.data';
import { SurpriseStateService } from '../../services/surprise-state.service';

@Component({
  selector: 'app-final',
  templateUrl: './final.component.html',
  styleUrl: './final.component.scss',
})
export class FinalComponent {
  protected readonly senderName = surpriseData.senderName;
  protected readonly displayPhotoUrl: string | null;

  constructor(
    private readonly router: Router,
    private readonly surpriseState: SurpriseStateService,
  ) {
    this.displayPhotoUrl = surpriseState.generatedCaricatureUrl ?? surpriseState.uploadedPhotoUrl;
  }

  protected replay(): void {
    this.surpriseState.reset();
    void this.router.navigate(['/welcome']);
  }
}
