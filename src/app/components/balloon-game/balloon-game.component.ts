import { Component } from '@angular/core';
import { Router } from '@angular/router';

type Balloon = {
  readonly id: number;
  readonly color: string;
  readonly left: string;
  readonly top: string;
  readonly driftDelay: string;
  popped: boolean;
};

@Component({
  selector: 'app-balloon-game',
  templateUrl: './balloon-game.component.html',
  styleUrl: './balloon-game.component.scss',
})
export class BalloonGameComponent {
  protected readonly balloons: Balloon[] = [
    { id: 1, color: '#ed829f', left: '13%', top: '26%', driftDelay: '-1.2s', popped: false },
    { id: 2, color: '#a98bc0', left: '63%', top: '17%', driftDelay: '-3.9s', popped: false },
    { id: 3, color: '#eeb169', left: '25%', top: '58%', driftDelay: '-2.4s', popped: false },
    { id: 4, color: '#83b8b2', left: '70%', top: '59%', driftDelay: '-5.1s', popped: false },
  ];

  protected isComplete = false;

  constructor(private readonly router: Router) {}

  protected get balloonsLeft(): number {
    return this.balloons.filter((balloon) => !balloon.popped).length;
  }

  protected pop(balloon: Balloon): void {
    if (balloon.popped || this.isComplete) {
      return;
    }

    balloon.popped = true;

    if (this.balloonsLeft === 0) {
      this.isComplete = true;
      window.setTimeout(() => void this.router.navigate(['/celebration']), 1350);
    }
  }
}
