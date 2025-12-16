import React from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    ReferenceLine,
    Legend
} from 'recharts';
import { useEquationStore } from '../state/useEquationStore';

// We use 'any' for data because it has dynamic keys (eq.id)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
interface TwoDimensionalPlotProps {
    data: any[];
    xDomain: [number, number]; // [min, max]
}

export const TwoDimensionalPlot: React.FC<TwoDimensionalPlotProps> = ({
    data,
    xDomain
}) => {
    const equations = useEquationStore(state => state.equations);

    return (
        <div className="w-full h-[500px] bg-white rounded-lg shadow-md p-4">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

                    {/* X Axis: Fixed to the domain we requested in the Sampler */}
                    <XAxis
                        dataKey="x"
                        type="number"
                        domain={xDomain}
                        tickFormatter={(tick) => tick.toFixed(1)}
                        allowDataOverflow={true}
                    />

                    {/* Y Axis: Auto-scale usually works best */}
                    <YAxis
                        allowDataOverflow={false}
                    />

                    {/* Highlights X and Y axis lines (x=0, y=0) */}
                    <ReferenceLine x={0} stroke="#000" strokeOpacity={0.5} />
                    <ReferenceLine y={0} stroke="#000" strokeOpacity={0.5} />

                    <Tooltip
                        labelFormatter={(label) => `x: ${Number(label).toFixed(3)}`}
                        formatter={(value: number | undefined, name: string | number | undefined) => {
                            if (value === undefined) return ['', String(name)];
                            const id = String(name);
                            const eq = equations.find(e => e.id === id);
                            return [value.toFixed(3), eq ? eq.expression : id];
                        }}
                        contentStyle={{ backgroundColor: '#f3f4f6', borderRadius: '8px' }}
                    />
                    <Legend formatter={(id) => {
                        const eq = equations.find(e => e.id === id);
                        return eq ? eq.expression : id;
                    }} />

                    {/* Render a Line for each visible equation */}
                    {equations.map(eq => (
                        eq.isVisible && (
                            <Line
                                key={eq.id}
                                type="monotone"
                                dataKey={eq.id}
                                stroke={eq.color}
                                strokeWidth={2}
                                dot={false}
                                activeDot={{ r: 6 }}
                                connectNulls={false}
                                isAnimationActive={false}
                            />
                        )
                    ))}
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};
