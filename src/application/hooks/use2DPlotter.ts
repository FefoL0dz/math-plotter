import { useState, useEffect } from 'react';
import type { Point2D } from '../../core/interfaces/IMathEngine';
import { sampler2D } from '../../core/di/services'; // Dependency

interface PlotterConfig {
    xMin: number;
    xMax: number;
    resolution?: number; // Default 500
}

export const use2DPlotter = (expression: string, config: PlotterConfig) => {
    const [data, setData] = useState<Point2D[]>([]);
    const [isValid, setIsValid] = useState(true);

    // Debounce value to prevent lag while typing
    const [debouncedExpression, setDebouncedExpression] = useState(expression);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedExpression(expression);
        }, 300); // Wait 300ms after user stops typing

        return () => clearTimeout(handler);
    }, [expression]);

    // The actual data generation logic
    useEffect(() => {
        if (!debouncedExpression) return;

        // 1. Generate Data
        const resolution = config.resolution || 500;
        const points = sampler2D.sample(
            debouncedExpression,
            config.xMin,
            config.xMax,
            resolution
        );

        // 2. Validate Result
        // If the array is empty or contains only nulls/NaNs (and resolution was > 0), handle error state
        // Note: A line of 1/x might have 1 null, but other valid points.
        const hasValidPoints = points.some(p => p.y !== null);

        if (points.length === 0 || !hasValidPoints) {
            // If user typed empty string or purely invalid math, isValid = false from sampler check or empty
            // Actually LinearSampler returns points with y=null if evaluate fails or NaN.
            // So checking length is not enough. We check if ALL are null.
            setIsValid(hasValidPoints);
            if (hasValidPoints) {
                setData(points);
            } else {
                setData([]);
            }
        } else {
            setIsValid(true);
            setData(points);
        }
    }, [debouncedExpression, config.xMin, config.xMax, config.resolution]);

    return { data, isValid };
};
