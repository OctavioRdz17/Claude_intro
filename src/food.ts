import { Position } from './types';

export class Food {
  position: Position;
  private cellSize: number;
  private gridWidth: number;
  private gridHeight: number;

  constructor(cellSize: number, canvasWidth: number, canvasHeight: number) {
    this.cellSize = cellSize;
    this.gridWidth = canvasWidth / cellSize;
    this.gridHeight = canvasHeight / cellSize;
    this.position = { x: 0, y: 0 };
  }

  spawn(snakeBody: Position[]): void {
    let newPosition: Position;
    let isOnSnake: boolean;

    do {
      newPosition = {
        x: Math.floor(Math.random() * this.gridWidth),
        y: Math.floor(Math.random() * this.gridHeight),
      };
      isOnSnake = snakeBody.some(
        (segment) => segment.x === newPosition.x && segment.y === newPosition.y
      );
    } while (isOnSnake);

    this.position = newPosition;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.fillStyle = '#e74c3c';
    ctx.beginPath();
    ctx.arc(
      this.position.x * this.cellSize + this.cellSize / 2,
      this.position.y * this.cellSize + this.cellSize / 2,
      this.cellSize / 2 - 2,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }
}
