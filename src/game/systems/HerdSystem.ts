import { GameConfig } from '../config/GameConfig';
import { Vector2 } from '../core/Vector2';
import type { IScoreSink } from '../core/IScoreSink';
import type { Animal } from '../entities/Animal';
import type { MainHero } from '../entities/MainHero';
import type { Yard } from '../entities/Yard';

export class HerdSystem {
  private readonly herd: Animal[] = [];
  private lastHeroPos = new Vector2(0, 0);
  private heroBackDir = new Vector2(0, 1);

  constructor(
    private readonly hero: MainHero,
    private readonly yard: Yard,
    private readonly scoreSink: IScoreSink,
  ) {}

  resetTracking(): void {
    const p = this.hero.getPosition();
    this.lastHeroPos.set(p.x, p.y);
    this.heroBackDir.set(0, 1);
  }

  getHerd(): readonly Animal[] {
    return this.herd;
  }

  tryRecruitNearby(freeAnimals: readonly Animal[]): void {
    if (this.herd.length >= GameConfig.animal.maxHerdSize) {
      return;
    }
    const heroPos = this.hero.getPosition();
    for (const animal of freeAnimals) {
      if (animal.mode !== 'patrol') {
        continue;
      }
      if (this.herd.length >= GameConfig.animal.maxHerdSize) {
        break;
      }
      const d = Vector2.distance(heroPos, animal.getCenter());
      if (d <= GameConfig.animal.joinDistance) {
        this.herd.push(animal);
        animal.enterHerd(this.herd.length - 1);
      }
    }
  }

  updateFollow(deltaSeconds: number): void {
    const heroPos = this.hero.getPosition();
    this.updateHeroBackDirection(heroPos);
    this.lastHeroPos.set(heroPos.x, heroPos.y);

    for (let i = 0; i < this.herd.length; i++) {
      const animal = this.herd[i]!;
      animal.herdIndex = i;
      const target = this.getSlotTarget(heroPos, i);
      this.moveToward(animal, target, GameConfig.animal.followSpeed, deltaSeconds);
    }
  }

  deliverAnimalsInYard(): Animal[] {
    const removed: Animal[] = [];
    const remaining: Animal[] = [];
    for (const animal of this.herd) {
      if (this.yard.overlapsCircle(animal.getCenter(), GameConfig.animal.radius)) {
        animal.parent?.removeChild(animal);
        animal.destroy();
        this.scoreSink.addScore(1);
        removed.push(animal);
        continue;
      }
      remaining.push(animal);
    }
    this.herd.length = 0;
    this.herd.push(...remaining);
    for (let i = 0; i < this.herd.length; i++) {
      this.herd[i]!.herdIndex = i;
    }
    return removed;
  }

  private updateHeroBackDirection(heroPos: Vector2): void {
    const vx = heroPos.x - this.lastHeroPos.x;
    const vy = heroPos.y - this.lastHeroPos.y;
    const speed = Math.hypot(vx, vy);
    if (speed > 2) {
      const nx = -vx / speed;
      const ny = -vy / speed;
      this.heroBackDir.set(nx, ny);
    }
  }

  private getSlotTarget(heroPos: Vector2, index: number): Vector2 {
    const spacing = GameConfig.animal.herdSpacing;
    const backX = this.heroBackDir.x * spacing * (index + 1);
    const backY = this.heroBackDir.y * spacing * (index + 1);
    const px = -this.heroBackDir.y;
    const py = this.heroBackDir.x;
    const side = (index % 2 === 0 ? 1 : -1) * 10;
    return new Vector2(heroPos.x + backX + px * side, heroPos.y + backY + py * side);
  }

  private moveToward(animal: Animal, target: Vector2, speed: number, deltaSeconds: number): void {
    const pos = animal.getCenter();
    const dist = Vector2.distance(pos, target);
    if (dist < 1) {
      animal.position.set(target.x, target.y);
      return;
    }
    const step = speed * deltaSeconds;
    const t = Math.min(1, step / dist);
    const next = Vector2.lerp(pos, target, t);
    animal.position.set(next.x, next.y);
  }
}
