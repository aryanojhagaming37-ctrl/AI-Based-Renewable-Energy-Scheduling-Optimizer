import React, { useState } from "react";
import { Layout } from "@/src/components/Layout";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, Zap, Activity, Thermometer, Wind, Sun, Clock, Battery, Droplets, Leaf } from "lucide-react";
import { predictEnergy } from "@/src/lib/api";

const PREDICTION_ICONS: Record<string, any> = {
  "Use Renewable": Sun,
  "Store Excess": Battery,
  "Use Battery": Zap,
  "Use Grid": Activity,
  "Reduce Load": Clock,
  "Use Backup": Thermometer
};

export function Predict() {
  const [inputs, setInputs] = useState({
    temp: 25,
    solar: 800,
    wind: 5.5,
    hour: 12,
    battery: 65,
    hydro: 0.8,
    biomass: true
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handlePredict = async () => {
    setLoading(true);
    setResult(null);
    try {
      const res = await predictEnergy(inputs);
      setTimeout(() => { // Add a slight delay for dramatic AI effect
        setResult(res);
        setLoading(false);
      }, 1200);
    } catch (e) {
      console.error(e);
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setInputs(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : Number(value)
    }));
  };

  return (
    <Layout title="Predict & Control">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Input Panel */}
        <div className="glass p-8 relative">
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
              <Cpu className="h-6 w-6 text-emerald-400" />
              <span>Prediction Parameters</span>
            </h3>
            <p className="text-slate-400 mt-2 text-sm">Input environmental and system variables to predict energy generation and get AI scheduling decisions.</p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 flex items-center space-x-2">
                  <Thermometer className="h-4 w-4 text-slate-400" /> <span>Temperature (°C)</span>
                </label>
                <input 
                  type="number" name="temp" value={inputs.temp} onChange={handleInputChange}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-100 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all font-mono"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 flex items-center space-x-2">
                  <Sun className="h-4 w-4 text-slate-400" /> <span>Solar Irradiance (W/m²)</span>
                </label>
                <input 
                  type="number" name="solar" value={inputs.solar} onChange={handleInputChange}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-100 focus:outline-none focus:border-emerald-500/50 transition-all font-mono"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 flex items-center space-x-2">
                  <Wind className="h-4 w-4 text-slate-400" /> <span>Wind Speed (m/s)</span>
                </label>
                <input 
                  type="number" name="wind" value={inputs.wind} onChange={handleInputChange}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-100 focus:outline-none focus:border-emerald-500/50 transition-all font-mono"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-slate-400" /> <span>Hour of Day (0-23)</span>
                </label>
                <input 
                  type="number" name="hour" value={inputs.hour} onChange={handleInputChange} min="0" max="23"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-100 focus:outline-none focus:border-emerald-500/50 transition-all font-mono"
                />
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-800">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-slate-300 flex items-center space-x-2">
                    <Battery className="h-4 w-4 text-slate-400" /> <span>Initial Battery Level (%)</span>
                  </label>
                  <span className="text-slate-400 font-mono text-sm">{inputs.battery}%</span>
                </div>
                <input 
                  type="range" name="battery" value={inputs.battery} onChange={handleInputChange} min="0" max="100"
                  className="w-full accent-emerald-500 h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-slate-300 flex items-center space-x-2">
                    <Droplets className="h-4 w-4 text-slate-400" /> <span>Hydro Flow Rate (0.0 - 1.0)</span>
                  </label>
                  <span className="text-slate-400 font-mono text-sm">{inputs.hydro.toFixed(1)}</span>
                </div>
                <input 
                  type="range" name="hydro" value={inputs.hydro} onChange={handleInputChange} min="0" max="1" step="0.1"
                  className="w-full accent-emerald-500 h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800">
               <label className="flex items-center justify-between p-4 bg-slate-800/30 border border-slate-700/50 rounded-xl cursor-pointer hover:bg-slate-800/50 transition-all">
                  <div className="flex items-center space-x-3">
                    <Leaf className="h-5 w-5 text-emerald-400" />
                    <div>
                      <div className="font-medium text-slate-200">Biomass Generator</div>
                      <div className="text-xs text-slate-400">Toggle active status of the biomass plant</div>
                    </div>
                  </div>
                  <div className={`w-12 h-6 rounded-full transition-colors relative ${inputs.biomass ? 'bg-emerald-500' : 'bg-slate-700'}`}>
                    <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${inputs.biomass ? 'translate-x-6' : 'translate-x-0'}`} />
                  </div>
                  <input type="checkbox" name="biomass" checked={inputs.biomass} onChange={handleInputChange} className="hidden" />
               </label>
            </div>

            <button 
              onClick={handlePredict}
              disabled={loading}
              className="btn-neon w-full py-4 mt-6 text-sm flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <div className="h-5 w-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <Cpu className="h-5 w-5" />
                  <span>Run AI Prediction</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results Panel */}
        <div className="glass p-8 min-h-[500px] flex flex-col relative overflow-hidden self-start">
          <div className="mb-8 z-10">
            <h3 className="text-xl font-bold text-slate-100">Prediction Results</h3>
            <p className="text-slate-400 mt-2 text-sm">AI-generated scheduling decision and output estimates.</p>
          </div>

          <div className="flex-1 flex flex-col justify-center items-center z-10 w-full relative">
             <AnimatePresence mode="wait">
               {loading ? (
                 <motion.div 
                   key="loading"
                   initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                   className="flex flex-col items-center space-y-6"
                 >
                    <div className="relative">
                      <div className="h-24 w-24 border-4 border-emerald-500/20 rounded-full" />
                      <div className="absolute top-0 left-0 h-24 w-24 border-4 border-emerald-500 rounded-full border-t-transparent border-b-transparent animate-spin" />
                      <Cpu className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-8 w-8 text-emerald-400 animate-pulse" />
                    </div>
                    <p className="text-emerald-400 font-mono tracking-widest text-sm animate-pulse">ANALYZING GRID DATA...</p>
                 </motion.div>
               ) : result ? (
                 <motion.div 
                   key="result"
                   initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                   className="w-full space-y-6"
                 >
                    <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-6 flex items-center space-x-6 backdrop-blur-md">
                      <div className="bg-emerald-500 p-4 rounded-full text-slate-950 shadow-[0_0_20px_rgba(52,211,153,0.4)]">
                        {(() => {
                           const Icon = PREDICTION_ICONS[result.optimal_action] || Cpu;
                           return <Icon className="h-8 w-8" />;
                        })()}
                      </div>
                      <div>
                        <p className="text-emerald-400/80 text-sm font-bold tracking-wider mb-1">OPTIMAL DECISION</p>
                        <h2 className="text-3xl font-black text-slate-100">{result.optimal_action}</h2>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                        <p className="text-slate-400 text-sm mb-1">Estimated Generation</p>
                        <p className="text-2xl font-bold text-slate-200 font-mono">
                          {Math.round(result.energy_generated)} <span className="text-sm text-slate-500">kWh</span>
                        </p>
                      </div>
                      <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                        <p className="text-slate-400 text-sm mb-1">Estimated Demand</p>
                        <p className="text-2xl font-bold text-slate-200 font-mono">
                          {Math.round(result.demand)} <span className="text-sm text-slate-500">kWh</span>
                        </p>
                      </div>
                    </div>
                 </motion.div>
               ) : (
                 <motion.div 
                   key="empty"
                   initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                   className="flex flex-col items-center text-slate-500 space-y-4 text-center max-w-sm"
                 >
                   <Cpu className="h-16 w-16 opacity-20" />
                   <p>Enter parameters and run prediction to see AI scheduling decisions.</p>
                 </motion.div>
               )}
             </AnimatePresence>
          </div>

          {result && !loading && (
            <div className="absolute inset-0 bg-emerald-500/5 blur-[100px] pointer-events-none" />
          )}
        </div>

      </div>
    </Layout>
  );
}
