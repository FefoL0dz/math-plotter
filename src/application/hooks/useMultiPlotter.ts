import { useMemo } from 'react';
import { useEquationStore } from '../../presentation/state/useEquationStore';
import { mathEngine } from '../../core/di/services';

export const useMultiPlotter = (xMin: number, xMax: number, resolution: number = 200) => {
    const equations = useEquationStore(state => state.equations);

    const plotData = useMemo(() => {
        // 1. Create the X-axis "spine"
        // We calculate the X steps once
        const step = (xMax - xMin) / resolution;
        const dataPoints: any[] = [];

        for (let i = 0; i <= resolution; i++) {
            const x = xMin + (i * step);
            // Initialize the data object for this X
            const point: Record<string, number | null> = { x };

            dataPoints.push(point);
        }

        // 2. Populate Y values for each visible equation
        equations.forEach(eq => {
            if (!eq.isVisible || !eq.expression) return;

            dataPoints.forEach(point => {
                // Reuse our existing singleton sampler logic or direct evaluate
                const y = mathEngine.evaluate(eq.expression, { x: point.x });

                // Handle Math errors
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                (point as any)[eq.id] = (isFinite(y) && !isNaN(y)) ? y : null;
            });
        });

        return dataPoints;
    }, [equations, xMin, xMax, resolution]);

    return plotData;
};
