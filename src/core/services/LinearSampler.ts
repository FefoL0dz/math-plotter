import type { IMathEngine, ISampler, Point2D } from '../interfaces/IMathEngine';

export class LinearSampler implements ISampler {
    private mathEngine: IMathEngine;

    constructor(mathEngine: IMathEngine) {
        this.mathEngine = mathEngine;
    }

    sample(
        expression: string,
        xMin: number,
        xMax: number,
        resolution: number
    ): Point2D[] {
        const data: Point2D[] = [];

        // Prevent division by zero or invalid ranges
        if (xMin >= xMax || resolution <= 0) return [];

        const step = (xMax - xMin) / resolution;

        for (let i = 0; i <= resolution; i++) {
            const x = xMin + (i * step);

            // Evaluate y = f(x)
            let y: number | null = this.mathEngine.evaluate(expression, { x });

            // Data Cleaning: Recharts doesn't like Infinity or NaN
            if (!isFinite(y) || isNaN(y)) {
                y = null;
            }

            data.push({ x, y });
        }

        return data;
    }
}
