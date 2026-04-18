import { Graphics } from 'pixi.js';
import { GameConfig } from '../config/GameConfig';

export class GameField extends Graphics {
  constructor() {
    super();
    this.eventMode = 'none';
    this.drawField();
  }

  private drawField(): void {
    this.clear();
    this.rect(0, 0, GameConfig.width, GameConfig.height);
    this.fill({ color: GameConfig.colors.field });
    this.stroke({ width: 2, color: 0x2a7d45 });
  }
}
