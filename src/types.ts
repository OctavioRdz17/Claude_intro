export interface Position {
  x: number;
  y: number;
}

export enum Direction {
  UP = 'UP',
  DOWN = 'DOWN',
  LEFT = 'LEFT',
  RIGHT = 'RIGHT',
}

export interface GameConfig {
  canvasWidth: number;
  canvasHeight: number;
  cellSize: number;
  initialSpeed: number;
}

export const DEFAULT_CONFIG: GameConfig = {
  canvasWidth: 400,
  canvasHeight: 400,
  cellSize: 20,
  initialSpeed: 150,
};
