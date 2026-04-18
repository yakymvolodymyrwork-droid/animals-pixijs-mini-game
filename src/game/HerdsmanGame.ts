import { Application, Container, FederatedPointerEvent, Rectangle } from 'pixi.js';
import { GameConfig } from './config/GameConfig';
import { randomInt } from './core/math';
import { Animal } from './entities/Animal';
import { GameField } from './entities/GameField';
import { MainHero } from './entities/MainHero';
import { Yard } from './entities/Yard';
import { HerdSystem } from './systems/HerdSystem';
import { PatrolSystem } from './systems/PatrolSystem';
import { SpawnSystem } from './systems/SpawnSystem';
import type { DomScoreSink } from './ui/DomScoreSink';

export class HerdsmanGame {
  private app: Application | null = null;
  private readonly animals: Animal[] = [];
  private herdSystem!: HerdSystem;
  private patrolSystem!: PatrolSystem;
  private spawnSystem!: SpawnSystem;

  constructor(private readonly mount: HTMLElement) {}

  async init(scoreSink: DomScoreSink): Promise<void> {
    const app = new Application();
    await app.init({
      width: GameConfig.width,
      height: GameConfig.height,
      background: 0x1a1f2e,
      antialias: true,
      resolution: window.devicePixelRatio,
      autoDensity: true,
    });
    this.app = app;
    this.mount.replaceChildren(app.canvas);

    app.stage.eventMode = 'static';
    app.stage.hitArea = app.screen;

    const world = new Container();
    world.eventMode = 'static';
    world.hitArea = new Rectangle(0, 0, GameConfig.width, GameConfig.height);

    const field = new GameField();
    const yard = new Yard();
    const animalsLayer = new Container();
    animalsLayer.eventMode = 'none';
    const hero = new MainHero();

    world.addChild(field);
    world.addChild(yard);
    world.addChild(animalsLayer);
    world.addChild(hero);

    this.herdSystem = new HerdSystem(hero, yard, scoreSink);
    this.patrolSystem = new PatrolSystem(yard);
    this.spawnSystem = new SpawnSystem(animalsLayer, this.animals, yard, this.patrolSystem);

    this.seedAnimals(animalsLayer);
    this.herdSystem.resetTracking();

    world.on('pointerdown', (e: FederatedPointerEvent) => {
      const local = e.getLocalPosition(world);
      hero.setMoveTarget(local.x, local.y);
    });

    app.stage.addChild(world);

    app.ticker.add((ticker) => {
      const dt = ticker.deltaMS / 1000;
      hero.update(dt);
      this.herdSystem.tryRecruitNearby(this.animals);
      this.herdSystem.updateFollow(dt);
      this.patrolSystem.updatePatrol(dt, this.animals);
      const removed = this.herdSystem.deliverAnimalsInYard();
      this.removeAnimalsFromList(removed);
      this.spawnSystem.update(dt);
    });
  }

  destroy(): void {
    this.app?.destroy(true, { children: true, texture: true });
    this.app = null;
    this.animals.length = 0;
  }

  private seedAnimals(layer: Container): void {
    const count = randomInt(4, 12);
    for (let i = 0; i < count; i++) {
      const animal = new Animal();
      const margin = GameConfig.animal.radius + 10;
      const maxX = GameConfig.width - GameConfig.yard.width - margin;
      const minX = margin;
      const minY = margin;
      const maxY = GameConfig.height - margin;
      animal.position.set(
        minX + Math.random() * (maxX - minX),
        minY + Math.random() * (maxY - minY),
      );
      layer.addChild(animal);
      this.animals.push(animal);
      this.patrolSystem.assignInitialTarget(animal);
    }
  }

  private removeAnimalsFromList(removed: readonly Animal[]): void {
    for (const animal of removed) {
      const idx = this.animals.indexOf(animal);
      if (idx >= 0) {
        this.animals.splice(idx, 1);
      }
    }
  }
}
