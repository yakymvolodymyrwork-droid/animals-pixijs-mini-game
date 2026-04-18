export const GameConfig = {
  width: 800,
  height: 540,
  colors: {
    field: 0x3a9d5c,
    yard: 0xf2d84a,
    hero: 0xe63946,
    animal: 0xf8f9fa,
  },
  hero: {
    radius: 14,
    speed: 220,
    stopDistance: 6,
  },
  animal: {
    radius: 10,
    followSpeed: 200,
    patrolSpeed: 70,
    joinDistance: 48,
    herdSpacing: 22,
    maxHerdSize: 5,
  },
  yard: {
    width: 120,
  },
  spawn: {
    minInterval: 1.2,
    maxInterval: 3.5,
    maxAnimalsOnField: 18,
  },
} as const;
