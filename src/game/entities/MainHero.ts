import { Graphics } from 'pixi.js';
import { GameConfig } from '../config/GameConfig';
import { Vector2 } from '../core/Vector2';
import type { IUpdatable } from '../core/IUpdatable';

export class MainHero extends Graphics implements IUpdatable {
  private readonly moveTarget = new Vector2(0, 0);
  private hasTarget = false;

  constructor() {
    super();
    this.eventMode = 'none';
    this.drawShape();
    this.position.set(GameConfig.width * 0.22, GameConfig.height * 0.5);
    this.moveTarget.set(this.position.x, this.position.y);
  }

  setMoveTarget(worldX: number, worldY: number): void {
    this.moveTarget.set(worldX, worldY);
    this.hasTarget = true;
  }

  getPosition(): Vector2 {
    return new Vector2(this.position.x, this.position.y);
  }

  private drawShape(): void {
    this.clear();
    this.circle(0, 0, GameConfig.hero.radius);
    this.fill({ color: GameConfig.colors.hero });
  }

  update(deltaSeconds: number): void {
    if (!this.hasTarget) {
      return;
    }
    const current = new Vector2(this.position.x, this.position.y);
    const dist = Vector2.distance(current, this.moveTarget);
    if (dist <= GameConfig.hero.stopDistance) {
      this.position.set(this.moveTarget.x, this.moveTarget.y);
      return;
    }
    const step = GameConfig.hero.speed * deltaSeconds;
    const t = Math.min(1, step / dist);
    const next = Vector2.lerp(current, this.moveTarget, t);
    this.position.set(next.x, next.y);
  }
}
