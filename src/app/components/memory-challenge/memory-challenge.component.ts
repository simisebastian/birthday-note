import { Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';

import { surpriseData } from '../../data/surprise.data';

@Component({
  selector: 'app-memory-challenge',
  templateUrl: './memory-challenge.component.html',
  styleUrl: './memory-challenge.component.scss',
})
export class MemoryChallengeComponent {
  @ViewChildren('digitInput') private readonly digitInputs!: QueryList<ElementRef<HTMLInputElement>>;

  protected readonly questions = surpriseData.memoryChallenge;
  protected currentQuestionIndex = 0;
  protected completedQuestions = 0;
  protected digits = ['', '', '', '', '', ''];
  protected showSuccess = false;
  protected showError = false;
  protected showNextButton = false;
  protected isComplete = false;

  constructor(private readonly router: Router) {}

  protected get currentQuestion() {
    return this.questions[this.currentQuestionIndex];
  }

  protected get isCorrect(): boolean {
    return this.showSuccess;
  }

  protected onDigitInput(index: number, event: Event): void {
    const input = event.target as HTMLInputElement;
    const digit = input.value.replace(/\D/g, '').slice(-1);
    this.digits[index] = digit;
    input.value = digit;
    this.showError = false;

    if (digit && index < this.digits.length - 1) {
      this.focusInput(index + 1);
    }
  }

  protected onKeyDown(index: number, event: KeyboardEvent): void {
    if (event.key === 'Backspace' && !this.digits[index] && index > 0) {
      event.preventDefault();
      this.digits[index - 1] = '';
      this.focusInput(index - 1);
    }
  }

  protected onPaste(event: ClipboardEvent): void {
    event.preventDefault();
    const pastedDigits = event.clipboardData?.getData('text').replace(/\D/g, '').slice(0, 6) ?? '';
    if (!pastedDigits) return;

    this.digits = Array.from({ length: 6 }, (_, index) => pastedDigits[index] ?? '');
    this.showError = false;
    window.setTimeout(() => this.focusInput(Math.min(pastedDigits.length, 6) - 1));
  }

  protected checkAnswer(): void {
    if (this.showSuccess || this.isComplete) return;

    if (this.digits.join('') !== this.currentQuestion.answer) {
      this.showError = true;
      this.showSuccess = false;
      this.showNextButton = false;
      return;
    }

    this.showError = false;
    this.showSuccess = true;
    this.showNextButton = true;
    this.completedQuestions += 1;
    console.log({
      currentQuestionIndex: this.currentQuestionIndex,
      showSuccess: this.showSuccess,
      showNextButton: this.showNextButton,
      isComplete: this.isComplete,
    });
  }

  protected nextQuestion(): void {
    this.showSuccess = false;
    this.showError = false;
    this.showNextButton = false;

    if (this.currentQuestionIndex === this.questions.length - 1) {
      this.finishChallenge();
      return;
    }

    this.currentQuestionIndex += 1;
    this.resetDigits();
    window.setTimeout(() => this.focusInput(0));
  }

  protected rowDigits(index: number): string[] {
    return index < this.completedQuestions ? this.questions[index].answer.split('') : ['', '', '', '', '', ''];
  }

  protected continue(): void {
    void this.router.navigate(['/photo']);
  }

  private resetDigits(): void {
    this.digits = ['', '', '', '', '', ''];
    this.showSuccess = false;
    this.showError = false;
    this.showNextButton = false;
  }

  private finishChallenge(): void {
    this.isComplete = true;
  }

  private focusInput(index: number): void {
    this.digitInputs.get(index)?.nativeElement.focus();
  }
}
