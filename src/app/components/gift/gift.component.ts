import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-gift',
  templateUrl: './gift.component.html',
  styleUrl: './gift.component.scss',
})
export class GiftComponent {
  protected isOpened = false;

  constructor(private readonly router: Router) {}

  protected openGift(): void {
    this.isOpened = true;
  }

  protected next(): void {
    void this.router.navigate(['/message']);
  }
}
