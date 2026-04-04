# 🧭 PathCorrect – GPS Map-Matching Simulator

Interactive simulator demonstrating why GPS map-matching fails in dense urban environments due to geometric ambiguity.

**[Live Simulator](https://pathcorrect-ozw4.vercel.app)** | **[Technical Deep Dive (Medium)](https://medium.com)** | **[GitHub](https://github.com/fzbassam/pathcorrect)**

---

## 🚨 The Problem: Model Brittleness

In open terrain, GPS accuracy is ±5m.  
In urban canyons, multipath errors and signal attenuation drop this to **±50m–100m**.

While modern navigation systems use **Hidden Markov Models (HMMs)** to "snap" noisy points to a road network, they fail catastrophically when parallel roads are too close together.

PathCorrect visualizes the **"Ghost Re-route"**—the moment where transition probabilities become mathematically identical, causing the algorithm to oscillate between two equally plausible road hypotheses.

---

## 🛠️ How It Works

The simulator runs a real-time spatial inference pipeline:

1. **Ground Truth Generation** – Defines a precise path on the OSM network
2. **Noise Injection** – Applies Gaussian noise to simulate picowatt signal attenuation and multipath interference  
3. **Kalman Filtering** – Implements a recursive Bayesian filter to smooth the x,y trajectory
4. **HMM Snapping** (Map-Matching) – Attempts to resolve the most probable state (road segment) based on emission and transition probabilities

---

## 🚀 Tech Stack

| Component | Technology |
|-----------|------------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript |
| **GIS Engine** | Leaflet.js + Turf.js |
| **Styling** | Tailwind CSS v4 |
| **Algorithms** | Custom Kalman Filter + OSRM API |
| **Deployment** | Vercel |

---

## 📥 Quick Start
```bash
# Clone the repository
git clone https://github.com/fzbassam/pathcorrect.git
cd pathcorrect

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the simulator.

---

## 📈 Key Concepts

- **Signal-to-Noise Ratio (SNR)**: Simulating urban GPS interference
- **Geometric Ambiguity**: The physical limit where signal processing fails
- **Model Brittleness**: Why "perfect" algorithms fail under specific environmental constraints
- **Hidden Markov Models**: State-space inference for navigation

---

## 🎓 The Indrive Story

I ordered an Indrive and confirmed my location precisely. The driver ended up 10km away on a completely different road. That experience led me to understand—and visualize—the fundamental limits of GPS navigation in cities.

---

## 📝 License

MIT License – Built for the GIS and Data Science community.

---

## 👤 Author

**Fatima Zahra Bassam** (@ma_medenexpo)  
GitHub: [@fzbassam](https://github.com/fzbassam)

---

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.