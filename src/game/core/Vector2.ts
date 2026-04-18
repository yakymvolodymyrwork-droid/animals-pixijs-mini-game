export class Vector2 {
  constructor(
    public x: number,
    public y: number,
  ) {}

  set(x: number, y: number): this {
    this.x = x;
    this.y = y;
    return this;
  }

  static distance(a: Vector2, b: Vector2): number {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    return Math.hypot(dx, dy);
  }

  static lerp(a: Vector2, b: Vector2, t: number): Vector2 {
    return new Vector2(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t);
  }

  static normalize(v: Vector2): Vector2 {
    const len = Math.hypot(v.x, v.y);
    if (len < 1e-6) {
      return new Vector2(0, 0);
    }
    return new Vector2(v.x / len, v.y / len);
  }
}
