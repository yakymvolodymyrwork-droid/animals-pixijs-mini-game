import { Container } from 'pixi.js';
import { GameConfig } from '../config/GameConfig';
import { randomInRange } from '../core/math';
import { Animal } from '../entities/Animal';
import type { Yard } from '../entities/Yard';
import type { PatrolSystem } from './PatrolSystem';

export class SpawnSystem {
  private cooldown = 0;

  constructor(
    private readonly animalsLayer: Container,
    private readonly animals: Animal[],
    private readonly yard: Yard,
    private readonly patrol: PatrolSystem,
  ) {
    this.scheduleNext();
  }

  update(deltaSeconds: number): void {
    this.cooldown -= deltaSeconds;
    if (this.cooldown > 0) {
      return;
    }
    if (this.animals.length >= GameConfig.spawn.maxAnimalsOnField) {
      this.scheduleNext();
      return;
    }
    const animal = new Animal();
    const margin = GameConfig.animal.radius + 8;
    const maxX = this.yard.innerLeft - margin;
    const minX = margin;
    const minY = margin;
    const maxY = GameConfig.height - margin;
    animal.position.set(randomInRange(minX, maxX), randomInRange(minY, maxY));
    this.animalsLayer.addChild(animal);
    this.animals.push(animal);
    this.patrol.assignInitialTarget(animal);
    this.scheduleNext();
  }

  private scheduleNext(): void {
    this.cooldown = randomInRange(GameConfig.spawn.minInterval, GameConfig.spawn.maxInterval);
  }
}
