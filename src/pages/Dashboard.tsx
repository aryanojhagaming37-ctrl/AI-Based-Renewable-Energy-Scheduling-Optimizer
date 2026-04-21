import { Layout } from "@/src/components/Layout";
import { useEffect, useState } from "react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import { Zap, Activity, IndianRupee, Leaf, Info, BatteryCharging, BatteryWarning } from "lucide-react";
import { motion } from "motion/react";

const STATS = [
  { label: "Today's Generation", icon: Zap, color: "text-emerald-400", bg: "bg-emerald-500/10", valueKey: "gen", unit: " kWh", desc: "Total renewable output" },
  { label: "Current Demand", icon: Activity, color: "text-blue-400", bg: "bg-blue-500/10", valueKey: "demand", unit: " kWh", desc: "Grid load requirement" },
  { label: "Cost Savings", icon: IndianRupee, color: "text-emerald-400", bg: "bg-emerald-500/10", valueKey: "savings", prefix: "₹", unit: "", desc: "Saved vs grid power" },
  { label: "CO₂ Prevented", icon: Leaf, color: "text-emerald-400", bg: "bg-emerald-500/10", valueKey: "co2", unit: " kg", desc: "Carbon offset today" },
];

export function Dashboard() {
  const [data, setData] = useState({
    gen: 1248.4,
    demand: 842.1,
    savings: 4250,
    co2: 156.3,
    battery: 78.4,
    mix: [
      { name: "Solar", value: 45, color: "#eab308" },
      { name: "Wind", value: 30, color: "#3b82f6" },
      { name: "Hydro", value: 15, color: "#22c55e" },
      { name: "Biomass", value: 10, color: "#f97316" },
    ]
  });

  useEffect(() => {
    // Fake real-time data generator
    const interval = setInterval(() => {
      setData(prev => {
        const genChange = (Math.random() - 0.5) * 50;
        const demChange = (Math.random() - 0.5) * 40;
        
        let newGen = prev.gen + genChange;
        let newDem = prev.demand + demChange;
        
        const newSavings = prev.savings + (newGen * 0.01);
        const newCo2 = prev.co2 + (newGen * 0.0008);
        
        let newBattery = prev.battery + ((newGen - newDem) * 0.005);
        newBattery = Math.max(0, Math.min(100, newBattery));

        // Randomize mix slightly
        let newMix = prev.mix.map(m => ({ ...m, value: Math.max(0, m.value + (Math.random() - 0.5) * 5) }));
        const totalMix = newMix.reduce((a, b) => a + b.value, 0);
        newMix = newMix.map(m => ({ ...m, value: (m.value / totalMix) * 100 }));

        return {
          gen: newGen,
          demand: newDem,
          savings: newSavings,
          co2: newCo2,
          battery: newBattery,
          mix: newMix
        };
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Layout title="System Dashboard">
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass p-5 neon-border">
            <div className="text-xs text-slate-400 uppercase font-bold mb-1">Generation</div>
            <div className="stat-val">{data.gen.toFixed(1)} <span className="text-sm font-normal text-slate-500">kWh</span></div>
            <div className="text-[10px] text-green-500 mt-2">↑ 12% from yesterday</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass p-5">
            <div className="text-xs text-slate-400 uppercase font-bold mb-1">Current Demand</div>
            <div className="stat-val">{data.demand.toFixed(1)} <span className="text-sm font-normal text-slate-500">kWh</span></div>
            <div className="text-[10px] text-amber-400 mt-2">System operating at 67%</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass p-5">
            <div className="text-xs text-slate-400 uppercase font-bold mb-1">Cost Savings</div>
            <div className="stat-val">₹ {data.savings.toFixed(0)} <span className="text-sm font-normal text-slate-500">INR</span></div>
            <div className="text-[10px] text-green-500 mt-2">Estimated daily net gain</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass p-5">
            <div className="text-xs text-slate-400 uppercase font-bold mb-1">CO₂ Prevented</div>
            <div className="stat-val">{data.co2.toFixed(1)} <span className="text-sm font-normal text-slate-500">kg</span></div>
            <div className="text-[10px] text-blue-400 mt-2">Equivalent to 8 trees</div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Energy Mix Chart */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="lg:col-span-2 glass p-6 h-[400px] flex flex-col"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">Real-Time Energy Mix</h3>
            </div>
            <div className="flex-1 flex items-center">
              <div className="w-1/2 h-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data.mix}
                      innerRadius={80}
                      outerRadius={110}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {data.mix.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value: number) => `${value.toFixed(1)}%`}
                      contentStyle={{ backgroundColor: 'rgba(30,41,59,0.8)', borderColor: 'rgba(255,255,255,0.1)', color: '#f1f5f9', borderRadius: '8px', backdropFilter: 'blur(12px)' }}
                      itemStyle={{ color: '#e2e8f0' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="w-1/2 flex flex-col space-y-4 pr-4">
                {data.mix.map(source => (
                  <div key={source.name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: source.color }} />
                      <span className="text-slate-300 font-medium text-sm">{source.name}</span>
                    </div>
                    <span className="text-slate-200 font-mono text-sm">{source.value.toFixed(1)}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="space-y-6">
            {/* Recommendations Panel */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
              className="glass p-6 h-full flex flex-col"
            >
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 mb-6">AI Recommendation</h3>
              <div className="flex-1 space-y-3">
                <div className="bg-slate-900/50 p-4 rounded-lg flex items-center border border-slate-800">
                  <div className="mr-4 p-2 bg-green-500/20 rounded">🤖</div>
                  <div>
                    <p className="text-xs font-bold text-green-400 uppercase">System Optimal</p>
                    <p className="text-xs text-slate-300 mt-1">Solar peaking in 45 mins. Prioritize battery charging and heavy appliance usage now.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Global Footer / Action Bar for Dashboard */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mt-6 flex flex-wrap space-y-4 sm:space-y-0 space-x-0 lg:space-x-4 items-center justify-between glass px-6 py-4">
          <div className="flex items-center space-x-6">
            <div className="space-y-1">
              <p className="text-[10px] text-slate-500 uppercase">Storage Status</p>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-bold text-slate-100">{data.battery.toFixed(1)}%</span>
                <div className="w-32 progress-container">
                  <div className="progress-bar" style={{ width: `${data.battery}%` }}></div>
                </div>
              </div>
            </div>
            <div className="border-l border-slate-700 h-8 hidden sm:block"></div>
            <div className="space-y-1 hidden sm:block">
              <p className="text-[10px] text-slate-500 uppercase">Current Action</p>
              <p className="text-sm font-bold text-green-400">STORE EXCESS ENERGY</p>
            </div>
          </div>
          <button className="btn-neon">RUN AI PREDICTION</button>
        </motion.div>
      </div>
    </Layout>
  );
}
