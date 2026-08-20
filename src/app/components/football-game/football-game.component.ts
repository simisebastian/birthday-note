import { Component } from '@angular/core';
import { Router } from '@angular/router';

interface FootballQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
}

@Component({
  selector: 'app-football-game',
  templateUrl: './football-game.component.html',
  styleUrl: './football-game.component.scss',
})
export class FootballGameComponent {
  protected readonly questions: FootballQuestion[] = [
    { question: 'Which club has won the most UEFA Champions League titles?', options: ['Real Madrid', 'Barcelona', 'AC Milan'], correctAnswer: 0 },
    { question: 'What is the nickname of Real Madrid?', options: ['The Reds', 'Los Blancos', 'The Blues'], correctAnswer: 1 },
    { question: 'How many players does one football team have on the field at the start of a match?', options: ['9', '10', '11'], correctAnswer: 2 },
    { question: 'How long is a standard football match, excluding added time and extra time?', options: ['80 minutes', '90 minutes', '100 minutes'], correctAnswer: 1 },
  ];

  protected currentQuestionIndex = 0;
  protected score = 0;
  protected selectedAnswer: number | null = null;
  protected answerSubmitted = false;
  protected isCorrect = false;
  protected isComplete = false;

  constructor(private readonly router: Router) {}

  protected get currentQuestion(): FootballQuestion {
    return this.questions[this.currentQuestionIndex];
  }

  protected selectAnswer(index: number): void {
    if (this.answerSubmitted || this.isComplete) return;

    this.selectedAnswer = index;
    this.answerSubmitted = true;
    this.isCorrect = index === this.currentQuestion.correctAnswer;
    if (this.isCorrect) this.score += 1;
  }

  protected nextQuestion(): void {
    if (this.currentQuestionIndex < this.questions.length - 1) {
      this.currentQuestionIndex += 1;
      this.selectedAnswer = null;
      this.answerSubmitted = false;
      this.isCorrect = false;
      return;
    }

    this.completeQuiz();
  }

  protected continueToMemory(): void {
    void this.router.navigate(['/memory-challenge']);
  }

  private completeQuiz(): void {
    this.isComplete = true;
  }
}
