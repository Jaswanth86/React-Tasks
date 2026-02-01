import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Clock } from 'lucide-react';

const CountdownTimer = () => {
  const [initialSeconds, setInitialSeconds] = useState(10);
  const [timeLeft, setTimeLeft] = useState(10000); // milliseconds
  const [status, setStatus] = useState('idle'); // idle, running, paused, completed
  const [inputValue, setInputValue] = useState('10');
  const intervalRef = useRef(null);

  // Load timer state from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('timer_state');
    if (saved) {
      try {
        const { remaining, timerStatus, lastUpdated, initial } = JSON.parse(saved);
        
        if (timerStatus === 'running') {
          const elapsed = Date.now() - lastUpdated;
          const newTimeLeft = Math.max(0, remaining - elapsed);
          
          setTimeLeft(newTimeLeft);
          setInitialSeconds(initial);
          setInputValue(initial.toString());
          
          if (newTimeLeft > 0) {
            setStatus('running');
          } else {
            setStatus('completed');
            localStorage.removeItem('timer_state');
          }
        } else if (timerStatus === 'paused') {
          setTimeLeft(remaining);
          setInitialSeconds(initial);
          setInputValue(initial.toString());
          setStatus('paused');
        }
      } catch (error) {
        console.error('Error loading timer state:', error);
      }
    }
  }, []);

  // Save timer state to localStorage
  useEffect(() => {
    if (status === 'running' || status === 'paused') {
      localStorage.setItem('timer_state', JSON.stringify({
        remaining: timeLeft,
        timerStatus: status,
        lastUpdated: Date.now(),
        initial: initialSeconds
      }));
    } else if (status === 'idle' || status === 'completed') {
      localStorage.removeItem('timer_state');
    }
  }, [timeLeft, status, initialSeconds]);

  // Timer countdown logic
  useEffect(() => {
    if (status === 'running') {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          const newTime = prev - 10;
          if (newTime <= 0) {
            clearInterval(intervalRef.current);
            setStatus('completed');
            return 0;
          }
          return newTime;
        });
      }, 10);

      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      };
    }
  }, [status]);

  const handleStart = () => {
    setTimeLeft(initialSeconds * 1000);
    setStatus('running');
  };

  const handlePause = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    setStatus('paused');
  };

  const handleResume = () => {
    setStatus('running');
  };

  const handleReset = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    setTimeLeft(initialSeconds * 1000);
    setStatus('idle');
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    const numValue = parseInt(value);
    if (numValue > 0 && !isNaN(numValue)) {
      setInitialSeconds(numValue);
      if (status === 'idle') {
        setTimeLeft(numValue * 1000);
      }
    }
  };

  const formatTime = (milliseconds) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const ms = Math.floor((milliseconds % 1000) / 10);

    return {
      hours: hours.toString().padStart(2, '0'),
      minutes: minutes.toString().padStart(2, '0'),
      seconds: seconds.toString().padStart(2, '0'),
      milliseconds: ms.toString().padStart(2, '0')
    };
  };

  const time = formatTime(timeLeft);

  const getStatusColor = () => {
    switch (status) {
      case 'running':
        return 'text-emerald-600';
      case 'paused':
        return 'text-amber-600';
      case 'completed':
        return 'text-rose-600';
      default:
        return 'text-slate-600';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'running':
        return 'Running';
      case 'paused':
        return 'Paused';
      case 'completed':
        return 'Completed';
      default:
        return 'Ready';
    }
  };

  const progress = initialSeconds > 0 ? ((timeLeft / (initialSeconds * 1000)) * 100) : 0;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-slate-200">
        <h2 className="text-4xl font-bold text-slate-800 mb-2">Countdown Timer</h2>
        <p className="text-slate-600 mb-8">Precision timing with millisecond accuracy and persistence</p>

        <div className="mb-8">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Initial Time (seconds)
          </label>
          <input
            type="number"
            min="1"
            value={inputValue}
            onChange={handleInputChange}
            disabled={status === 'running' || status === 'paused'}
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 disabled:bg-slate-100 disabled:cursor-not-allowed text-lg"
            placeholder="Enter seconds"
          />
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Clock className={`w-6 h-6 ${getStatusColor()}`} />
              <span className={`text-lg font-semibold ${getStatusColor()}`}>
                {getStatusText()}
              </span>
            </div>
            <div className="text-sm text-slate-500">
              Initial: {initialSeconds}s
            </div>
          </div>

          <div className="bg-slate-100 rounded-xl p-8 mb-4">
            <div className="flex items-center justify-center gap-2 font-mono">
              <div className="text-center">
                <div className="text-6xl font-bold text-slate-800">{time.hours}</div>
                <div className="text-xs text-slate-500 mt-1">HOURS</div>
              </div>
              <div className="text-5xl font-bold text-slate-400 pb-6">:</div>
              <div className="text-center">
                <div className="text-6xl font-bold text-slate-800">{time.minutes}</div>
                <div className="text-xs text-slate-500 mt-1">MINUTES</div>
              </div>
              <div className="text-5xl font-bold text-slate-400 pb-6">:</div>
              <div className="text-center">
                <div className="text-6xl font-bold text-slate-800">{time.seconds}</div>
                <div className="text-xs text-slate-500 mt-1">SECONDS</div>
              </div>
              <div className="text-5xl font-bold text-slate-400 pb-6">.</div>
              <div className="text-center">
                <div className="text-6xl font-bold text-slate-800">{time.milliseconds}</div>
                <div className="text-xs text-slate-500 mt-1">MS</div>
              </div>
            </div>
          </div>

          <div className="w-full h-4 bg-slate-200 rounded-full overflow-hidden shadow-inner mb-6">
            <div
              className={`h-full transition-all duration-100 ${
                progress > 50 ? 'bg-emerald-500' : progress > 20 ? 'bg-amber-500' : 'bg-rose-500'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>

          {status === 'completed' && (
            <div className="bg-rose-50 border-2 border-rose-200 rounded-xl p-6 text-center mb-6">
              <p className="text-2xl font-bold text-rose-600">⏰ Time's up!</p>
            </div>
          )}
        </div>

        <div className="flex gap-3 flex-wrap">
          {status === 'idle' && (
            <button
              onClick={handleStart}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium"
            >
              <Play className="w-5 h-5" />
              Start
            </button>
          )}

          {status === 'running' && (
            <button
              onClick={handlePause}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors font-medium"
            >
              <Pause className="w-5 h-5" />
              Pause
            </button>
          )}

          {status === 'paused' && (
            <button
              onClick={handleResume}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium"
            >
              <Play className="w-5 h-5" />
              Resume
            </button>
          )}

          {(status === 'running' || status === 'paused' || status === 'completed') && (
            <button
              onClick={handleReset}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors font-medium"
            >
              <RotateCcw className="w-5 h-5" />
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CountdownTimer;