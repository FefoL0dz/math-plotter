export interface Equation {
    id: string;
    expression: string; // e.g. "x^2 + 5"
    color: string;      // Hex code
    isVisible: boolean;
    label?: string;     // User defined name
}
