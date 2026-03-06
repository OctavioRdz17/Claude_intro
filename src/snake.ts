import { Position, Direction } from './types';

export class Snake {
  body: Position[];
  direction: Direction;
  private nextDirection: Direction;
  private cellSize: number;
  private gridWidth: number;
  private gridHeight: number;

  constructor(cellSize: number, canvasWidth: number, canvasHeight: number) {
    this.cellSize = cellSize;
    this.gridWidth = canvasWidth / cellSize;
    this.gridHeight = canvasHeight / cellSize;
    this.body = [];
    this.direction = Direction.RIGHT;
    this.nextDirection = Direction.RIGHT;
    this.reset();
  }

  reset(): void {
    const startX = Math.floor(this.gridWidth / 2);
    const startY = Math.floor(this.gridHeight / 2);
    this.body = [
      { x: startX, y: startY },
      { x: startX - 1, y: startY },
      { x: startX - 2, y: startY },
    ];
    this.direction = Direction.RIGHT;
    this.nextDirection = Direction.RIGHT;
  }

  setDirection(newDirection: Direction): void {
    const opposites: Record<Direction, Direction> = {
      [Direction.UP]: Direction.DOWN,
      [Direction.DOWN]: Direction.UP,
      [Direction.LEFT]: Direction.RIGHT,
      [Direction.RIGHT]: Direction.LEFT,
    };

    if (opposites[newDirection] !== this.direction) {
      this.nextDirection = newDirection;
    }
  }

  move(): void {
    this.direction = this.nextDirection;
    const head = this.body[0];
    const newHead: Position = { ...head };

    switch (this.direction) {
      case Direction.UP:
        newHead.y -= 1;
        break;
      case Direction.DOWN:
        newHead.y += 1;
        break;
      case Direction.LEFT:
        newHead.x -= 1;
        break;
      case Direction.RIGHT:
        newHead.x += 1;
        break;
    }

    this.body.unshift(newHead);
    this.body.pop();
  }

  grow(): void {
    const tail = this.body[this.body.length - 1];
    this.body.push({ ...tail });
  }

  getHead(): Position {
    return this.body[0];
  }

  checkWallCollision(): boolean {
    const head = this.getHead();
    return (
      head.x < 0 ||
      head.x >= this.gridWidth ||
      head.y < 0 ||
      head.y >= this.gridHeight
    );
  }

  checkSelfCollision(): boolean {
    const head = this.getHead();
    return this.body
      .slice(1)
      .some((segment) => segment.x === head.x && segment.y === head.y);
  }

  draw(ctx: CanvasRenderingContext2D): void {
    this.body.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? '#2d5a27' : '#4a8c3f';
      ctx.fillRect(
        segment.x * this.cellSize,
        segment.y * this.cellSize,
        this.cellSize - 1,
        this.cellSize - 1
      );
    });
  }
}
