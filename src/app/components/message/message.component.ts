import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { surpriseData } from '../../data/surprise.data';

@Component({
  selector: 'app-message',
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
})
export class MessageComponent {
  protected readonly recipientName = surpriseData.recipientName;
  protected readonly message = surpriseData.message;

  constructor(private readonly router: Router) {}

  protected continue(): void {
    void this.router.navigate(['/final']);
  }
}
