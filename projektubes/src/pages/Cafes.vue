<template>
  <main class="page cafes" aria-labelledby="cafes-title">
    <header class="hero">
      <div class="hero-text">
        <p class="eyebrow">Nongkrong & Bersantai</p>
        <h1 id="cafes-title">Cafe Cozy di Jabodetabek</h1>
        <p class="lead">Spot kopi, wifi stabil, dan suasana nyaman—pas buat ngerjain tugas, nongkrong bareng, atau sekadar melepas penat.</p>
      </div>
      <div class="hero-visual">
        <div class="cup">☕</div>
      </div>
    </header>

    <section class="vibe-filter" aria-label="Filter vibe cafe">
      <span class="chip">WiFi Cepat</span>
      <span class="chip">Colokan Banyak</span>
      <span class="chip">Nyaman Lama</span>
      <span class="chip">Kopi Specialty</span>
      <span class="chip">Pet Friendly</span>
    </section>

    <section class="cafes-grid">
      <article class="cafe-card">
        <div class="cafe-header">
          <div class="cafe-emoji">☕</div>
          <div>
            <h2>Coffee Corner</h2>
            <p class="location">Jakarta Barat · Kopi Specialty</p>
          </div>
        </div>
        <div class="cafe-details">
          <p class="highlight">Ruang nyaman dengan corner window yang bagus buat foto Instagram.</p>
          <ul class="features">
            <li>WiFi ultra cepat</li>
            <li>Colokan di setiap meja</li>
            <li>Camilan manis & savory</li>
          </ul>
          <p class="harga">Kopi mulai Rp 25k</p>
        </div>
      </article>

      <article class="cafe-card">
        <div class="cafe-header">
          <div class="cafe-emoji">🥐</div>
          <div>
            <h2>Bean There</h2>
            <p class="location">Depok · Croissant & Kopi</p>
          </div>
        </div>
        <div class="cafe-details">
          <p class="highlight">Tempat favorit mahasiswa Depok, suasana casual dan harga terjangkau.</p>
          <ul class="features">
            <li>Meja panjang buat grup</li>
            <li>Harga mahasiswa</li>
            <li>Croissant fresh tiap hari</li>
          </ul>
          <p class="harga">Kopi mulai Rp 18k</p>
        </div>
      </article>

      <article class="cafe-card">
        <div class="cafe-header">
          <div class="cafe-emoji">🍰</div>
          <div>
            <h2>The Brew Lab</h2>
            <p class="location">Tangerang · Kopi & Cake</p>
          </div>
        </div>
        <div class="cafe-details">
          <p class="highlight">Lab kopi dengan barista profesional, menu dessert yang bikin tergoda.</p>
          <ul class="features">
            <li>Barista cerita tentang kopi</li>
            <li>Cake homemade</li>
            <li>Ambiance minimalis modern</li>
          </ul>
          <p class="harga">Kopi mulai Rp 30k</p>
        </div>
      </article>

      <article class="cafe-card">
        <div class="cafe-header">
          <div class="cafe-emoji">🐱</div>
          <div>
            <h2>Paws & Brew</h2>
            <p class="location">Bogor · Cat Cafe</p>
          </div>
        </div>
        <div class="cafe-details">
          <p class="highlight">Cafe unik dengan kucing-kucing lucu, minuman enak, dan suasana santai.</p>
          <ul class="features">
            <li>Kucing jinak & mainkan</li>
            <li>Ruang indoor luas</li>
            <li>Snack & minuman variatif</li>
          </ul>
          <p class="harga">Kopi mulai Rp 20k</p>
        </div>
      </article>

      <article class="cafe-card">
        <div class="cafe-header">
          <div class="cafe-emoji">🌿</div>
          <div>
            <h2>Cafe Hijau</h2>
            <p class="location">Bekasi · Organic & Healthy</p>
          </div>
        </div>
        <div class="cafe-details">
          <p class="highlight">Kopi organik dan makanan sehat, dengan suasana natural yang menenangkan.</p>
          <ul class="features">
            <li>Menu organik pilihan</li>
            <li>Juice & smoothie fresh</li>
            <li>Dekorasi tanaman hidup</li>
          </ul>
          <p class="harga">Kopi mulai Rp 22k</p>
        </div>
      </article>

      <article class="cafe-card">
        <div class="cafe-header">
          <div class="cafe-emoji">🎮</div>
          <div>
            <h2>Game Cafe Studio</h2>
            <p class="location">Jakarta Timur · Gaming & Kopi</p>
          </div>
        </div>
        <div class="cafe-details">
          <p class="highlight">Cafe gaming dengan konsol, PC, dan minuman seru—manjat skill sambil ngopi.</p>
          <ul class="features">
            <li>Gaming setup lengkap</li>
            <li>Minuman gaming friendly</li>
            <li>Turnamen rutin</li>
          </ul>
          <p class="harga">Kopi mulai Rp 18k</p>
        </div>
      </article>
    </section>

    <section class="tips">
      <h2>Tips Nongkrong Santai</h2>
      <div class="tips-grid">
        <div class="tip">
          <span class="tip-icon">⏰</span>
          <p><strong>Datang pagi atau sore</strong> — hindari jam sibuk, dapat spot terbaik.</p>
        </div>
        <div class="tip">
          <span class="tip-icon">💳</span>
          <p><strong>Beli minimal 2-3 item</strong> — cafe juga perlu pelanggan setia.</p>
        </div>
        <div class="tip">
          <span class="tip-icon">📱</span>
          <p><strong>Tanya WiFi password</strong> — jangan lupa minta, biasanya di counter.</p>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
// Halaman statis cafe — bisa dikembang dengan data dinamis nanti
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;700&display=swap');

.page.cafes {
  font-family: 'Baloo 2', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  max-width: 980px;
  margin: 20px auto;
  padding: 24px;
  /* palette: soft aqua / teal */
  background: linear-gradient(180deg, #f0fcff 0%, #fbfffd 100%);
  border-radius: 18px;
  box-shadow: 0 16px 36px rgba(9, 72, 76, 0.06);
  color: #133d3b;
}

.hero {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 28px;
  align-items: center;
  padding: 20px 18px;
  background: linear-gradient(135deg, #eafffb, #e6fff8);
  border-radius: 18px;
  margin-bottom: 22px;
}

.eyebrow {
  margin: 0 0 10px;
  color: #0f6b66;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-size: 12px;
}

.hero-text h1 {
  margin: 0;
  font-size: 30px;
  line-height: 1.1;
  color: #155951;
}

.lead {
  margin: 12px 0 0;
  color: #356d68;
  max-width: 580px;
  line-height: 1.7;
}

.hero-visual {
  display: grid;
  place-items: center;
}

.cup {
  width: 180px;
  height: 180px;
  border-radius: 50%;
  background: radial-gradient(circle at top left, #ffffff 0%, #c9f7ef 80%);
  box-shadow: inset 0 18px 32px rgba(21, 135, 120, 0.08);
  display: grid;
  place-items: center;
  font-size: 64px;
  color: #0f6b66;
}

.vibe-filter {
  margin-bottom: 24px;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.chip {
  background: #f0fffd;
  color: #0f6b66;
  border: 1px dashed #cfeff0;
  border-radius: 999px;
  padding: 10px 16px;
  font-size: 13px;
  transition: all 0.16s ease;
}

.chip:hover {
  background: #cfeff0;
  color: #003f3b;
}

.cafes-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(280px, 1fr));
  gap: 18px;
  margin-bottom: 26px;
}

.cafe-card {
  background: #ffffff;
  border-radius: 18px;
  padding: 20px;
  border: 1px solid rgba(12, 122, 114, 0.08);
  box-shadow: 0 12px 28px rgba(6, 60, 57, 0.04);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.cafe-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 40px rgba(6, 60, 57, 0.12);
}

.cafe-header {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.cafe-emoji {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: #e6fff9;
  display: grid;
  place-items: center;
  font-size: 28px;
  flex-shrink: 0;
  color: #0f6b66;
}

.cafe-header h2 {
  margin: 0;
  font-size: 18px;
  color: #114f4d;
}

.location {
  margin: 4px 0 0;
  font-size: 13px;
  color: #3b6a66;
}

.highlight {
  margin: 0 0 10px;
  color: #285a57;
  font-size: 14px;
  line-height: 1.6;
}

.features {
  list-style: none;
  padding: 0;
  margin: 8px 0 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.features li {
  color: #355e5c;
  font-size: 13px;
  padding-left: 18px;
  position: relative;
}

.features li:before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #0f6b66;
  font-weight: bold;
}

.harga {
  margin: 0;
  font-weight: 700;
  color: #0f6b66;
  font-size: 14px;
}

.tips {
  padding: 20px;
  background: linear-gradient(135deg, #f0fffb, #e9fff7);
  border-radius: 18px;
}

.tips h2 {
  margin-top: 0;
  margin-bottom: 16px;
  font-size: 18px;
  color: #0f6b66;
}

.tips-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(200px, 1fr));
  gap: 14px;
}

.tip {
  background: #fff;
  border-radius: 12px;
  padding: 14px;
  text-align: center;
  box-shadow: 0 8px 16px rgba(6, 60, 57, 0.04);
}

.tip-icon {
  display: block;
  font-size: 32px;
  margin-bottom: 8px;
  color: #0f6b66;
}

.tip p {
  margin: 0;
  color: #2f5956;
  font-size: 13px;
  line-height: 1.6;
}

@media (max-width: 860px) {
  .hero {
    grid-template-columns: 1fr;
  }
  .cafes-grid {
    grid-template-columns: 1fr;
  }
  .tips-grid {
    grid-template-columns: 1fr;
  }
}
</style>
