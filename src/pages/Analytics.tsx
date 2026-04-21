import { Layout } from "@/src/components/Layout";
import { useEffect, useState } from "react";
import { getAnalytics } from "@/src/lib/api";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip as RechartsTooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { motion } from "motion/react";

const COLORS = ['#eab308', '#3b82f6', '#22c55e', '#f97316'];
const BAR_COLORS = ['#3b82f6', '#22c55e', '#eab308', '#64748b', '#f97316', '#ef4444'];

export function Analytics() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    getAnalytics().then(setData);
  }, []);

  if (!data) return <Layout title="Analytics"><div className="animate-pulse h-full w-full bg-slate-900/20 rounded-xl"></div></Layout>;

  return (
    <Layout title="Analytics">
      <div className="max-w-7xl mx-auto space-y-8">
        
        <div className="mb-4">
          <h2 className="text-xl font-semibold text-slate-100">System Analytics</h2>
          <p className="text-sm text-slate-400">Historical performance insights based on 7-day aggregated data model.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass p-5">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Cost Reduction</p>
            <p className="stat-val neon-text mb-1">{data.cost_reduction.toFixed(1)}%</p>
            <p className="text-[10px] text-slate-500 uppercase">vs traditional grid logic</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass p-5">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Total CO₂ Saved</p>
            <p className="stat-val text-blue-400 mb-1">{data.co2_saved} <span className="text-sm font-normal text-slate-500">kg</span></p>
            <p className="text-[10px] text-slate-500 uppercase">emissions prevented</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass p-5">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Renewable Util.</p>
            <p className="stat-val text-slate-100 mb-1">{data.renewable_utilization.toFixed(1)}%</p>
            <p className="text-[10px] text-slate-500 uppercase">generated power used/stored</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass p-5">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Peak Hours Avoided</p>
            <p className="stat-val text-orange-400 mb-1">{data.peak_hours_avoided}</p>
            <p className="text-[10px] text-slate-500 uppercase">hours covered by battery/renewables</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass p-6">
            <div className="mb-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">Energy Source Breakdown</h3>
              <p className="text-xs text-slate-400 mt-1">Total generation divided by source over period.</p>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={data.energy_breakdown} innerRadius={80} outerRadius={110} paddingAngle={5} dataKey="value" stroke="none">
                    {data.energy_breakdown.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip contentStyle={{ backgroundColor: 'rgba(30,41,59,0.8)', borderColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)' }} itemStyle={{ color: '#e2e8f0' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center space-x-6 mt-4">
              {data.energy_breakdown.map((entry: any, i: number) => (
                <div key={entry.name} className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                  <span className="text-xs text-slate-300 uppercase">{entry.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="glass p-6">
            <div className="mb-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">AI Scheduling Decisions</h3>
              <p className="text-xs text-slate-400 mt-1">Distribution of actions taken by the intelligence engine.</p>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.decisions} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                  <XAxis type="number" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} width={100} />
                  <RechartsTooltip cursor={{ fill: 'rgba(30,41,59,0.5)' }} contentStyle={{ backgroundColor: 'rgba(30,41,59,0.8)', borderColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)' }} itemStyle={{ color: '#e2e8f0' }} />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {data.decisions.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={BAR_COLORS[index % BAR_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

        </div>
      </div>
    </Layout>
  );
}
