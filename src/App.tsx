
import { PlotterContainer } from './presentation/plotter/PlotterContainer';
import { EquationInput } from './presentation/editor/EquationInput';

function App() {
  return (
    <div className="min-h-screen p-8 font-sans text-gray-800 flex flex-col items-center">
      <div className="w-full max-w-5xl space-y-8">

        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            Advanced Math Plotter
          </h1>
          <p className="text-gray-500">
            Professional Grade 2D & 3D Mathematical Visualization
          </p>
        </div>

        {/* Main Content Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel: Controls */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold mb-4 border-b pb-2">Equation Editor</h2>
              <EquationInput />
            </div>

            <div className="bg-blue-50 p-4 rounded-lg text-sm text-blue-800">
              <h3 className="font-bold mb-1">Tips:</h3>
              <ul className="list-disc pl-4 space-y-1">
                <li>Use <b>x</b> for 2D variables</li>
                <li>Use <b>x</b> and <b>y</b> for 3D variables</li>
                <li>Try: <code>sin(x) * x</code></li>
                <li>Try 3D: <code>sin(x) * cos(y)</code></li>
              </ul>
            </div>
          </div>

          {/* Right Panel: Plotter */}
          <div className="lg:col-span-2">
            <PlotterContainer />
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
