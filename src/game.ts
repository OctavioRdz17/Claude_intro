import { Snake } from './snake';
import { Food } from './food';
import { Direction, GameConfig, DEFAULT_CONFIG } from './types';

export class Game {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private snake: Snake;
  private food: Food;
  private score: number;
  private gameLoop: number | null;
  private isGameOver: boolean;
  private config: GameConfig;
  private scoreElement: HTMLElement | null;

  constructor(canvasId: string, config: GameConfig = DEFAULT_CONFIG) {
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement;
    if (!canvas) {
      throw new Error(`Canvas with id "${canvasId}" not found`);
    }

    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not get 2D context');
    }
    this.ctx = ctx;

    this.config = config;
    this.canvas.width = config.canvasWidth;
    this.canvas.height = config.canvasHeight;

    this.snake = new Snake(
      config.cellSize,
      config.canvasWidth,
      config.canvasHeight
    );
    this.food = new Food(
      config.cellSize,
      config.canvasWidth,
      config.canvasHeight
    );

    this.score = 0;
    this.gameLoop = null;
    this.isGameOver = false;
    this.scoreElement = document.getElementById('score');

    this.setupControls();
    this.food.spawn(this.snake.body);
  }

  private setupControls(): void {
    document.addEventListener('keydown', (e) => {
      switch (e.key) {
        case 'ArrowUp':
          this.snake.setDirection(Direction.UP);
          e.preventDefault();
          break;
        case 'ArrowDown':
          this.snake.setDirection(Direction.DOWN);
          e.preventDefault();
          break;
        case 'ArrowLeft':
          this.snake.setDirection(Direction.LEFT);
          e.preventDefault();
          break;
        case 'ArrowRight':
          this.snake.setDirection(Direction.RIGHT);
          e.preventDefault();
          break;
        case 'r':
        case 'R':
          this.restart();
          break;
      }
    });

    const restartBtn = document.getElementById('restart-btn');
    if (restartBtn) {
      restartBtn.addEventListener('click', () => this.restart());
    }
  }

  private update(): void {
    if (this.isGameOver) return;

    this.snake.move();

    if (this.snake.checkWallCollision() || this.snake.checkSelfCollision()) {
      this.gameOver();
      return;
    }

    const head = this.snake.getHead();
    if (head.x === this.food.position.x && head.y === this.food.position.y) {
      this.snake.grow();
      this.score += 10;
      this.updateScore();
      this.food.spawn(this.snake.body);
    }
  }

  private draw(): void {
    this.ctx.fillStyle = '#1a1a2e';
    this.ctx.fillRect(0, 0, this.config.canvasWidth, this.config.canvasHeight);

    this.drawGrid();
    this.food.draw(this.ctx);
    this.snake.draw(this.ctx);

    if (this.isGameOver) {
      this.drawGameOver();
    }
  }

  private drawGrid(): void {
    this.ctx.strokeStyle = '#252542';
    this.ctx.lineWidth = 0.5;

    for (let x = 0; x <= this.config.canvasWidth; x += this.config.cellSize) {
      this.ctx.beginPath();
      this.ctx.moveTo(x, 0);
      this.ctx.lineTo(x, this.config.canvasHeight);
      this.ctx.stroke();
    }

    for (let y = 0; y <= this.config.canvasHeight; y += this.config.cellSize) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(this.config.canvasWidth, y);
      this.ctx.stroke();
    }
  }

  private drawGameOver(): void {
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    this.ctx.fillRect(0, 0, this.config.canvasWidth, this.config.canvasHeight);

    this.ctx.fillStyle = '#fff';
    this.ctx.font = 'bold 30px Arial';
    this.ctx.textAlign = 'center';
    this.ctx.fillText(
      'Game Over',
      this.config.canvasWidth / 2,
      this.config.canvasHeight / 2 - 20
    );

    this.ctx.font = '20px Arial';
    this.ctx.fillText(
      `Puntuacion: ${this.score}`,
      this.config.canvasWidth / 2,
      this.config.canvasHeight / 2 + 20
    );

    this.ctx.font = '16px Arial';
    this.ctx.fillText(
      'Presiona R para reiniciar',
      this.config.canvasWidth / 2,
      this.config.canvasHeight / 2 + 60
    );
  }

  private updateScore(): void {
    if (this.scoreElement) {
      this.scoreElement.textContent = this.score.toString();
    }
  }

  private gameOver(): void {
    this.isGameOver = true;
    if (this.gameLoop !== null) {
      clearInterval(this.gameLoop);
      this.gameLoop = null;
    }
    this.draw();
  }

  restart(): void {
    if (this.gameLoop !== null) {
      clearInterval(this.gameLoop);
    }
    this.snake.reset();
    this.food.spawn(this.snake.body);
    this.score = 0;
    this.updateScore();
    this.isGameOver = false;
    this.start();
  }

  start(): void {
    if (this.gameLoop !== null) return;

    this.gameLoop = window.setInterval(() => {
      this.update();
      this.draw();
    }, this.config.initialSpeed);

    this.draw();
  }
}
