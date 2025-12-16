import { useState } from 'react';
import { TwoDimensionalPlot } from './TwoDimensionalPlot';
import { ThreeDimensionalPlot } from './ThreeDimensionalPlot';
import { useMultiPlotter } from '../../application/hooks/useMultiPlotter';

export const PlotterContainer = () => {
    const [mode, setMode] = useState<'2D' | '3D'>('2D');
    const [range, setRange] = useState({ min: -10, max: 10 });

    // Data is only needed for 2D. 3D manages its own evaluation for surface generation.
    // We compute it here if mode is 2D.
    const plotData = useMultiPlotter(range.min, range.max, 500);

    return (
        <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center">
                <div className="flex bg-gray-100 p-1 rounded-lg">
                    <button
                        onClick={() => setMode('2D')}
                        className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${mode === '2D' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
                    >
                        2D Plotter
                    </button>
                    <button
                        onClick={() => setMode('3D')}
                        className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${mode === '3D' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
                    >
                        3D Surface
                    </button>
                </div>

                {mode === '2D' && (
                    <div className="flex gap-2 text-sm">
                        <button
                            onClick={() => setRange(r => ({ min: r.min - 5, max: r.max + 5 }))}
                            className="px-3 py-1.5 bg-white border border-gray-300 rounded hover:bg-gray-50 text-gray-700"
                        >
                            Zoom Out
                        </button>
                        <button
                            onClick={() => setRange(r => ({ min: r.min + 5, max: r.max - 5 }))}
                            className="px-3 py-1.5 bg-white border border-gray-300 rounded hover:bg-gray-50 text-gray-700"
                        >
                            Zoom In
                        </button>
                    </div>
                )}
            </div>

            {mode === '2D' ? (
                <TwoDimensionalPlot data={plotData} xDomain={[range.min, range.max]} />
            ) : (
                <ThreeDimensionalPlot />
            )}
        </div>
    );
};
