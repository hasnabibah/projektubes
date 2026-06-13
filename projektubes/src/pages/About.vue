<template>
  <main class="page about" aria-labelledby="about-title">
    <header class="hero">
      <div class="maskot" aria-hidden="true">👩‍🍳</div>
      <div class="hero-text">
        <h1 id="about-title">Kuliner Jabodetabek — Spot Kampus & Nongkrong</h1>
        <p class="lead">Rekomendasi makanan seru, ramah kantong, dan pas buat mahasiswa! </p>
      </div>
    </header>

    <section class="highlights" aria-labelledby="why-title">
      <h2 id="why-title">Kenapa situs ini?</h2>
      <ul class="why-list">
        <li>Direkomendasikan oleh mahasiswa & foodies lokal</li>
        <li>Spot tersebar di Jakarta, Bogor, Depok, Tangerang, Bekasi</li>
        <li>Review singkat, harga terjangkau, dan foto menggugah</li>
      </ul>
    </section>

    <section class="sample" aria-labelledby="sample-title">
      <h2 id="sample-title">Contoh rekomendasi</h2>
      <div class="cards">
        <article class="card">
          <div class="card-emoji">🍜</div>
          <h3>Mie Pedas Kampus</h3>
          <p class="meta">Jakarta Timur · Rp20k–35k</p>
          <p>Level pedas bisa disesuaikan — porsi besar, cocok untuk begadang ngerjain tugas.</p>
        </article>

        <article class="card">
          <div class="card-emoji">🍧</div>
          <h3>Es Serut Nostalgia</h3>
          <p class="meta">Bogor · Rp10k–25k</p>
          <p>Topping melimpah dan sirup rumah yang manisnya pas — favorit anak kost.</p>
        </article>

        <article class="card">
          <div class="card-emoji">🍗</div>
          <h3>Ayam Goreng Kampung</h3>
          <p class="meta">Depok · Rp25k–45k</p>
          <p>Kriuk di luar, empuk di dalam; rempahnya bikin nagih buat makan rame-rame.</p>
        </article>
      </div>
    </section>

    <section class="contribute" aria-labelledby="contrib-title">
      <h2 id="contrib-title">Tambah spot?</h2>
      <p class="small">Kirim nama spot & lokasi — nanti kami review dan tambahkan.</p>
      <div class="contact-row">
        <span class="tag">@kelompok-kuliner</span>
        <a class="btn" href="mailto:kelompok-kuliner@example.com">Kirim Email</a>
      </div>
    </section>

    <footer class="foot">
      <p class="muted"> top spot kuliner di Jabodetabek</p>
    </footer>
  </main>
</template>

<script setup>
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;700&display=swap');

.page.about{
  font-family: "Baloo 2", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
  max-width:980px;
  margin:20px auto;
  padding:22px;
  /* palette: soft pink -> creamy */
  background: linear-gradient(180deg,#fff0f6 0%, #fffafc 100%);
  border-radius:14px;
  box-shadow: 0 10px 28px rgba(173, 41, 86, 0.06);
  color:#5a1230;
}

.hero{
  display:flex;
  gap:16px;
  align-items:center;
  margin-bottom:18px;
}

.maskot{
  font-size:46px;
  width:78px;
  height:78px;
  display:grid;
  place-items:center;
  background:linear-gradient(135deg,#ffd6ea,#ffb6dd);
  border-radius:14px;
  box-shadow: 0 8px 18px rgba(199,62,111,0.08);
}

.hero-text h1{
  margin:0 0 6px 0;
  font-size:20px;
  color:#481033;
}

.lead{
  margin:0;
  color:#7a2f4b;
  font-size:14px;
}

.highlights{margin-top:6px}
.highlights h2{font-size:16px;color:#7a2846;margin-bottom:8px}
.why-list{padding-left:18px;margin:0;color:#5b2c42;line-height:1.5}

.sample{margin-top:12px}
.sample h2{font-size:16px;color:#7a2846;margin-bottom:10px}

.cards{
  display:flex;
  gap:12px;
  flex-wrap:wrap;
}

.card{
  background: linear-gradient(180deg,#fff6fa,#fff0f6);
  border-radius:12px;
  padding:12px;
  width:220px;
  box-shadow: 0 8px 18px rgba(90,18,46,0.04);
  transition:transform .18s ease, box-shadow .18s ease;
  border: 1px solid rgba(199,62,111,0.06);
}

.card:hover{ transform:translateY(-6px); box-shadow:0 14px 28px rgba(173,41,86,0.12) }

.card-emoji{font-size:34px}
.card h3{margin:6px 0 4px 0; color:#511232; font-size:16px}
.meta{font-size:12px;color:#7a4356;margin-bottom:6px}
.card p{color:#5b2c42; font-size:14px}

.contact{margin-top:14px; font-size:14px; color:#5b2c42}

.contact-row .tag{
  background:#ffeaf2;
  color:#7a2f4b;
  padding:6px 10px;
  border-radius:999px;
  font-weight:700;
  border:1px solid rgba(199,62,111,0.06);
}

.btn{
  background:#c83b73;
  color:#fff;
  padding:8px 12px;
  border-radius:10px;
  text-decoration:none;
  font-weight:700;
}

.btn:hover{opacity:.95; transform:translateY(-2px)}

footer .muted{color:#8a5a6b}

@media (max-width:680px){
  .cards{flex-direction:column}
  .page.about{margin:12px;padding:16px}
}
</style>
