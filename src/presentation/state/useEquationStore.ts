import { create } from 'zustand';
import type { Equation } from '../../core/entities/Equation';
import { v4 as uuidv4 } from 'uuid';

interface EquationState {
    equations: Equation[];

    // Actions
    addEquation: (expression?: string) => void;
    updateEquation: (id: string, updates: Partial<Equation>) => void;
    removeEquation: (id: string) => void;
    toggleVisibility: (id: string) => void;
}

const DEFAULT_COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#ff0000', '#0000ff'];

export const useEquationStore = create<EquationState>((set) => ({
    equations: [
        { id: '1', expression: 'x^2', color: '#8884d8', isVisible: true },
    ],

    addEquation: (expression = '') => set((state) => ({
        equations: [
            ...state.equations,
            {
                id: uuidv4(),
                expression,
                color: DEFAULT_COLORS[state.equations.length % DEFAULT_COLORS.length],
                isVisible: true
            }
        ]
    })),

    updateEquation: (id, updates) => set((state) => ({
        equations: state.equations.map(eq =>
            eq.id === id ? { ...eq, ...updates } : eq
        )
    })),

    removeEquation: (id) => set((state) => ({
        equations: state.equations.filter(eq => eq.id !== id)
    })),

    toggleVisibility: (id) => set((state) => ({
        equations: state.equations.map(eq =>
            eq.id === id ? { ...eq, isVisible: !eq.isVisible } : eq
        )
    }))
}));
