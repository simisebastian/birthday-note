import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { surpriseData } from '../../data/surprise.data';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.scss',
})
export class WelcomeComponent {
  protected readonly recipientName = surpriseData.recipientName;

  constructor(private readonly router: Router) {}

  protected openSurprise(): void {
    void this.router.navigate(['/football']);
  }
}
