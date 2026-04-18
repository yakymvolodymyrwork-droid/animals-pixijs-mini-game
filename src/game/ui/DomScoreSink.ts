import type { IScoreSink } from '../core/IScoreSink';

export class DomScoreSink implements IScoreSink {
  private score = 0;

  constructor(private readonly element: HTMLElement) {}

  addScore(amount: number): void {
    this.score += amount;
    this.element.textContent = String(this.score);
  }
}
