<script setup></script>

<template>
  <div id="app">
    <nav class="topnav">
      <div class="brand">🍽️ Kuliner Jabodetabek</div>
      <div class="links">
        <router-link to="/">Beranda</router-link>
        <router-link to="/restaurants">Restoran</router-link>
        <router-link to="/street-food">Street Food</router-link>
        <router-link to="/cafes">Cafe</router-link>
        <router-link to="/about">Tentang</router-link>
      </div>
    </nav>

    <main class="container">
      <router-view />
    </main>

    <footer class="footer">Made by mahasiswa • Semangat ngoding & makan 🍜</footer>
  </div>
</template>

<style scoped>
#app{font-family:Inter,ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial}
.topnav{display:flex;justify-content:space-between;align-items:center;padding:12px 18px;background:linear-gradient(90deg,#fff6f8,#fffaf0);border-radius:10px}
.brand{font-weight:700;color:#ff5c8a}
.links a{margin-left:12px;color:#6b6b6b;text-decoration:none;font-weight:600}
.links a.router-link-active{color:#ff5c8a}
.container{margin-top:16px}
.footer{margin-top:18px;text-align:center;color:#888}

/* small, cute touches */
main.container .page{background:linear-gradient(180deg,#ffffff,#fffefc);padding:16px;border-radius:12px}
</style>

/* Replace navbar pink palette with a softer teal/cream palette */
.navbar,
.header {
  background: linear-gradient(90deg,#e8fbff 0%, #fffefc 100%);
  border-bottom: 1px solid rgba(9,72,76,0.06);
  color: #114d4f;
  box-shadow: 0 6px 18px rgba(9,72,76,0.04);
}

/* link styles */
.navbar a,
.header a {
  color: #0f6b66;
  text-decoration: none;
  padding: 8px 10px;
  border-radius: 8px;
  transition: background .12s ease, transform .08s ease;
}

.navbar a:hover,
.header a:hover {
  background: rgba(15,107,102,0.06);
  color: #083736;
  transform: translateY(-2px);
}

/* active / selected item */
.navbar a.active,
.header a.active {
  background: linear-gradient(135deg,#bff3ea,#d6fff7);
  color: #063f3d;
  font-weight: 700;
  box-shadow: 0 8px 18px rgba(15,107,102,0.08);
}

/* hamburger / toggle (mobile) */
.nav-toggle {
  background: rgba(15,107,102,0.06);
  color: #0f6b66;
  border-radius: 8px;
  padding: 6px;
}

/* If there are small pink accents, neutralize them */
.badge--pink,
.pill--pink {
  background: #fff5ef;
  color: #a05f44;
  border: 1px dashed rgba(240,195,167,0.4);
}
