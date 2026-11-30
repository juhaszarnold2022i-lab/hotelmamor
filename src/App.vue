<script setup>
import AddAppointment from './components/AddAppointment.vue';
import FilteredRooms from './components/FilteredRooms.vue';
import RoomAppointment from './components/RoomAppointment.vue';
import Rooms from './components/Rooms.vue';

</script>

<template>
  <header class="hero-header">
    <nav class="navbar navbar-expand-lg custom-navbar py-3">
      <div class="container">
        <a class="navbar-brand d-flex align-items-center gap-3 text-white m-0" href="#">
          <div class="brand-icon-box">
            <i class="bi bi-buildings"></i>
          </div>
          <div class="d-flex flex-column">
            <span class="brand-title">Harmónia</span>
            <span class="brand-subtitle">HOTEL RECEPCIÓ</span>
          </div>
        </a>

        <div class="d-flex align-items-center gap-3 gap-md-4">
          <a href="#" class="nav-link-custom">Szobák</a>
          <a href="#" class="nav-link-custom">Foglalások</a>
          <a href="#" class="btn btn-light new-booking-btn">+ Új foglalás</a>
        </div>
      </div>
    </nav>

    <div class="container hero-content py-5">
      <div class="row align-items-center gy-5">
        <div class="col-lg-7">
          <div class="eyebrow-text mb-3">
            <i class="bi bi-sun me-1"></i> RECEPCIÓS MUNKAFELÜLET
          </div>
          <h1 class="hero-title mb-4">
            Minden foglalás.<br />
            <span class="highlight-italic">Egy helyen.</span>
          </h1>
          <p class="hero-description mb-0">
            Tekintse át a szobák állapotát, kezelje a vendégek foglalásait gyorsan és magabiztosan.
          </p>
        </div>

        <div class="col-lg-5 d-flex justify-content-lg-end">
          <div class="stats-card">
            <div class="stat-item">
              <div class="stat-number">8</div>
              <div class="stat-label">szoba</div>
            </div>
            <div class="stat-item stat-divider">
              <div class="stat-number">5</div>
              <div class="stat-label">foglalás</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">8</div>
              <div class="stat-label">szabad most</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>

  <main class="p-5">
    <p class="alt">ÁTTEKINTÉS</p>
    <h2>Szobák Elérhetősége</h2>
    <p class="alt">Válasszon időszakot a pontos foglaltság megtekintéséhez.</p>   
    <FilteredRooms/>
    <Rooms/>
    <AddAppointment/>
    <RoomAppointment/>

  </main>

  <footer class="py-4 mt-5">
    <p class="text-center text-muted mb-0">All rights reserved! &copy;</p>
  </footer>
</template>

<style scoped>
h2{
  font-weight: 800;
}
.hero-header {
  background: linear-gradient(135deg, #163d34 0%, #1d4a3f 70%, #264d3e 100%);
  color: #ffffff;
}

.custom-navbar {
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.brand-icon-box {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  border: 1px solid rgba(217, 184, 124, 0.4);
  background-color: rgba(255, 255, 255, 0.04);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #d9b87c;
  font-size: 1.2rem;
}

.brand-title {
  font-weight: 600;
  font-size: 1.15rem;
  line-height: 1.2;
}

.brand-subtitle {
  font-size: 0.62rem;
  letter-spacing: 0.14em;
  color: rgba(255, 255, 255, 0.65);
  text-transform: uppercase;
}

.nav-link-custom {
  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;
  font-size: 0.92rem;
  font-weight: 500;
  transition: color 0.2s ease;
}

.nav-link-custom:hover {
  color: #ffffff;
}

.new-booking-btn {
  background-color: #ffffff;
  color: #163d34;
  font-weight: 600;
  font-size: 0.9rem;
  padding: 0.5rem 1.1rem;
  border-radius: 8px;
  border: none;
  transition: transform 0.15s ease, background-color 0.2s ease;
}

.new-booking-btn:hover {
  background-color: #f2f4f3;
  color: #163d34;
  transform: translateY(-1px);
}

.hero-content {
  padding-top: 4.5rem !important;
  padding-bottom: 5.5rem !important;
}

.eyebrow-text {
  color: #c9a86a;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.hero-title {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(2.4rem, 4.5vw, 3.6rem);
  font-weight: 700;
  line-height: 1.12;
  color: #ffffff;
}

.highlight-italic {
  font-style: italic;
  color: #e6c68a;
  font-weight: 600;
}

.hero-description {
  color: rgba(255, 255, 255, 0.78);
  font-size: 1.05rem;
  max-width: 500px;
  line-height: 1.6;
}

.stats-card {
  display: flex;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 14px;
  padding: 1.5rem 0.5rem;
  backdrop-filter: blur(8px);
  width: 100%;
  max-width: 440px;
}

.stat-item {
  flex: 1;
  text-align: center;
  padding: 0 1rem;
}

.stat-divider {
  border-left: 1px solid rgba(255, 255, 255, 0.12);
  border-right: 1px solid rgba(255, 255, 255, 0.12);
}

.stat-number {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 0.3rem;
}

.stat-label {
  font-size: 0.78rem;
  color: rgba(255, 255, 255, 0.65);
}
</style>
