export interface Point2D {
  x: number;
  y: number | null; // null allows Recharts to create gaps
}

export interface IMathEngine {
  /**
   * Validates if the string is a valid mathematical expression
   */
  isValid(expression: string): boolean;

  /**
   * Evaluates an expression for a specific variable value
   * e.g., evaluate('x^2', { x: 2 }) returns 4
   */
  evaluate(expression: string, scope: Record<string, number>): number;
}

export interface ISampler {
  /**
   * Generates a dataset for a given range and resolution
   */
  sample(
    expression: string,
    xMin: number,
    xMax: number,
    resolution: number
  ): Point2D[];
}
