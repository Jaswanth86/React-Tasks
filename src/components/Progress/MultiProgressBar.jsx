import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const MultiProgressBar = () => {
  const [inputs, setInputs] = useState([50, 30, 70]);

  const addInput = () => {
    if (inputs.length < 10) {
      setInputs([...inputs, 0]);
    }
  };

  const removeInput = (index) => {
    if (inputs.length > 1) {
      setInputs(inputs.filter((_, i) => i !== index));
    }
  };

  const updateInput = (index, value) => {
    const numValue = parseInt(value) || 0;
    const clampedValue = Math.max(0, Math.min(100, numValue));
    const newInputs = [...inputs];
    newInputs[index] = clampedValue;
    setInputs(newInputs);
  };

  const getMainProgress = () => {
    if (inputs.length === 0) return 0;
    const sum = inputs.reduce((acc, val) => acc + val, 0);
    return Math.round(sum / inputs.length);
  };

  const getProgressColor = (value) => {
    if (value < 40) return 'bg-rose-500';
    if (value < 70) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  const mainProgress = getMainProgress();

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-slate-200">
        <h2 className="text-4xl font-bold text-slate-800 mb-2">Progress Tracker</h2>
        <p className="text-slate-600 mb-8">Track multiple progress indicators with dynamic averaging</p>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-slate-700">Main Progress</h3>
            <span className="text-3xl font-bold text-slate-800">{mainProgress}%</span>
          </div>
          <div className="w-full h-12 bg-slate-200 rounded-full overflow-hidden shadow-inner">
            <div
              className={`h-full progress-transition ${getProgressColor(mainProgress)} flex items-center justify-end pr-4`}
              style={{ width: `${mainProgress}%` }}
            >
              {mainProgress > 10 && (
                <span className="text-white font-bold text-sm">{mainProgress}%</span>
              )}
            </div>
          </div>
          <p className="text-sm text-slate-500 mt-2">
            Average of {inputs.length} indicator{inputs.length !== 1 ? 's' : ''}
          </p>
        </div>

        <div className="space-y-4 mb-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-700">Individual Indicators</h3>
            <button
              onClick={addInput}
              disabled={inputs.length >= 10}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                inputs.length >= 10
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-slate-800 text-white hover:bg-slate-700'
              }`}
            >
              <Plus className="w-4 h-4" />
              Add Indicator
            </button>
          </div>

          {inputs.map((value, index) => (
            <div key={index} className="bg-slate-50 rounded-xl p-4 border border-slate-200">
              <div className="flex items-center gap-4 mb-3">
                <div className="flex-1 flex items-center gap-3">
                  <label className="text-sm font-medium text-slate-700 w-24">
                    Indicator {index + 1}
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={value}
                    onChange={(e) => updateInput(index, e.target.value)}
                    className="w-24 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 text-center font-semibold"
                  />
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={value}
                    onChange={(e) => updateInput(index, e.target.value)}
                    className="flex-1"
                  />
                  <span className="text-lg font-bold text-slate-800 w-12 text-right">{value}%</span>
                </div>
                {inputs.length > 1 && (
                  <button
                    onClick={() => removeInput(index)}
                    className="p-2 text-rose-500 hover:bg-rose-100 rounded-lg transition-colors"
                    aria-label="Remove indicator"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                )}
              </div>
              <div className="w-full h-6 bg-slate-200 rounded-full overflow-hidden shadow-inner">
                <div
                  className={`h-full progress-transition ${getProgressColor(value)}`}
                  style={{ width: `${value}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 p-4 bg-slate-100 rounded-xl">
          <div className="text-center">
            <p className="text-sm text-slate-600">Minimum</p>
            <p className="text-2xl font-bold text-slate-800">{Math.min(...inputs)}%</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-slate-600">Average</p>
            <p className="text-2xl font-bold text-slate-800">{mainProgress}%</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-slate-600">Maximum</p>
            <p className="text-2xl font-bold text-slate-800">{Math.max(...inputs)}%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MultiProgressBar;