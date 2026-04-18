import { Graphics } from 'pixi.js';
import { GameConfig } from '../config/GameConfig';
import { Vector2 } from '../core/Vector2';

export type AnimalMode = 'patrol' | 'herd';

export class Animal extends Graphics {
  mode: AnimalMode = 'patrol';
  herdIndex = 0;
  patrolTarget = new Vector2(0, 0);

  constructor() {
    super();
    this.eventMode = 'none';
    this.drawShape();
  }

  getCenter(): Vector2 {
    return new Vector2(this.position.x, this.position.y);
  }

  private drawShape(): void {
    this.clear();
    this.circle(0, 0, GameConfig.animal.radius);
    this.fill({ color: GameConfig.colors.animal });
    this.stroke({ width: 1, color: 0xd0d5db });
  }

  enterHerd(index: number): void {
    this.mode = 'herd';
    this.herdIndex = index;
  }

  leaveHerd(): void {
    this.mode = 'patrol';
    this.herdIndex = 0;
  }

  setPatrolTarget(target: Vector2): void {
    this.patrolTarget.set(target.x, target.y);
  }
}
