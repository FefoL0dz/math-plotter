
import { useEquationStore } from '../state/useEquationStore';

export const EquationInput = () => {
    const { equations, addEquation, updateEquation, removeEquation, toggleVisibility } = useEquationStore();

    return (
        <div className="flex flex-col gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="font-semibold text-gray-700">Equations</h3>
            <div className="flex flex-col gap-2 max-h-60 overflow-y-auto pr-2">
                {equations.map(eq => (
                    <div key={eq.id} className="flex items-center gap-2 group">
                        <input
                            type="checkbox"
                            checked={eq.isVisible}
                            onChange={() => toggleVisibility(eq.id)}
                            className="cursor-pointer"
                        />
                        <div className="w-4 h-4 rounded-full flex-shrink-0" style={{ backgroundColor: eq.color }}></div>
                        <input
                            type="text"
                            className="flex-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                            value={eq.expression}
                            placeholder="e.g. x^2"
                            onChange={(e) => updateEquation(eq.id, { expression: e.target.value })}
                        />
                        <button
                            onClick={() => removeEquation(eq.id)}
                            className="p-2 text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                            title="Remove"
                        >
                            ✕
                        </button>
                    </div>
                ))}
            </div>

            <button
                onClick={() => addEquation("")}
                className="self-start px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
            >
                + Add Equation
            </button>
        </div>
    );
};
