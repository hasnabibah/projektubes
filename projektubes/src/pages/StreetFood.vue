<template>
  <main class="page streetfood" aria-labelledby="streetfood-title">
    <header class="hero">
      <div class="hero-text">
        <p class="eyebrow">Jajanan Kaki Lima</p>
        <h1 id="streetfood-title">Street Food Enak & Terjangkau</h1>
        <p class="lead">Jajanan kaki lima terenak di Jabodetabek untuk santapan cepat, praktis, dan penuh cita rasa. Pas buat cemilan sambil hangout atau makan cepat di antara kelas.</p>
      </div>
      <div class="hero-visual">
        <div class="plate">🌮</div>
      </div>
    </header>

    <section class="vibe-filter" aria-label="Filter jenis street food">
      <span class="chip">Goreng-gorengan</span>
      <span class="chip">Daging Bakar</span>
      <span class="chip">Cemilan Manis</span>
      <span class="chip">Minuman Segar</span>
      <span class="chip">Martabak & Roti</span>
    </section>

    <section class="streetfood-grid">
      <article class="food-card">
        <div class="food-header">
          <span class="food-emoji">🌭</span>
          <div>
            <h2>Hotdog Jalanan</h2>
            <p class="location">Jakarta Pusat • Camilan cepat</p>
          </div>
        </div>
        <div class="food-details">
          <p class="highlight">Roti empuk dengan sosis goreng, saus kental, dan topping melimpah—beli, makan sambil jalan, lanjut ngerjain tugas.</p>
          <ul class="features">
            <li>Roti lembut & segar</li>
            <li>Sosis goreng renyah</li>
            <li>Topping sesuai selera</li>
          </ul>
          <p class="harga">Rp12k–18k</p>
        </div>
      </article>

      <article class="food-card">
        <div class="food-header">
          <span class="food-emoji">🍢</span>
          <div>
            <h2>Sate Taichan</h2>
            <p class="location">Bogor • Daging bakar</p>
          </div>
        </div>
        <div class="food-details">
          <p class="highlight">Daging goreng tusuk dengan bumbu khas, dipanggang lagi di depan pembeli, bikin nagih dan hangat di perut.</p>
          <ul class="features">
            <li>Daging segar pilihan</li>
            <li>Bumbu khas & pedas</li>
            <li>Dipanggang saat pemesanan</li>
          </ul>
          <p class="harga">Rp15k–25k</p>
        </div>
      </article>

      <article class="food-card">
        <div class="food-header">
          <span class="food-emoji">🧀</span>
          <div>
            <h2>Kentang Goreng Premium</h2>
            <p class="location">Tangerang • Cemilan gurih</p>
          </div>
        </div>
        <div class="food-details">
          <p class="highlight">Kentang goreng potong besar dengan kulit utuh, kriuk luar empuk dalam, dan bisa pilih bumbu sesuai selera.</p>
          <ul class="features">
            <li>Kentang potong besar</li>
            <li>Kriuk sempurna</li>
            <li>Bumbu pilihan beragam</li>
          </ul>
          <p class="harga">Rp10k–15k</p>
        </div>
      </article>

      <article class="food-card">
        <div class="food-header">
          <span class="food-emoji">🌶️</span>
          <div>
            <h2>Pentol Goreng</h2>
            <p class="location">Depok • Cemilan gurih</p>
          </div>
        </div>
        <div class="food-details">
          <p class="highlight">Pentol daging goreng dengan tusuk lidi, dimakan dengan kuah kaldu atau sambel pedas sesuai selera.</p>
          <ul class="features">
            <li>Pentol daging empuk</li>
            <li>Kaldu kuah gurih</li>
            <li>Sambal pedas pilihan</li>
          </ul>
          <p class="harga">Rp8k–12k</p>
        </div>
      </article>

      <article class="food-card">
        <div class="food-header">
          <span class="food-emoji">🥟</span>
          <div>
            <h2>Martabak Tipis</h2>
            <p class="location">Jakarta Timur • Cemilan manis</p>
          </div>
        </div>
        <div class="food-details">
          <p class="highlight">Martabak tipis dengan isian cokelat, keju, atau telur, dibuat fresh di depan mata dengan api besar.</p>
          <ul class="features">
            <li>Isian variatif lengkap</li>
            <li>Dibuat saat pemesanan</li>
            <li>Tekstur crispy sempurna</li>
          </ul>
          <p class="harga">Rp10k–18k</p>
        </div>
      </article>

      <article class="food-card">
        <div class="food-header">
          <span class="food-emoji">🧋</span>
          <div>
            <h2>Minuman Segar</h2>
            <p class="location">Bekasi • Pelepas haus</p>
          </div>
        </div>
        <div class="food-details">
          <p class="highlight">Es teh, sirup rumahan, dan minuman segar lain dengan es batu yang banyak, pas buat pelepas haus di siang hari.</p>
          <ul class="features">
            <li>Es teh & sirup segar</li>
            <li>Bahan alami pilihan</li>
            <li>Es batu melimpah</li>
          </ul>
          <p class="harga">Rp5k–10k</p>
        </div>
      </article>
    </section>

    <section class="tips">
      <h2>Tips Beli Street Food</h2>
      <div class="tips-grid">
        <div class="tip">
          <span class="tip-icon">🌡️</span>
          <p><strong>Pilih yang ramai</strong> — banyak pembeli = bahan segar & hygiene terjaga.</p>
        </div>
        <div class="tip">
          <span class="tip-icon">👀</span>
          <p><strong>Lihat proses memasak</strong> — jajanan dibuat di depan mata lebih terpercaya dan terlihat segarnya.</p>
        </div>
        <div class="tip">
          <span class="tip-icon">💰</span>
          <p><strong>Bayar sesuai harga</strong> — jangan tawar, pedagang kaki lima margin kecil tapi kualitas tetap bagus.</p>
        </div>
      </div>
    </section>

    <section class="favorites">
      <h2>Street Food Paling Terkenal</h2>
      <div class="favorites-grid">
        <div class="fav-card">
          <span class="fav-emoji">🔥</span>
          <h3>Sate Goreng</h3>
          <p>Daging bakar tusuk yang paling dicari mahasiswa, disajikan dengan sambal pedas dan nasi hangat.</p>
        </div>
        <div class="fav-card">
          <span class="fav-emoji">🍫</span>
          <h3>Martabak Cokelat</h3>
          <p>Martabak tipis dengan topping cokelat dan mentega, manjur banget buat cemilan sore atau malam.</p>
        </div>
        <div class="fav-card">
          <span class="fav-emoji">🧊</span>
          <h3>Es Campur</h3>
          <p>Es campur dengan berbagai toping buah, jelly, dan sirup manis—favorit saat cuaca panas terik.</p>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;700&display=swap');

.page.streetfood {
  font-family: 'Baloo 2', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  max-width: 980px;
  margin: 20px auto;
  padding: 24px;
  /* pink palette */
  background: linear-gradient(180deg, #fff0f6 0%, #fffafc 100%);
  border-radius: 18px;
  box-shadow: 0 16px 36px rgba(173, 41, 86, 0.06);
  color: #5a1230;
}

.hero {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 28px;
  align-items: center;
  padding: 20px 18px;
  background: linear-gradient(135deg, #ffe8f2, #ffe0ef);
  border-radius: 18px;
  margin-bottom: 22px;
}

.eyebrow {
  margin: 0 0 10px;
  color: #b54a6a;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-size: 12px;
}

.hero-text h1 {
  margin: 0;
  font-size: 30px;
  line-height: 1.1;
  color: #7b1f3a;
}

.lead {
  margin: 12px 0 0;
  color: #7a2f4b;
  max-width: 580px;
  line-height: 1.7;
}

.hero-visual {
  display: grid;
  place-items: center;
}

.plate {
  width: 180px;
  height: 180px;
  border-radius: 50%;
  background: radial-gradient(circle at top left, #fff6fb 0%, #ffd7ea 80%);
  box-shadow: inset 0 18px 32px rgba(199, 62, 111, 0.08);
  display: grid;
  place-items: center;
  font-size: 64px;
  color: #7b1f3a;
}

.vibe-filter {
  margin-bottom: 24px;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.chip {
  background: #fff5f8;
  color: #a02f5a;
  border: 1px dashed #f3c1d0;
  border-radius: 999px;
  padding: 10px 16px;
  font-size: 13px;
}

.streetfood-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(280px, 1fr));
  gap: 18px;
  margin-bottom: 26px;
}

.food-card {
  background: #fff;
  border-radius: 18px;
  padding: 20px;
  border: 1px solid rgba(199, 62, 111, 0.12);
  box-shadow: 0 12px 28px rgba(173, 41, 86, 0.05);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.food-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 40px rgba(173, 41, 86, 0.12);
}

.food-header {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.food-emoji {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: #ffeaf2;
  display: grid;
  place-items: center;
  font-size: 28px;
  flex-shrink: 0;
  color: #a02f5a;
}

.food-header h2 {
  margin: 0;
  font-size: 18px;
  color: #6b1c3a;
}

.location {
  margin: 4px 0 0;
  font-size: 13px;
  color: #8a4e63;
}

.highlight {
  margin: 0 0 10px;
  color: #5c3140;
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
  color: #6b4050;
  font-size: 13px;
  padding-left: 18px;
  position: relative;
}

.features li:before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #c83b73;
  font-weight: bold;
}

.harga {
  margin: 0;
  font-weight: 700;
  color: #a02f5a;
  font-size: 14px;
}

.tips {
  padding: 20px;
  background: linear-gradient(135deg, #fff5f8, #ffeef6);
  border-radius: 18px;
  margin-bottom: 22px;
}

.tips h2 {
  margin-top: 0;
  margin-bottom: 16px;
  font-size: 18px;
  color: #7b1f3a;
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
  box-shadow: 0 8px 16px rgba(173, 41, 86, 0.04);
}

.tip-icon {
  display: block;
  font-size: 32px;
  margin-bottom: 8px;
  color: #a02f5a;
}

.tip p {
  margin: 0;
  color: #5c3140;
  font-size: 13px;
  line-height: 1.6;
}

.favorites {
  padding: 20px;
  background: linear-gradient(135deg, #fff5f8, #ffeef6);
  border-radius: 18px;
}

.favorites h2 {
  margin-top: 0;
  margin-bottom: 16px;
  font-size: 18px;
  color: #7b1f3a;
}

.favorites-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(200px, 1fr));
  gap: 14px;
}

.fav-card {
  background: #fff;
  border-radius: 14px;
  padding: 16px;
  border: 1px solid rgba(199, 62, 111, 0.12);
  transition: transform 0.16s ease;
}

.fav-card:hover {
  transform: translateY(-2px);
}

.fav-emoji {
  display: block;
  font-size: 32px;
  margin-bottom: 10px;
  color: #c83b73;
}

.fav-card h3 {
  margin: 0 0 8px;
  color: #6b1c3a;
  font-size: 15px;
}

.fav-card p {
  margin: 0;
  color: #5c3140;
  font-size: 12px;
  line-height: 1.6;
}

@media (max-width: 860px) {
  .hero {
    grid-template-columns: 1fr;
  }
  .streetfood-grid {
    grid-template-columns: 1fr;
  }
  .tips-grid {
    grid-template-columns: 1fr;
  }
  .favorites-grid {
    grid-template-columns: 1fr;
  }
}
</style>
