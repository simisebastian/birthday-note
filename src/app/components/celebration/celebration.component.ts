import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-celebration',
  templateUrl: './celebration.component.html',
  styleUrl: './celebration.component.scss',
})
export class CelebrationComponent {
  constructor(private readonly router: Router) {}

  protected continue(): void {
    void this.router.navigate(['/gift']);
  }
}
