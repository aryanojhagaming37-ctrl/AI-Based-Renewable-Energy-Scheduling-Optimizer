import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  
  app.post("/api/predict", (req, res) => {
    const { temp, solar, wind, hour, battery, hydro, biomass } = req.body;
    
    // AI Mock Logic based on requirements:
    // High solar -> prioritize solar
    // High wind -> wind usage
    // Battery > 60% -> store excess
    // Battery < 30% -> use grid or backup
    // Peak hours (18 - 22) -> reduce load
    
    let decision = "Use Renewable";
    let energy_generated = (solar * 0.5) + (wind * 10) + (hydro * 100);
    if (biomass) energy_generated += 500;
    
    let demand = 1200 + (hour >= 18 && hour <= 22 ? 500 : 0) + (temp > 30 ? 300 : 0);
    
    if (battery < 30) {
      decision = "Use Grid";
    } else if (hour >= 18 && hour <= 22) {
      decision = "Reduce Load";
    } else if (battery > 60 && energy_generated > demand) {
      decision = "Store Excess";
    } else if (solar > 600 || wind > 8) {
      decision = "Use Renewable";
    } else if (battery >= 30) {
      decision = "Use Battery";
    }

    res.json({
      energy_generated,
      demand,
      optimal_action: decision
    });
  });

  app.post("/api/simulate", (req, res) => {
    const { days, temp, wind, solar, initial_battery } = req.body;
    
    let total_gen = 0;
    let total_demand = 0;
    let grid_used = 0;
    let hourly_data = [];

    const hours = days * 24;
    let current_battery = initial_battery;

    for (let i = 0; i < hours; i++) {
        const h = i % 24;
        const cur_solar = h >= 6 && h <= 18 ? solar * (1 - Math.abs(12 - h)/6) : 0;
        const gen = (cur_solar * 0.5) + (wind * 10) + 100;
        const dem = 1000 + (h >= 18 && h <= 22 ? 400 : 0) + (temp > 28 ? 200 : 0) + (Math.random() * 100);
        
        total_gen += gen;
        total_demand += dem;

        let diff = gen - dem;
        if (diff > 0) {
            current_battery = Math.min(100, current_battery + (diff / 50));
        } else {
            if (current_battery > 20) {
                current_battery -= (Math.abs(diff) / 50);
            } else {
                grid_used += Math.abs(diff);
            }
        }
        
        if (i < 24) {
            hourly_data.push({
                hour: h,
                generation: Math.round(gen),
                demand: Math.round(dem)
            });
        }
    }

    const cost_saved = total_gen * 10; // Rs 10 per unit saved
    const efficiency = Math.min(100, Math.max(0, (total_gen / total_demand) * 100));

    res.json({
      total_generation: Math.round(total_gen),
      total_demand: Math.round(total_demand),
      grid_used: Math.round(grid_used),
      cost_saved: Math.round(cost_saved),
      efficiency: efficiency.toFixed(1),
      utilization: efficiency > 100 ? 100 : efficiency.toFixed(1),
      hourly_data
    });
  });

  app.get("/api/analytics", (req, res) => {
    res.json({
      cost_reduction: 83.0,
      co2_saved: 7738,
      renewable_utilization: 100.0,
      peak_hours_avoided: 4,
      energy_breakdown: [
        { name: "Solar", value: 300 },
        { name: "Wind", value: 400 },
        { name: "Hydro", value: 200 },
        { name: "Biomass", value: 100 }
      ],
      decisions: [
        { name: "Store Excess", value: 60 },
        { name: "Use Renewable", value: 20 },
        { name: "Use Battery", value: 62 },
        { name: "Reduce Load", value: 5 },
        { name: "Use Grid", value: 20 },
        { name: "Use Backup", value: 3 }
      ]
    });
  });

  // Vite Integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // For Express 4
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
