import React, { useState } from "react";
import { Layout } from "@/src/components/Layout";
import { motion, AnimatePresence } from "motion/react";
import { Play } from "lucide-react";
import { simulateEnergy } from "@/src/lib/api";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Area, AreaChart } from "recharts";

export function Simulate() {
  const [inputs, setInputs] = useState({
    days: 1,
    temp: 25,
    wind: 6,
    solar: 700,
    initial_battery: 50
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSimulate = async () => {
    setLoading(true);
    try {
      const res = await simulateEnergy(inputs);
      setTimeout(() => {
        setResult(res);
        setLoading(false);
      }, 1000);
    } catch (e) {
      console.error(e);
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputs({ ...inputs, [e.target.name]: Number(e.target.value) });
  };

  return (
    <Layout title="24h Simulation">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Controls */}
        <div className="glass p-6 flex flex-wrap items-end gap-6">
          <div className="flex-1 min-w-[120px] space-y-2">
            <label className="text-xs font-medium text-slate-400">DAYS TO SIMULATE</label>
            <input type="number" name="days" value={inputs.days} onChange={handleChange} className="w-full bg-[#020617] border border-slate-700/50 rounded-lg px-4 py-2.5 text-slate-100 font-mono focus:border-emerald-500/50 outline-none" />
          </div>
          <div className="flex-1 min-w-[120px] space-y-2">
            <label className="text-xs font-medium text-slate-400">AVG TEMP (°C)</label>
            <input type="number" name="temp" value={inputs.temp} onChange={handleChange} className="w-full bg-[#020617] border border-slate-700/50 rounded-lg px-4 py-2.5 text-slate-100 font-mono focus:border-emerald-500/50 outline-none" />
          </div>
          <div className="flex-1 min-w-[120px] space-y-2">
            <label className="text-xs font-medium text-slate-400">AVG WIND (M/S)</label>
            <input type="number" name="wind" value={inputs.wind} onChange={handleChange} className="w-full bg-[#020617] border border-slate-700/50 rounded-lg px-4 py-2.5 text-slate-100 font-mono focus:border-emerald-500/50 outline-none" />
          </div>
          <div className="flex-1 min-w-[120px] space-y-2">
            <label className="text-xs font-medium text-slate-400">AVG SOLAR (W/M²)</label>
            <input type="number" name="solar" value={inputs.solar} onChange={handleChange} className="w-full bg-[#020617] border border-slate-700/50 rounded-lg px-4 py-2.5 text-slate-100 font-mono focus:border-emerald-500/50 outline-none" />
          </div>
          <div className="flex-1 min-w-[120px] space-y-2">
            <label className="text-xs font-medium text-slate-400">INIT BATTERY (%)</label>
            <input type="number" name="initial_battery" value={inputs.initial_battery} onChange={handleChange} className="w-full bg-[#020617] border border-slate-700/50 rounded-lg px-4 py-2.5 text-slate-100 font-mono focus:border-emerald-500/50 outline-none" />
          </div>
          <button 
            onClick={handleSimulate} disabled={loading}
            className="btn-neon flex-1 min-w-[150px] py-3.5 flex items-center justify-center space-x-2"
          >
            {loading ? <div className="h-4 w-4 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" /> : <Play className="h-4 w-4" />}
            <span>RUN ENGINE</span>
          </button>
        </div>

        <AnimatePresence mode="popLayout">
          {result && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              
              {/* Output Cards */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <div className="glass p-4">
                  <p className="text-xs text-slate-400 font-bold tracking-wide uppercase mb-1">Total Gen</p>
                  <p className="stat-val neon-text">{result.total_generation} <span className="text-sm font-normal text-slate-500">kWh</span></p>
                </div>
                <div className="glass p-4">
                  <p className="text-xs text-slate-400 font-bold tracking-wide uppercase mb-1">Total Demand</p>
                  <p className="stat-val text-blue-400">{result.total_demand} <span className="text-sm font-normal text-slate-500">kWh</span></p>
                </div>
                <div className="glass p-4">
                  <p className="text-xs text-slate-400 font-bold tracking-wide uppercase mb-1">Grid Used</p>
                  <p className="stat-val text-orange-400">{result.grid_used} <span className="text-sm font-normal text-slate-500">kWh</span></p>
                </div>
                <div className="glass p-4">
                  <p className="text-xs text-slate-400 font-bold tracking-wide uppercase mb-1">Cost Saved</p>
                  <p className="stat-val neon-text">₹{result.cost_saved}</p>
                </div>
                <div className="glass p-4">
                  <p className="text-xs text-slate-400 font-bold tracking-wide uppercase mb-1">Efficiency</p>
                  <p className="stat-val">{result.efficiency}%</p>
                </div>
                <div className="glass p-4">
                  <p className="text-xs text-slate-400 font-bold tracking-wide uppercase mb-1">Utilization</p>
                  <p className="stat-val">{result.utilization}%</p>
                </div>
              </div>

              {/* Chart */}
              <div className="glass p-6">
                <div className="mb-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">Generation vs Demand (24h)</h3>
                </div>
                <div className="h-80 w-full border-b border-l border-slate-700/50 relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={result.hourly_data.map((d: any) => ({ ...d, hourLabel: `${d.hour}h` }))}>
                      <defs>
                        <linearGradient id="colorGen" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                      <XAxis dataKey="hourLabel" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                      <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: 'rgba(30,41,59,0.8)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', color: '#f1f5f9', backdropFilter: 'blur(12px)' }}
                        itemStyle={{ color: '#e2e8f0' }}
                      />
                      <Legend iconType="circle" />
                      <Area type="monotone" dataKey="generation" name="Generation (kWh)" stroke="#22c55e" fillOpacity={1} fill="url(#colorGen)" strokeWidth={2} />
                      <Line type="monotone" dataKey="demand" name="Demand (kWh)" stroke="#f59e0b" strokeWidth={2} strokeDasharray="4 4" dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
