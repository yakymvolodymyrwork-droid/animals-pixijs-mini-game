import { GameConfig } from '../config/GameConfig';
import { Vector2 } from '../core/Vector2';
import { randomInRange } from '../core/math';
import type { Animal } from '../entities/Animal';
import type { Yard } from '../entities/Yard';

export class PatrolSystem {
  constructor(private readonly yard: Yard) {}

  pickRandomPatrolTarget(): Vector2 {
    const margin = GameConfig.animal.radius + 8;
    const maxX = this.yard.innerLeft - margin;
    const minX = margin;
    const minY = margin;
    const maxY = GameConfig.height - margin;
    return new Vector2(randomInRange(minX, maxX), randomInRange(minY, maxY));
  }

  assignInitialTarget(animal: Animal): void {
    animal.setPatrolTarget(this.pickRandomPatrolTarget());
  }

  updatePatrol(deltaSeconds: number, animals: readonly Animal[]): void {
    const speed = GameConfig.animal.patrolSpeed;
    for (const animal of animals) {
      if (animal.mode !== 'patrol') {
        continue;
      }
      const pos = animal.getCenter();
      const target = animal.patrolTarget;
      const dist = Vector2.distance(pos, target);
      if (dist < 6) {
        animal.setPatrolTarget(this.pickRandomPatrolTarget());
        continue;
      }
      const step = speed * deltaSeconds;
      const t = Math.min(1, step / dist);
      const next = Vector2.lerp(pos, target, t);
      animal.position.set(next.x, next.y);
    }
  }
}
