export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  cover?: string; // optional image shown on the /projects card
};

export const projects: Project[] = [
  {
    slug: "high-performance-cpp-orderbook",
    title: "High-Performance C++ Orderbook",
    category: "Systems",
    description:
      "A thread-safe order matching engine in modern C++26 with price-time priority, five order types, and a live terminal market view. ~1.3M ops/s sustained, sub-microsecond median latency.",
    tags: ["C++26", "Multithreading", "Order Matching", "Market Microstructure"],
    cover: "/images/projects/high-performance-cpp-orderbook/cover-dashboard.png",
  },
  {
    slug: "montecarlo-simulation",
    title: "Monte Carlo Simulation Engine",
    category: "Systems",
    description:
      "A multi-threaded C++17 engine pricing options under five stochastic models (GBM, Heston, Merton, CIR, multi-asset) with variance reduction and a full VaR/CVaR risk suite. ~130M paths/sec on 8 cores.",
    tags: ["C++17", "Monte Carlo", "Multithreading", "Quant Finance"],
    cover: "/images/projects/montecarlo-simulation/cover-paths.png",
  },
  {
    slug: "timeseries-forecasting-weather",
    title: "ARIMA and XGBoost Time Series Forecasting",
    category: "Data & ML",
    description:
      "ARIMA and XGBoost models forecasting Italian energy load and solar generation from historical time series data, compared on RMSE, MAE and R².",
    tags: ["Python", "ARIMA", "XGBoost", "Time Series"],
    cover: "/images/projects/timeseries-forecasting-weather/cover-load.png",
  },
];
