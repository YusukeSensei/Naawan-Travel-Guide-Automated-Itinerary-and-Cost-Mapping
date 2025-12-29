<template>
  <div class="tourist-spots-wrapper">
    <main class="tourist-spots-main">
      <div class="spots-grid">
        <div class="spot-card" v-for="spot in spots" :key="spot.id">
          <div class="spot-image-wrapper">
            <img :src="spot.image" class="spot-image" />
            <span class="spot-type" :class="'type-' + spot.type.toLowerCase()">{{ spot.type }}</span>
          </div>
          <div class="spot-content">
            <div class="spot-title">{{ spot.name }}</div>
            <div class="spot-desc">{{ spot.desc }}</div>
            <div class="spot-rating">
              <span class="star" v-for="n in 5" :key="n" :class="{ filled: n <= Math.round(spot.rating) }">★</span>
              <span class="spot-rating-value">{{ spot.rating.toFixed(1) }}</span>
            </div>
            <div class="spot-meta">
              <span class="spot-visitors">{{ spot.visitors }} visitors</span>
            </div>
            <button class="spot-details" @click="openDetail(spot)">View Details</button>
          </div>
        </div>
      </div>
      <!-- Modal Detail Overlay -->
      <div v-if="selectedSpot" class="spot-detail-modal">
        <div class="spot-detail-card">
          <div class="spot-detail-header">
            <div>
              <div class="spot-detail-title">{{ selectedSpot.name }}</div>
              <div class="spot-detail-rating">
                <span class="star" v-for="n in 5" :key="n" :class="{ filled: n <= Math.round(selectedSpot.rating) }">★</span>
                <span class="spot-detail-rating-value">{{ selectedSpot.rating.toFixed(1) }}</span>
                <span class="spot-detail-reviews">({{ selectedSpot.reviews || '1,000' }} reviews)</span>
              </div>
            </div>
            <button class="spot-detail-close" @click="closeDetail">&times;</button>
          </div>
          <img :src="selectedSpot.image" class="spot-detail-image" />
          <div class="spot-detail-section">
            <div class="spot-detail-about-title">About</div>
            <div class="spot-detail-about-text">{{ selectedSpot.about || selectedSpot.desc }}</div>
            <div class="spot-detail-info-row">
              <div class="spot-detail-info-col">
                <div class="spot-detail-info-label">Location</div>
                <div class="spot-detail-info-value">{{ selectedSpot.location || 'Brgy.' + (selectedSpot.name.includes('Water') ? 'Lubilan' : selectedSpot.name.includes('Kanapulan') ? 'Tagbalogo' : selectedSpot.name.includes('Villa Christina') ? 'Don Pedro' : selectedSpot.name.includes('Elsons') ? 'Mat-i' : selectedSpot.name.includes('REDGS') ? 'Mapulog' : selectedSpot.name.includes('La Concepcion') ? 'Linaangkayan' : selectedSpot.name.includes('BEAT') ? 'Maputi' : selectedSpot.name.includes('Joehanz') ? 'Poblacion' : selectedSpot.name.includes('Berteri') ? 'Linaangkayan' : selectedSpot.name.includes('Mat-I') ? 'Mat-i' : selectedSpot.name.includes('Town Hall') ? 'Linaangkayan' : selectedSpot.name.includes('Boulevard') ? 'Poblacion' : 'Lubilan') + ', Naawan, Misamis Oriental' }}</div>
              </div>
              <div class="spot-detail-info-col">
                <div class="spot-detail-info-label">Operating Hours</div>
                <div class="spot-detail-info-value">{{ selectedSpot.hours || (selectedSpot.name.includes('Kanapulan') ? 'Available 24/7' : selectedSpot.name.includes('Elsons') ? 'Available 24/7' : selectedSpot.name.includes('REDGS') ? 'Available 24/7' : selectedSpot.name.includes('La Concepcion') ? 'Available 24/7' : selectedSpot.name.includes('BEAT') ? 'Available 24/7' : selectedSpot.name.includes('Mat-I') ? 'Available 24/7' : selectedSpot.name.includes('Town Hall') ? 'Available 24/7' : selectedSpot.name.includes('Boulevard') ? 'Anytime' : selectedSpot.name.includes('Villa Christina') ? '5:00 AM - 11:30 PM (last entry)' : selectedSpot.name.includes('Berteri') ? '5:00 AM - 11:30 PM (last entry)' : selectedSpot.name.includes('Joehanz') ? '5:00 AM - 10:30 PM (last entry)' : '7:30 AM - 5:00 PM') }}</div>
              </div>
              <div class="spot-detail-info-col">
                <div class="spot-detail-info-label">Entrance Fee</div>
                <div class="spot-detail-info-value">{{ selectedSpot.fee || (selectedSpot.name.includes('Kanapulan') ? 'Free admission' : selectedSpot.name.includes('Town Hall') ? 'Free' : selectedSpot.name.includes('Boulevard') ? 'Free' : selectedSpot.name.includes('Joehanz') ? '₱50' : selectedSpot.name.includes('Berteri') ? '₱100' : selectedSpot.name.includes('Mat-I') ? '₱100' : selectedSpot.name.includes('La Concepcion') ? '₱404' : selectedSpot.name.includes('Villa Christina') ? '₱70 for adults and ₱50 for kids and PWD' : selectedSpot.name.includes('REDGS') ? '₱30.00(diko sure)' : selectedSpot.name.includes('Elsons') ? '₱20.00(with free water 350ml)' : selectedSpot.name.includes('Bolyok') ? '₱70(Wa diay ko kabalo XD)' : selectedSpot.name.includes('Mahangub') ? '₱40 for adults and ₱25 for kids(3ft below tall)' : selectedSpot.name.includes('BEAT') ? '₱100' : '') }}</div>
              </div>
              <div class="spot-detail-info-col">
                <div class="spot-detail-info-label">Total Visitors (2025)</div>
                <div class="spot-detail-info-value">{{ selectedSpot.visitors }}</div>
              </div>
            </div>
            <div class="spot-detail-info-label">Available Services</div>
            <div class="spot-detail-services">
              <span v-for="service in selectedSpot.services || guessServices(selectedSpot.name)" :key="service" class="spot-detail-service-chip">{{ service }}</span>
            </div>
            <div class="spot-detail-actions-row">
              <button class="spot-detail-action"><span class="icon-link"></span>Get Directions</button>
              <button class="spot-detail-action"><span class="icon-fb"></span>Facebook Page</button>
            </div>
            <button class="spot-detail-action-wide"><span class="icon-feedback"></span>Feedback & Reviews</button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
defineProps(['openSidebar'])
const selectedSpot = ref(null)
const openDetail = (spot) => { selectedSpot.value = spot }
const closeDetail = () => { selectedSpot.value = null }
const guessServices = (name) => {
  if (name.includes('Water Park')) return ['Swimming Area', 'Cottages for rent', 'Restrooms', 'Food and Beverages shop']
  if (name.includes('Kanapulan')) return ['Swimming Area']
  if (name.includes('Villa Christina')) return ['Swimming Area', 'Restrooms', 'Cottages for rent', 'Food and Beverages Shop']
  if (name.includes('Bolyok')) return ['Swimming Area', 'Sari-sari Shop', 'Cottages for rent', 'Dorm for rent']
  if (name.includes('Elsons')) return ['Camping ground', 'Coffee Shop', 'Cottages', 'Tent for rent']
  if (name.includes('REDGS')) return ['Swimming Area', 'Sari-sari Shop', 'Cottages for rent', 'Dorm for rent']
  if (name.includes('La Concepcion')) return ['Swimming Area', 'Everything they sell Shop', 'Cottages for rent']
  if (name.includes('BEAT')) return ['Swimming Area', 'Sari-sari Shop', 'Cottages for rent', 'Room for rent', 'Banana Boat']
  if (name.includes('Joehanz')) return ['Swimming Area', 'Sari-sari Shop', 'Cottages for rent']
  if (name.includes('Berteri')) return ['Swimming Area', 'Resto Bar', 'Cottages for rent', 'Videoke']
  if (name.includes('Mat-I')) return ['Swimming Area', 'Sari-sari Shop', 'Cottages for rent', 'Room for rent', 'Function Hall']
  if (name.includes('Town Hall')) return ['Issuing permits and licenses', 'Maintaining public records', 'Facilitating community engagement', 'Hosting events and workshops']
  if (name.includes('Boulevard')) return ['Swimming Area', 'Fish Community Shop']
  return []
}
const spots = [
  { id: 1, name: 'Mahangub Water Park', desc: 'Experience the majestic beauty of cascading water park', rating: 4.5, visitors: 49, type: 'Pools', image: 'https://i.imgur.com/0y8Ftya.jpg' },
  { id: 2, name: 'Kanapulan Waterfall', desc: 'Conquer the peak and witness spectacular views', rating: 4.7, visitors: 6, type: 'Falls', image: 'https://i.imgur.com/8QfQw2F.jpg' },
  { id: 3, name: 'Villa Christina Resort', desc: 'Experience the Villa Christina Resort offers a refreshing escape', rating: 4.2, visitors: 25, type: 'Resort', image: 'https://i.imgur.com/0y8Ftya.jpg' },
  { id: 4, name: 'Bolyok Spring', desc: 'Discover the Bolyok Spring', rating: 4.8, visitors: 121, type: 'Resort', image: 'https://i.imgur.com/0y8Ftya.jpg' },
  { id: 5, name: 'Elsons peak', desc: 'Experience breathtaking mountain views and adventure', rating: 4.6, visitors: 8, type: 'Mountain', image: 'https://i.imgur.com/8QfQw2F.jpg' },
  { id: 6, name: 'REDGS Green Village Camping Site & Wellness Hub', desc: 'Eco-friendly camping and wellness retreat', rating: 4.3, visitors: 10, type: 'Mountain', image: 'https://i.imgur.com/8QfQw2F.jpg' },
  { id: 7, name: 'La Concepcion Beach Resort', desc: 'Pristine beachfront paradise for relaxation', rating: 4.4, visitors: 53, type: 'Resort', image: 'https://i.imgur.com/0y8Ftya.jpg' },
  { id: 8, name: 'BEAT Naawan Resort', desc: 'Exciting beach resort with water sports and activities', rating: 4.5, visitors: 79, type: 'Beach', image: 'https://i.imgur.com/8QfQw2F.jpg' },
  { id: 9, name: 'Joehanz Swimming Pool', desc: 'Family-friendly swimming facility in town center', rating: 4.1, visitors: 15, type: 'Pools', image: 'https://i.imgur.com/0y8Ftya.jpg' },
  { id: 10, name: 'Berteri Resort', desc: 'Lively resort with pools, dining and entertainment', rating: 4.3, visitors: 49, type: 'Resort', image: 'https://i.imgur.com/0y8Ftya.jpg' },
  { id: 11, name: 'Mat-I Mountain Resort', desc: 'Mountain resort with pools and scenic views', rating: 4.2, visitors: 44, type: 'Resort', image: 'https://i.imgur.com/0y8Ftya.jpg' },
  { id: 12, name: 'Naawan Town Hall', desc: 'Center of governance and community activities', rating: 4.0, visitors: 10, type: 'Cultural', image: 'https://i.imgur.com/8QfQw2F.jpg' },
  { id: 13, name: 'Naawan Boulevard', desc: 'Scenic waterfront promenade with fresh seafood', rating: 4.6, visitors: 79, type: 'Beach', image: 'https://i.imgur.com/8QfQw2F.jpg' },
]
</script>

<style scoped>
.ts-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  padding: 18px 32px 10px 32px;
  border-bottom: 1px solid #ececec;
  position: sticky;
  top: 0;
  z-index: 10;
}
.ts-header-left {
  display: flex;
  align-items: center;
  gap: 18px;
}
.ts-header-titles {
  display: flex;
  flex-direction: column;
}
.ts-header-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #222;
}
.ts-header-sub {
  font-size: 0.95rem;
  color: #666;
}
.ts-header-right {
  display: flex;
  align-items: center;
  gap: 18px;
}
.ts-header-notif {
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
.ts-header-user {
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
.tourist-spots-wrapper {
  background: #f7f8fa;
  min-height: 100vh;
  width: 100vw;
  overflow-x: hidden;
}
.tourist-spots-main {
  padding: 32px 32px 0 32px;
}
.spots-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(420px, 1fr));
  gap: 24px;
}
.spot-card {
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 4px 18px rgba(0,0,0,0.08);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.spot-image-wrapper {
  position: relative;
  width: 100%;
  height: 180px;
  overflow: hidden;
}
.spot-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.spot-type {
  position: absolute;
  top: 12px;
  right: 12px;
  background: #f3f3f3;
  color: #222;
  font-size: 0.95rem;
  font-weight: 600;
  border-radius: 10px;
  padding: 4px 16px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}
.type-pools { background: #e0edff; color: #2563eb; }
.type-falls { background: #e6fbe6; color: #2b8a3e; }
.type-resort { background: #fff6e6; color: #e69a2b; }
.type-mountain { background: #e6fbe6; color: #2b8a3e; }
.type-beach { background: #e0edff; color: #2563eb; }
.type-cultural { background: #ffe6e6; color: #e63b2b; }
.spot-content {
  padding: 18px 24px 18px 24px;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.spot-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: #222;
  margin-bottom: 2px;
}
.spot-desc {
  color: #666;
  font-size: 0.98rem;
  margin-bottom: 8px;
}
.spot-rating {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 6px;
}
.star {
  color: #ffd700;
  font-size: 1.1rem;
  opacity: 0.7;
}
.star.filled {
  opacity: 1;
}
.spot-rating-value {
  color: #222;
  font-size: 1.05rem;
  font-weight: 600;
  margin-left: 4px;
}
.spot-meta {
  color: #666;
  font-size: 0.95rem;
  margin-bottom: 10px;
}
.spot-details {
  margin-top: auto;
  background: #fff;
  border: 1.5px solid #d1d5db;
  border-radius: 8px;
  padding: 10px 0;
  font-size: 1.05rem;
  font-weight: 600;
  color: #222;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
}
.spot-details:hover {
  background: #2563eb;
  color: #fff;
  border-color: #2563eb;
}
/* Modal overlay and detail card styles */
.spot-detail-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0,0,0,0.18);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
}
.spot-detail-card {
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 4px 32px rgba(0,0,0,0.18);
  max-width: 800px;
  width: 98vw;
  max-height: 96vh;
  overflow-y: auto;
  padding: 0 0 18px 0;
  position: relative;
  display: flex;
  flex-direction: column;
}
.spot-detail-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 24px 32px 0 32px;
  gap: 18px;
}
.spot-detail-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #222;
}
.spot-detail-rating {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 6px;
}
.spot-detail-rating-value {
  color: #222;
  font-size: 1.1rem;
  font-weight: 600;
  margin-left: 4px;
}
.spot-detail-reviews {
  color: #666;
  font-size: 0.98rem;
  margin-left: 6px;
}
.spot-detail-close {
  background: none;
  border: none;
  font-size: 2.2rem;
  color: #888;
  cursor: pointer;
  margin-left: 18px;
  margin-top: -8px;
  transition: color 0.15s;
}
.spot-detail-close:hover {
  color: #e53e3e;
}
.spot-detail-image {
  width: 100%;
  height: 220px;
  object-fit: cover;
  border-radius: 18px 18px 0 0;
  margin-bottom: 0;
}
.spot-detail-section {
  padding: 18px 32px 0 32px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.spot-detail-about-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #222;
  margin-bottom: 2px;
}
.spot-detail-about-text {
  color: #444;
  font-size: 1.05rem;
  margin-bottom: 10px;
}
.spot-detail-info-row {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  margin-bottom: 8px;
}
.spot-detail-info-col {
  min-width: 180px;
  flex: 1;
}
.spot-detail-info-label {
  color: #888;
  font-size: 0.98rem;
}
.spot-detail-info-value {
  color: #222;
  font-size: 1.05rem;
  font-weight: 500;
  margin-bottom: 2px;
}
.spot-detail-services {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 8px;
}
.spot-detail-service-chip {
  background: #f3f3f3;
  color: #222;
  font-size: 0.98rem;
  font-weight: 500;
  border-radius: 8px;
  padding: 4px 14px;
}
.spot-detail-actions-row {
  display: flex;
  gap: 12px;
  margin-bottom: 8px;
}
.spot-detail-action, .spot-detail-action-wide {
  background: #fff;
  border: 1.5px solid #d1d5db;
  border-radius: 8px;
  padding: 10px 0;
  font-size: 1.05rem;
  font-weight: 600;
  color: #222;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
.spot-detail-action-wide {
  width: 100%;
  margin-top: 2px;
}
.spot-detail-action:hover, .spot-detail-action-wide:hover {
  background: #2563eb;
  color: #fff;
  border-color: #2563eb;
}
.icon-link::before {
  content: '\1F517';
  font-size: 1.1rem;
}
.icon-fb::before {
  content: '\f09a';
  font-family: 'FontAwesome', Arial, sans-serif;
  font-size: 1.1rem;
}
.icon-feedback::before {
  content: '\1F4AC';
  font-size: 1.1rem;
}
</style>
