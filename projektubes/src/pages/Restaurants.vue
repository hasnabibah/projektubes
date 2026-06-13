<template>
  <main class="page restaurants" aria-labelledby="restaurants-title">
    <header class="hero">
      <div class="hero-text">
        <p class="eyebrow">Tempat Makan Lengkap</p>
        <h1 id="restaurants-title">Restoran Nyaman di Jabodetabek</h1>
        <p class="lead">Restoran cozy dengan menu lengkap, harga mahasiswa, dan suasana pas untuk berkumpul, makan rame-rame, atau rayakan momen spesial.</p>
      </div>
      <div class="hero-visual">
        <div class="plate">🍽️</div>
      </div>
    </header>

    <section class="vibe-filter" aria-label="Filter tipe restoran">
      <span class="chip">Menu Lengkap</span>
      <span class="chip">Paket Hemat</span>
      <span class="chip">Suasana Nyaman</span>
      <span class="chip">Cocok Grup</span>
      <span class="chip">Halal Certified</span>
    </section>

    <section class="restaurants-grid">
      <article class="resto-card">
        <div class="resto-header">
          <div class="resto-emoji">🍝</div>
          <div>
            <h2>Resto Imperial Kitchen </h2>
            <p class="location"> Mall · Menu favorit keluarga</p>
          </div>
        </div>
        <div class="resto-details">
          <p class="highlight">Paket sharing murah, dessert gratis untuk pemesanan grup, dan tempat makan yang lega.</p>
          <ul class="features">
            <li>Menu paket sharing terjangkau</li>
            <li>Dessert gratis untuk grup</li>
            <li>Ruang luas buat berkumpul</li>
          </ul>
          <p class="harga">Paket mulai Rp80k/orang</p>
        </div>
      </article>

      <article class="resto-card">
        <div class="resto-header">
          <div class="resto-emoji">🍢</div>
          <div>
            <h2>Sate Taichan </h2>
            <p class="location">Depok · Sambel special </p>
          </div>
        </div>
        <div class="resto-details">
          <p class="highlight">Sate lembut dengan pilihan sambal dan nasi hangat — favorit anak kost dekat kampus.</p>
          <ul class="features">
            <li>Sate premium lembut</li>
            <li>Sambal rumahan</li>
            <li>Dekat dengan area kampus</li>
          </ul>
          <p class="harga">Porsi mulai Rp35k</p>
        </div>
      </article>

      <article class="resto-card">
        <div class="resto-header">
          <div class="resto-emoji">🍚</div>
          <div>
            <h2>Pecel Kampus</h2>
            <p class="location">Jakarta Utara · Paket hemat</p>
          </div>
        </div>
        <div class="resto-details">
          <p class="highlight">Nasi pecel lengkap dengan lauk, cocok untuk makan siang praktis dan kenyang.</p>
          <ul class="features">
            <li>Nasi pecel lengkap</li>
            <li>Lauk pilihan bervariasi</li>
            <li>Cepat disiapkan</li>
          </ul>
          <p class="harga">Paket mulai Rp22k</p>
        </div>
      </article>

      <article class="resto-card">
        <div class="resto-header">
          <div class="resto-emoji">🍗</div>
          <div>
            <h2>Ayam Goreng Nusantara</h2>
            <p class="location">Tangerang · Menu favorit keluarga</p>
          </div>
        </div>
        <div class="resto-details">
          <p class="highlight">Ayam goreng renyah dengan bumbu tradisional, nasi hangat, dan lalapan segar setiap hari.</p>
          <ul class="features">
            <li>Ayam goreng premium</li>
            <li>Bumbu tradisional asli</li>
            <li>Bahan berkualitas pilihan</li>
          </ul>
          <p class="harga">Porsi mulai Rp28k</p>
        </div>
      </article>

      <article class="resto-card">
        <div class="resto-header">
          <div class="resto-emoji">🍲</div>
          <div>
            <h2>Soto Ayam Sedap</h2>
            <p class="location">Bogor · Hidangan hangat</p>
          </div>
        </div>
        <div class="resto-details">
          <p class="highlight">Soto ayam dengan kuah rempah, cocok buat makan di musim hujan atau malam yang dingin.</p>
          <ul class="features">
            <li>Kuah rempah tradisional</li>
            <li>Ayam lembut & empuk</li>
            <li>Melayani take-away</li>
          </ul>
          <p class="harga">Porsi mulai Rp25k</p>
        </div>
      </article>

      <article class="resto-card">
        <div class="resto-header">
          <div class="resto-emoji">🍖</div>
          <div>
            <h2>BBQ Santai</h2>
            <p class="location">Jakarta Barat · Grill khas</p>
          </div>
        </div>
        <div class="resto-details">
          <p class="highlight">Daging bakar berkualitas dengan bumbu marinasi khusus, cocok untuk acara gathering atau celebrate moment.</p>
          <ul class="features">
            <li>Daging bakar premium</li>
            <li>Marinasi khas sendiri</li>
            <li>Ruang AC nyaman</li>
          </ul>
          <p class="harga">Paket mulai Rp120k/orang</p>
        </div>
      </article>
    </section>

    <section class="tips">
      <h2>Tips Makan di Restoran</h2>
      <div class="tips-grid">
        <div class="tip">
          <span class="tip-icon">📞</span>
          <p><strong>Pesan dulu saat rame</strong> — hindari antri lama dengan pre-order.</p>
        </div>
        <div class="tip">
          <span class="tip-icon">👥</span>
          <p><strong>Ajak teman buat sharing</strong> — hemat & lebih seru mencoba menu berbeda.</p>
        </div>
        <div class="tip">
          <span class="tip-icon">⏰</span>
          <p><strong>Datang di jam off-peak</strong> — lebih santai, pelayanan lebih baik, makanan lebih fresh.</p>
        </div>
      </div>
    </section>

    <section class="promo">
      <h2>Promo & Diskon</h2>
      <div class="promo-grid">
        <div class="promo-card">
          <span class="promo-badge">15%</span>
          <h3>Diskon Hari Selasa</h3>
          <p>Semua menu makanan dikurangi 15% setiap hari Selasa untuk pengguna aplikasi.</p>
        </div>
        <div class="promo-card">
          <span class="promo-badge">Gratis</span>
          <h3>Dessert Pemesanan Grup</h3>
          <p>Pesan minimum 6 orang, dapatkan dessert gratis satu untuk semua.</p>
        </div>
        <div class="promo-card">
          <span class="promo-badge">🎁</span>
          <h3>Program Member</h3>
          <p>Setiap pembelian Rp50k dapat poin, kumpul & tukar dengan diskon atau menu gratis.</p>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;700&display=swap');

.page.restaurants {
  font-family: 'Baloo 2', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  max-width: 980px;
  margin: 20px auto;
  padding: 24px;
  /* blue-cream palette */
  background: linear-gradient(180deg,#f0fbff 0%, #fffef6 100%);
  border-radius: 18px;
  box-shadow: 0 16px 36px rgba(15,65,95,0.06);
  color: #163b4b;
}

.hero {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 28px;
  align-items: center;
  padding: 20px 18px;
  background: linear-gradient(135deg,#e8f8ff,#fff9f2);
  border-radius: 18px;
  margin-bottom: 22px;
}

.eyebrow { margin:0 0 10px; color:#2b6f95; font-weight:700; text-transform:uppercase; letter-spacing:1px; font-size:12px; }
.hero-text h1 { margin:0; font-size:30px; line-height:1.1; color:#184e6a; }
.lead { margin:12px 0 0; color:#3f676f; max-width:580px; line-height:1.7; }

.hero-visual { display:grid; place-items:center; }
.plate { width:180px; height:180px; border-radius:50%; background: radial-gradient(circle at top left,#fffdf7 0%, #dff6ff 80%); box-shadow: inset 0 18px 32px rgba(25,110,150,0.06); display:grid; place-items:center; font-size:64px; color:#1b5670; }

.vibe-filter { margin-bottom:24px; display:flex; gap:10px; flex-wrap:wrap; }
.chip { background:#f6feff; color:#2b6f95; border:1px dashed #d7f0fb; border-radius:999px; padding:10px 16px; font-size:13px; }

.restaurants-grid { display:grid; grid-template-columns: repeat(2, minmax(280px,1fr)); gap:18px; margin-bottom:26px; }
.resto-card { background:#fff; border-radius:18px; padding:20px; border:1px solid rgba(31,112,150,0.06); box-shadow:0 12px 28px rgba(15,65,95,0.04); transition:transform .18s ease, box-shadow .18s ease; }
.resto-card:hover { transform:translateY(-6px); box-shadow:0 20px 40px rgba(15,65,95,0.12); }

.resto-header { display:flex; gap:12px; margin-bottom:16px; }
.resto-emoji { width:56px; height:56px; border-radius:14px; background:#e9f9ff; display:grid; place-items:center; font-size:28px; flex-shrink:0; color:#2b6f95; }
.resto-header h2 { margin:0; font-size:18px; color:#184e6a; }
.location { margin:4px 0 0; font-size:13px; color:#577886; }

.highlight { margin:0 0 10px; color:#3b5f66; font-size:14px; line-height:1.6; }

.features { list-style:none; padding:0; margin:8px 0 12px; display:flex; flex-direction:column; gap:6px; }
.features li { color:#476a72; font-size:13px; padding-left:18px; position:relative; }
.features li:before { content:'✓'; position:absolute; left:0; color:#2b6f95; font-weight:bold; }

.harga { margin:0; font-weight:700; color:#16536a; font-size:14px; }

.tips { padding:20px; background: linear-gradient(135deg,#f6feff,#eefafe); border-radius:18px; margin-bottom:22px; }
.tips h2 { margin-top:0; margin-bottom:16px; font-size:18px; color:#184e6a; }
.tips-grid { display:grid; grid-template-columns: repeat(3, minmax(200px,1fr)); gap:14px; }
.tip { background:#fff; border-radius:12px; padding:14px; text-align:center; box-shadow:0 8px 16px rgba(15,65,95,0.04); }
.tip-icon { display:block; font-size:32px; margin-bottom:8px; color:#2b6f95; }
.tip p { margin:0; color:#355a63; font-size:13px; line-height:1.6; }

.promo { padding:20px; background: linear-gradient(135deg,#f6feff,#eefafe); border-radius:18px; }
.promo h2 { margin-top:0; margin-bottom:16px; font-size:18px; color:#184e6a; }
.promo-grid { display:grid; grid-template-columns: repeat(3, minmax(200px,1fr)); gap:14px; }
.promo-card { background:#fff; border-radius:14px; padding:16px; border:1px solid rgba(31,112,150,0.06); transition:transform .16s ease; }
.promo-card:hover { transform:translateY(-2px); }
.promo-badge { display:inline-block; background:#2b6f95; color:#fff; padding:6px 10px; border-radius:8px; font-weight:700; font-size:12px; margin-bottom:8px; }
.promo-card h3 { margin:8px 0 6px; color:#184e6a; font-size:15px; }
.promo-card p { margin:0; color:#355a63; font-size:12px; line-height:1.6; }

@media (max-width:860px) {
  .hero { grid-template-columns:1fr; }
  .restaurants-grid { grid-template-columns:1fr; }
  .tips-grid { grid-template-columns:1fr; }
  .promo-grid { grid-template-columns:1fr; }
}
</style>
