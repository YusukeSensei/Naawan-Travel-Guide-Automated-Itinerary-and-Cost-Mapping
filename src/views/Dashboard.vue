<template>
  <main class="dashboard-main">
    <h1 class="dashboard-h1">Dashboard Overview</h1>
    <div class="dashboard-welcome">Welcome back, Maria Santos • Monday, December 29, 2025</div>
    <div class="dashboard-cards">
      <div class="dashboard-card dashboard-card-visitors">
        <div class="card-icon"><span class="icon-visitors"></span></div>
        <div class="card-label">Total Visitors</div>
        <div class="card-value">575</div>
        <div class="card-desc">Across all destinations</div>
        <span class="card-badge">2025</span>
      </div>
      <div class="dashboard-card dashboard-card-destinations">
        <div class="card-icon"><span class="icon-destinations"></span></div>
        <div class="card-label">Total Destinations</div>
        <div class="card-value">13</div>
        <div class="card-desc">Tourist spots</div>
        <span class="card-badge card-badge-green">Active</span>
      </div>
      <div class="dashboard-card dashboard-card-most">
        <div class="card-icon"><span class="icon-most"></span></div>
        <div class="card-label">Most Visited</div>
        <div class="card-value card-value-bold">Bolyok Spring</div>
        <div class="card-desc">121 visitors</div>
        <span class="card-badge card-badge-orange">Top</span>
      </div>
    </div>
    <section class="dashboard-trends">
      <div class="trends-title">Visitor Trends 2025</div>
      <div class="trends-desc">Monthly visitor statistics across all destinations</div>
      <div class="trends-chart">
        <!-- Simple bar chart using divs -->
        <div class="bar-chart">
          <div class="bar" style="height: 60%"><span>Jan</span></div>
          <div class="bar" style="height: 55%"><span>Feb</span></div>
          <div class="bar" style="height: 70%"><span>Mar</span></div>
          <div class="bar" style="height: 75%"><span>Apr</span></div>
          <div class="bar" style="height: 80%"><span>May</span></div>
          <div class="bar" style="height: 78%"><span>Jun</span></div>
          <div class="bar" style="height: 85%"><span>Jul</span></div>
          <div class="bar" style="height: 80%"><span>Aug</span></div>
          <div class="bar" style="height: 78%"><span>Sep</span></div>
          <div class="bar" style="height: 75%"><span>Oct</span></div>
        </div>
      </div>
    </section>
    <section class="dashboard-records">
      <div class="records-title">Recent Visitor Records</div>
      <div class="records-desc">Latest visitor check-ins</div>
      <div class="records-list">
        <div class="record-item">
          <span class="record-circle">T</span>
          <div class="record-info">
            <div class="record-name">Tan Solo Traveler</div>
            <div class="record-spot">Mahangub Water Park</div>
          </div>
          <div class="record-meta">1 visitor<br /><span class="record-date">10/12/2025</span></div>
        </div>
        <div class="record-item">
          <span class="record-circle">B</span>
          <div class="record-info">
            <div class="record-name">Bautista Extended Family</div>
            <div class="record-spot">Mahangub Water Park</div>
          </div>
          <div class="record-meta">18 visitors<br /><span class="record-date">10/11/2025</span></div>
        </div>
        <div class="record-item">
          <span class="record-circle">L</span>
          <div class="record-info">
            <div class="record-name">Lee Couple</div>
            <div class="record-spot">Mahangub Water Park</div>
          </div>
          <div class="record-meta">2 visitors<br /><span class="record-date">10/11/2025</span></div>
        </div>
        <div class="record-item">
          <span class="record-circle">S</span>
          <div class="record-info">
            <div class="record-name">Santos Youth Group</div>
            <div class="record-spot">Mahangub Water Park</div>
          </div>
          <div class="record-meta">12 visitors<br /><span class="record-date">10/10/2025</span></div>
        </div>
        <div class="record-item">
          <span class="record-circle">J</span>
          <div class="record-info">
            <div class="record-name">Johnson Backpackers</div>
            <div class="record-spot">Mahangub Water Park</div>
          </div>
          <div class="record-meta">4 visitors<br /><span class="record-date">10/10/2025</span></div>
        </div>
      </div>
    </section>
    <footer class="dashboard-footer">
      © 2025 Municipality of Naawan Tourism Office. All rights reserved.
    </footer>

    </main>
</template>


<style>
.dashboard-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #222;
}
.dashboard-sub {
  font-size: 0.95rem;
  color: #666;
}
.dashboard-user-group {
  display: flex;
  align-items: center;
  gap: 18px;
}
.dashboard-notif {
  position: relative;
}
.notif-icon {
  display: inline-block;
  width: 22px;
  height: 22px;
  background: url('data:image/svg+xml;utf8,<svg width="22" height="22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11 2a6 6 0 0 1 6 6v3.5c0 .38.21.73.55.9l1.45.72a1 1 0 0 1-.45 1.9H3a1 1 0 0 1-.45-1.9l1.45-.72A1 1 0 0 0 5 11.5V8a6 6 0 0 1 6-6Z" fill="%23666"/><circle cx="11" cy="18" r="2" fill="%23666"/></svg>') center/cover no-repeat;
}
.notif-badge {
  position: absolute;
  top: -6px;
  right: -8px;
  background: #e53e3e;
  color: #fff;
  font-size: 0.8rem;
  font-weight: 700;
  border-radius: 50%;
  padding: 2px 7px;
}
.dashboard-user {
  display: flex;
  align-items: center;
  gap: 10px;
}
.user-circle {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #f3f3f3;
  color: #222;
  font-weight: 700;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #ccc;
}
.user-info {
  display: flex;
  flex-direction: column;
}
.user-name {
  font-weight: 600;
  color: #222;
}
.user-role {
  font-size: 0.9rem;
  color: #666;
}
.dashboard-main {
  padding: 32px 32px 0 32px;
}
.dashboard-h1 {
  font-size: 2rem;
  font-weight: 700;
  color: #222;
  margin-bottom: 2px;
}
.dashboard-welcome {
  color: #666;
  font-size: 1.05rem;
  margin-bottom: 24px;
}
.dashboard-cards {
  display: flex;
  gap: 24px;
  margin-bottom: 32px;
}
.dashboard-card {
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 4px 18px rgba(0,0,0,0.08);
  padding: 24px 28px 18px 28px;
  flex: 1;
  min-width: 220px;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.card-icon {
  font-size: 2rem;
  margin-bottom: 8px;
}
.icon-visitors {
  display: inline-block;
  width: 32px;
  height: 32px;
  background: #e0edff;
  border-radius: 50%;
}
.icon-destinations {
  display: inline-block;
  width: 32px;
  height: 32px;
  background: #e6fbe6;
  border-radius: 50%;
}
.icon-most {
  display: inline-block;
  width: 32px;
  height: 32px;
  background: #fff6e6;
  border-radius: 50%;
}
.card-label {
  color: #666;
  font-size: 1rem;
}
.card-value {
  font-size: 2.1rem;
  font-weight: 700;
  color: #222;
}
.card-value-bold {
  font-size: 1.25rem;
  font-weight: 700;
  color: #222;
}
.card-desc {
  color: #666;
  font-size: 0.95rem;
}
.card-badge {
  position: absolute;
  top: 18px;
  right: 18px;
  background: #e0edff;
  color: #3b6b3b;
  font-size: 0.85rem;
  font-weight: 600;
  border-radius: 12px;
  padding: 3px 14px;
}
.card-badge-green {
  background: #e6fbe6;
  color: #2b8a3e;
}
.card-badge-orange {
  background: #fff6e6;
  color: #e69a2b;
}
.dashboard-trends {
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 4px 18px rgba(0,0,0,0.08);
  padding: 24px 28px 18px 28px;
  margin-bottom: 32px;
}
.trends-title {
  font-size: 1.15rem;
  font-weight: 600;
  color: #222;
}
.trends-desc {
  color: #666;
  font-size: 0.95rem;
  margin-bottom: 18px;
}
.trends-chart {
  width: 100%;
  overflow-x: auto;
}
.bar-chart {
  display: flex;
  align-items: flex-end;
  gap: 18px;
  height: 220px;
  padding-bottom: 18px;
}
.bar {
  background: #2563eb;
  width: 38px;
  border-radius: 8px 8px 0 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  color: #fff;
  font-size: 0.9rem;
  position: relative;
}
.bar span {
  margin-top: 8px;
  color: #222;
  font-size: 0.85rem;
}
.dashboard-records {
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 4px 18px rgba(0,0,0,0.08);
  padding: 24px 28px 18px 28px;
  margin-bottom: 32px;
}
.records-title {
  font-size: 1.15rem;
  font-weight: 600;
  color: #222;
}
.records-desc {
  color: #666;
  font-size: 0.95rem;
  margin-bottom: 18px;
}
.records-list {
  margin-top: 8px;
}
.record-item {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
}
.record-circle {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #e0edff;
  color: #2563eb;
  font-weight: 700;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
}
.record-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.record-name {
  font-weight: 600;
  color: #222;
}
.record-spot {
  font-size: 0.95rem;
  color: #666;
}
.record-meta {
  text-align: right;
  font-size: 0.95rem;
  color: #222;
}
.record-date {
  color: #666;
  font-size: 0.85rem;
}
.dashboard-footer {
  text-align: center;
  color: #666;
  font-size: 0.95rem;
  margin: 32px 0 0 0;
}
</style>
