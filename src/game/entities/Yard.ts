import { Graphics } from 'pixi.js';
import { GameConfig } from '../config/GameConfig';
import { Vector2 } from '../core/Vector2';

export class Yard extends Graphics {
  readonly innerLeft: number;
  readonly innerTop = 0;
  readonly innerWidth: number;
  readonly innerHeight: number;

  constructor() {
    super();
    this.eventMode = 'none';
    this.innerWidth = GameConfig.yard.width;
    this.innerHeight = GameConfig.height;
    this.innerLeft = GameConfig.width - this.innerWidth;
    this.drawYard();
    this.position.set(this.innerLeft, 0);
  }

  private drawYard(): void {
    this.clear();
    this.rect(0, 0, this.innerWidth, this.innerHeight);
    this.fill({ color: GameConfig.colors.yard });
    this.stroke({ width: 2, color: 0xc9b038 });
  }

  containsPoint(point: Vector2): boolean {
    return (
      point.x >= this.innerLeft &&
      point.x <= GameConfig.width &&
      point.y >= this.innerTop &&
      point.y <= this.innerHeight
    );
  }

  /** Circle–AABB overlap for animal body vs yard area */
  overlapsCircle(center: Vector2, radius: number): boolean {
    const closestX = Math.max(this.innerLeft, Math.min(center.x, GameConfig.width));
    const closestY = Math.max(this.innerTop, Math.min(center.y, this.innerHeight));
    const dx = center.x - closestX;
    const dy = center.y - closestY;
    return dx * dx + dy * dy <= radius * radius;
  }
}
