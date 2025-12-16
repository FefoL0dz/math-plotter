import * as math from 'mathjs';
import type { IMathEngine } from '../../core/interfaces/IMathEngine';

export class MathJsService implements IMathEngine {
    isValid(expression: string): boolean {
        if (!expression.trim()) return false;
        try {
            // Attempt to compile. If it fails, it throws.
            math.compile(expression);
            return true;
        } catch (e) {
            return false;
        }
    }

    evaluate(expression: string, scope: Record<string, number>): number {
        try {
            const code = math.compile(expression);
            const result = code.evaluate(scope);

            // Ensure we handle complex numbers or unexpected types
            if (typeof result === 'number') return result;
            return NaN;
        } catch (error) {
            return NaN;
        }
    }
}
