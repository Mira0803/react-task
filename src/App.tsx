import { useState } from "react";
import JobList from "./components/JobList";
import jobs from "./data/jobs";
import { FaSearch, FaBriefcase, FaUserCheck } from "react-icons/fa";


const filters = ["All", "Full-time", "Part-time", "Contract"] as const;
type Filter = (typeof filters)[number];

export default function App() {
  const [filter, setFilter] = useState<Filter>("All");
  const [search, setSearch] = useState("");

  const filtered = jobs.filter((j) => {
    const matchType = filter === "All" || j.type === filter;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      j.title.toLowerCase().includes(q) ||
      j.company.toLowerCase().includes(q) ||
      j.location.toLowerCase().includes(q);
    return matchType && matchSearch;
  });

  return (
    <div className="app">

      {/* Hero */}
      <header className="hero">
        {/* Decorative blobs */}
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
        <div className="hero-blob hero-blob-3" />

        <div className="hero-inner">
          {/* LEFT column */}
          <div className="hero-left">
            <span className="hero-pill animate-fade-up" style={{ animationDelay: "0s" }}>
              🇳🇬 You need a job?
            </span>

            <h1 className="hero-title animate-fade-up" style={{ animationDelay: "0.12s" }}>
              Let's find your<br />
              <span className="hero-title--accent">Dream Job</span>
            </h1>

            <p className="hero-subtitle animate-fade-up" style={{ animationDelay: "0.22s" }}>
              We post new job updates here every day. We guide
              you to find the perfect role across Nigeria.
            </p>

            {/* Search bar */}
            <div className="hero-search animate-fade-up" style={{ animationDelay: "0.32s" }}>
              <button className="hero-search-btn" aria-label="Search">
                <FaSearch size={16} color="#fff" />
              </button>
              <input
                className="hero-search-input"
                placeholder="Search jobs here…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Trusted by logos */}
            <div className="hero-trusted animate-fade-up" style={{ animationDelay: "0.42s" }}>
              <span className="hero-trusted-label">Featured by:</span>
              <div className="hero-logos">
                <span className="hero-logo-item">⊞ Microsoft</span>
                <span className="hero-logo-item">◬ Bissell</span>
                <span className="hero-logo-item">◎ GoDaddy</span>
                <span className="hero-logo-item">⌂ Airbnb</span>
              </div>
            </div>
          </div>

          {/* RIGHT column */}
          <div className="hero-right">

              {/* Avatar placeholder */}
              <div className="hero-avatar">
                  <img src="hero-img.JPG" alt="hero-img" className="hero-avatar-inner" />
              </div>
      

            {/* Floating stat cards */}
            <div className="hero-stat hero-stat-top animate-float-card" style={{ animationDelay: "0.2s" }}>
              <div className="hero-stat-icon">
                <FaBriefcase size={18} color="#2a52be" />
              </div>
              <span className="hero-stat-label">Daily Jobs Updates</span>
            </div>

            <div className="hero-stat hero-stat-bottom animate-float-card" style={{ animationDelay: "0.5s" }}>
              <div className="hero-stat-icon">
                <FaUserCheck size={18} color="#2a52be" />
              </div>
              <div>
                <div className="hero-stat-number">24,300+</div>
                <div className="hero-stat-label">Candidates got jobs from our website</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="main">
        <div className="filter-bar">
          <span className="filter-bar-label">Filter:</span>
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`filter-btn ${filter === f ? "filter-btn-active" : ""}`}
            >
              {f}
            </button>
          ))}
          <span className="filter-bar-count">
            {filtered.length} listing{filtered.length !== 1 ? "s" : ""} found
          </span>
        </div>

        <JobList jobs={filtered} />
      </main>
    </div>
  );
}