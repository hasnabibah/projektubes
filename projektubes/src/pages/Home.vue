<template>
  <main class="page home" aria-labelledby="home-title">
    <section class="hero">
      <div class="hero-text">
        <p class="eyebrow">Kuliner Kampus Jabodetabek</p>
        <h1 id="home-title">Makan Seru, Nongkrong Asyik, Harga Mahasiswa</h1>
        <p class="lead">Telusuri jajanan, spot kopi, dan dessert hits dari Jakarta sampai Bekasi—semua dengan nuansa kampus yang santai.</p>
        <div class="hero-actions">
          <a class="btn-primary" href="#trending">Lihat Rekomendasi</a>
          <a class="btn-secondary" href="#kategori">Telusuri Menu</a>
        </div>
      </div>
      <div class="hero-visual">
        <div class="plate">
          <span class="emoji">🍜</span>
          <span class="emoji">🍧</span>
          <span class="emoji">🥟</span>
          <span class="emoji">🍗</span>
          <span class="emoji">☕</span>
        </div>
      </div>
    </section>

    <section id="kategori" class="category-strip" aria-label="Kategori makanan">
      <span class="chip">Mie & Bakso</span>
      <span class="chip">Dessert</span>
      <span class="chip">Kopi & Minuman</span>
      <span class="chip">Nasi & Ayam</span>
      <span class="chip">Cemilan Nostalgia</span>
    </section>

    <section id="trending" class="trending">
      <h2>Spot Favorit Mahasiswa</h2>
      <div class="cards">
        <article class="card">
          <div class="card-badge">🔥</div>
          <div class="card-emoji">🍜</div>
          <h3>Mie Pedas Kampus</h3>
          <p class="meta">Jakarta Timur • Harga ramah kantong</p>
          <p class="description">Menu andalan mahasiswa begadang: mie pedas, pangsit besar, dan kuah kental mantap. Buka sampai malam untuk yang nongkrong.</p>
          <div class="price-tag">Rp20k–35k</div>
        </article>

        <article class="card">
          <div class="card-badge">🍧</div>
          <div class="card-emoji">🍧</div>
          <h3>Es Serut Melting</h3>
          <p class="meta">Bogor • Cemilan dingin</p>
          <p class="description">Es serut penuh topping, sirup legit, cocok jadi pelepas haus seusai jalan-jalan. Varian rasa banyak dan harga bersaing.</p>
          <div class="price-tag">Rp12k–25k</div>
        </article>

        <article class="card">
          <div class="card-badge">🥤</div>
          <div class="card-emoji">☕</div>
          <h3>Kopi Santuy</h3>
          <p class="meta">Depok • Nongkrong bareng</p>
          <p class="description">Kopi susu, matcha latte, dan area cozy buat ngerjain tugas bareng teman. WiFi cepat dan colokan di mana-mana.</p>
          <div class="price-tag">Rp15k–28k</div>
        </article>

        <article class="card">
          <div class="card-badge">🍗</div>
          <div class="card-emoji">🍗</div>
          <h3>Ayam Goreng Kampung</h3>
          <p class="meta">Bekasi • Menu lauk pauk</p>
          <p class="description">Ayam krispi dengan sambal terasi, porsi besar, dan cocok buat makan rame-rame dengan teman. Harga per potong terjangkau.</p>
          <div class="price-tag">Rp25k–45k</div>
        </article>

        <article class="card">
          <div class="card-badge">🥟</div>
          <div class="card-emoji">🥟</div>
          <h3>Dimsum Murah</h3>
          <p class="meta">Tangerang • Nongkrong santai</p>
          <p class="description">Dimsum enak dengan harga mahasiswa, lengkap dengan berbagai pilihan saus. Cocok untuk makan bareng teman sambil ngobrol.</p>
          <div class="price-tag">Rp18k–32k</div>
        </article>

        <article class="card">
          <div class="card-badge">🍩</div>
          <div class="card-emoji">🍩</div>
          <h3>Donat & Pastry</h3>
          <p class="meta">Jakarta Barat • Cemilan nikmat</p>
          <p class="description">Donat lembut dengan topping unik, roti bakar, dan kopi simple. Pas buat cemilan pagi sebelum masuk kelas.</p>
          <div class="price-tag">Rp8k–20k</div>
        </article>
      </div>
    </section>

    <section class="why-us">
      <h2>Kenapa Pilih Kami?</h2>
      <div class="why-grid">
        <div class="why-card">
          <span class="why-icon">💰</span>
          <h3>Harga Terjangkau</h3>
          <p>Semua rekomendasi pas buat kantong mahasiswa tanpa mengorbankan kualitas rasa.</p>
        </div>
        <div class="why-card">
          <span class="why-icon">🎯</span>
          <h3>Spot Pilihan</h3>
          <p>Kurasi dari mahasiswa pecinta kuliner, bukan tempat mainstream yang biasa.</p>
        </div>
        <div class="why-card">
          <span class="why-icon">📍</span>
          <h3>Tersebar Luas</h3>
          <p>Spot tersebar di seluruh Jabodetabek, mudah dijangkau dari mana saja.</p>
        </div>
      </div>
    </section>

    <section class="cta">
      <h2>Temukan Spot Kuliner Favoritmu</h2>
      <p>Jelajahi halaman menu atau spot untuk rekomendasi lengkap.</p>
      <div class="cta-buttons">
        <a class="btn-explore" href="/menu">Lihat Menu</a>
        <a class="btn-explore" href="/spots">Jelajahi Spot</a>
        <a class="btn-explore" href="/cafes">Tempat Nongkrong</a>
      </div>
    </section>
  </main>
</template>

<script setup>
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;700&display=swap');

.page.home {
  font-family: 'Baloo 2', system-ui, sans-serif;
  max-width: 1000px;
  margin: 20px auto;
  padding: 24px;
  background: linear-gradient(180deg, #fff7f2 0%, #ffffff 100%);
  border-radius: 18px;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.06);
  color: #3f2d28;
}

.hero {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 24px;
  align-items: center;
  padding: 18px;
  background: linear-gradient(135deg, #fff1e6, #ffe7d6);
  border-radius: 18px;
  margin-bottom: 24px;
}

.eyebrow {
  margin: 0 0 10px;
  color: #ac6a45;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-size: 12px;
}

.hero-text h1 {
  margin: 0;
  font-size: 32px;
  line-height: 1.1;
  color: #7c3a2b;
}

.lead {
  margin: 14px 0 0;
  color: #61493f;
  max-width: 540px;
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  gap: 12px;
  margin-top: 20px;
  flex-wrap: wrap;
}

.btn-primary,
.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 18px;
  border-radius: 999px;
  font-weight: 700;
  text-decoration: none;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.btn-primary {
  background: #b44f33;
  color: #fff;
  box-shadow: 0 8px 16px rgba(180, 79, 51, 0.2);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 24px rgba(180, 79, 51, 0.3);
}

.btn-secondary {
  background: #fff;
  border: 1px solid #e4b89d;
  color: #7a3b2b;
}

.btn-secondary:hover {
  background: #fff5ef;
}

.hero-visual {
  display: grid;
  place-items: center;
}

.plate {
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: radial-gradient(circle at top, #fff9f0 0%, #ffd6b6 80%);
  box-shadow: inset 0 16px 30px rgba(255, 145, 75, 0.16), 0 12px 28px rgba(0, 0, 0, 0.08);
  display: grid;
  place-items: center;
  gap: 10px;
  padding: 18px;
  text-align: center;
}

.plate .emoji {
  font-size: 32px;
  display: inline-block;
  animation: bounce 2s infinite;
}

.plate .emoji:nth-child(2) {
  animation-delay: 0.2s;
}

.plate .emoji:nth-child(3) {
  animation-delay: 0.4s;
}

.plate .emoji:nth-child(4) {
  animation-delay: 0.6s;
}

.plate .emoji:nth-child(5) {
  animation-delay: 0.8s;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

.category-strip {
  margin: 24px 0;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.chip {
  background: #fff5ef;
  color: #a05f44;
  border: 1px dashed #f0c3a7;
  border-radius: 999px;
  padding: 10px 16px;
  font-size: 13px;
  transition: all 0.16s ease;
}

.chip:hover {
  background: #f0c3a7;
  color: #fff;
}

.trending {
  margin-top: 12px;
}

.trending h2 {
  font-size: 20px;
  margin-bottom: 16px;
  color: #823e2c;
}

.cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(220px, 1fr));
  gap: 14px;
}

.card {
  padding: 18px;
  border-radius: 18px;
  background: #fff;
  box-shadow: 0 12px 24px rgba(151, 80, 55, 0.08);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
  position: relative;
}

.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 40px rgba(151, 80, 55, 0.15);
}

.card-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  background: #ffe2d1;
  border-radius: 50%;
  font-size: 18px;
}

.card-emoji {
  font-size: 40px;
  margin-bottom: 12px;
}

.card h3 {
  margin: 0 0 8px;
  font-size: 18px;
  color: #7b3425;
}

.meta {
  margin: 0 0 10px;
  font-size: 13px;
  color: #8b6c62;
}

.description {
  margin: 0 0 12px;
  color: #60463f;
  line-height: 1.6;
  font-size: 14px;
}

.price-tag {
  background: #fff5ed;
  color: #a05f44;
  padding: 8px 12px;
  border-radius: 8px;
  font-weight: 700;
  font-size: 13px;
}

.why-us {
  margin-top: 28px;
}

.why-us h2 {
  font-size: 20px;
  margin-bottom: 16px;
  color: #823e2c;
}

.why-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(240px, 1fr));
  gap: 14px;
}

.why-card {
  background: linear-gradient(135deg, #fff5ed, #ffe8e1);
  border-radius: 18px;
  padding: 20px;
  border: 1px solid rgba(211, 123, 93, 0.18);
}

.why-icon {
  font-size: 36px;
  display: block;
  margin-bottom: 10px;
}

.why-card h3 {
  margin: 0 0 8px;
  color: #7b3425;
}

.why-card p {
  margin: 0;
  color: #60463f;
  line-height: 1.6;
  font-size: 14px;
}

.cta {
  margin-top: 28px;
  padding: 24px;
  background: linear-gradient(135deg, #fff1e6, #ffe7d6);
  border-radius: 18px;
  text-align: center;
}

.cta h2 {
  margin: 0 0 10px;
  color: #7c3a2b;
}

.cta p {
  margin: 0 0 18px;
  color: #61493f;
}

.cta-buttons {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
}

.btn-explore {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #b44f33;
  color: #fff;
  padding: 12px 18px;
  border-radius: 999px;
  text-decoration: none;
  font-weight: 700;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.btn-explore:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 24px rgba(180, 79, 51, 0.2);
}

@media (max-width: 860px) {
  .hero {
    grid-template-columns: 1fr;
  }
  .cards {
    grid-template-columns: repeat(2, 1fr);
  }
  .why-grid {
    grid-template-columns: 1fr;
  }
  .cta-buttons {
    flex-direction: column;
  }
}

@media (max-width: 600px) {
  .cards {
    grid-template-columns: 1fr;
  }
}
</style>
