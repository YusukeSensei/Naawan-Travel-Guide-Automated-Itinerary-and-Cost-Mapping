<template>
  <div class="visitor-records-wrapper">
    <div class="visitor-header">
      <div>
        <div class="visitor-title">Visitor Records</div>
        <div class="visitor-sub">View and track visitor information from QR code check-ins</div>
      </div>
      <button class="visitor-realtime-btn"><span class="dot"></span> Real-time updates active</button>
    </div>
    <div class="visitor-search-filter">
      <div class="visitor-search-group">
        <label>Search Visitor</label>
        <input class="visitor-search-input" placeholder="Search by name..." />
      </div>
      <div class="visitor-search-group">
        <label>Destination</label>
        <select class="visitor-search-input">
          <option>All Destinations</option>
        </select>
      </div>
      <div class="visitor-search-group">
        <label>Date</label>
        <input class="visitor-search-input" type="date" />
      </div>
    </div>
    <div class="visitor-table-card">
      <div class="visitor-table-title">Visitor Records (81)</div>
      <table class="visitor-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Visitor Name</th>
            <th>Destination</th>
            <th>Group Size</th>
            <th>Gender</th>
            <th>Residence</th>
            <th>Remarks</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="record in records" :key="record.id">
            <td>{{ record.date }}</td>
            <td>{{ record.name }}</td>
            <td>{{ record.destination }}</td>
            <td>{{ record.groupSize }}</td>
            <td>{{ record.gender }}</td>
            <td>
              <span v-if="record.residenceType === 'Foreign'" class="visitor-badge foreign">Foreign</span>
              <span v-else-if="record.residenceType === 'Other Province'" class="visitor-badge province">Other Province</span>
              <span v-else class="visitor-badge">Local</span>
              <div class="visitor-residence-detail">{{ record.residence }}</div>
            </td>
            <td>{{ record.remarks }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
const records = [
  { id: 1, date: '12/29/2025', name: 'Amanda Torres', destination: 'Kanapulan Waterfall', groupSize: 5, gender: 'M: 0 | F: 5', residenceType: 'Foreign', residence: 'United States', remarks: 'Awesome place! Great for weekend getaways.' },
  { id: 2, date: '12/29/2025', name: 'Johnson Backpackers', destination: 'Kanapulan Waterfall', groupSize: 8, gender: 'M: 2 | F: 6', residenceType: 'Foreign', residence: 'Japan', remarks: 'Poor facilities, very crowded during our visit.' },
  { id: 3, date: '12/29/2025', name: 'Villanueva Team Building', destination: 'Bolyok Spring', groupSize: 7, gender: 'M: 4 | F: 3', residenceType: 'Other Province', residence: 'Manila, Metro Manila', remarks: 'It was fine, nothing too special but not bad either.' },
  { id: 4, date: '12/29/2025', name: 'Kim Family', destination: 'Elsons peak', groupSize: 3, gender: 'M: 0 | F: 3', residenceType: 'Foreign', residence: 'Japan', remarks: 'Acceptable destination, met basic expectations.' },
  { id: 5, date: '12/29/2025', name: 'Reyes Family', destination: 'Berteri Resort', groupSize: 5, gender: 'M: 4 | F: 1', residenceType: 'Other Province', residence: 'Manila, Metro Manila', remarks: 'Dirty surroundings, needs better maintenance.' },
  { id: 6, date: '12/29/2025', name: 'Amanda Torres', destination: 'Berteri Resort', groupSize: 5, gender: 'M: 1 | F: 4', residenceType: 'Other Province', residence: 'Cebu City, Cebu', remarks: 'Fantastic spot! The staff were very friendly and helpful.' },
  { id: 7, date: '12/29/2025', name: 'Patel Family', destination: 'Mahangub Water Park', groupSize: 5, gender: 'M: 4 | F: 1', residenceType: 'Foreign', residence: 'South Korea', remarks: 'Great experience! The place was beautiful and well-maintained.' },
  { id: 8, date: '12/29/2025', name: 'Fernandez Family', destination: 'Elsons peak', groupSize: 6, gender: 'M: 2 | F: 4', residenceType: 'Foreign', residence: 'United States', remarks: 'Nice place, but could use better parking facilities.' },
];
</script>

<style scoped>
.visitor-records-wrapper {
  background: #f7f8fa;
  min-height: 100vh;
  width: 100vw;
  padding: 0 0 32px 0;
}
.visitor-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 32px 32px 0 32px;
}
.visitor-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #222;
}
.visitor-sub {
  color: #888;
  font-size: 1.05rem;
  margin-top: 2px;
}
.visitor-realtime-btn {
  background: #e6fbe6;
  color: #2b8a3e;
  font-size: 1.05rem;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  padding: 8px 18px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.visitor-realtime-btn .dot {
  width: 10px;
  height: 10px;
  background: #22c55e;
  border-radius: 50%;
  display: inline-block;
}
.visitor-search-filter {
  display: flex;
  gap: 24px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  padding: 24px 32px;
  margin: 24px 32px 0 32px;
}
.visitor-search-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}
.visitor-search-input {
  background: #f7f8fa;
  border: none;
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 1.05rem;
  color: #222;
  outline: none;
}
.visitor-table-card {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  margin: 32px 32px 0 32px;
  padding: 24px 24px 18px 24px;
}
.visitor-table-title {
  font-size: 1.15rem;
  font-weight: 600;
  color: #222;
  margin-bottom: 12px;
}
.visitor-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 1.05rem;
}
.visitor-table th, .visitor-table td {
  padding: 10px 12px;
  text-align: left;
  border-bottom: 1px solid #f0f0f0;
}
.visitor-table th {
  color: #888;
  font-weight: 600;
  background: #f7f8fa;
}
.visitor-badge {
  display: inline-block;
  font-size: 0.95rem;
  font-weight: 600;
  border-radius: 8px;
  padding: 2px 10px;
  margin-bottom: 2px;
  background: #e0edff;
  color: #2563eb;
}
.visitor-badge.foreign {
  background: #e53e3e;
  color: #fff;
}
.visitor-badge.province {
  background: #ececec;
  color: #666;
}
.visitor-residence-detail {
  color: #888;
  font-size: 0.95rem;
  margin-top: 2px;
}
</style>
