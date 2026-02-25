<template>
  <header class="site-header">
    <div class="container">

      <!-- Logo -->
      <div class="brand">
        <router-link to="/" class="logo" @click="closeAll">
          <!-- <span class="logo-icon">🔌</span> -->
          <span class="logo-text"> SANTOSH ELECTRONICS</span>
        </router-link>
      </div>

      <!-- Navigation -->
      <nav :class="['nav', { open: menuOpen }]">

        <!-- Home -->
        <router-link to="/" class="nav-item" @click="closeAll">
          Home
        </router-link>


        <!-- products Mega Menu -->
        <div class="nav-group" @mouseenter="onHover('products')" @mouseleave="onLeave('products')">
          <button class="nav-item group-btn" @click="toggleSubmenu('products')" aria-haspopup="true"
            :aria-expanded="openSubmenu === 'products'">
            Products <span class="caret">▾</span>
          </button>

          <div class="submenu" v-if="openSubmenu === 'products'" @click.stop>

            <!-- Televisions -->
            <div class="submenu-col">
              <h5 class="col-title">Televisions</h5>

              <router-link to="/products/tvs" class="sub-link" @click="closeAll">
                Smart TVs
              </router-link>

              <router-link to="/products/led-tvs" class="sub-link" @click="closeAll">
                LED TVs
              </router-link>

              <router-link to="/products/tv-accessories" class="sub-link" @click="closeAll">
                TV Accessories
              </router-link>
            </div>


            <!-- Home Appliances -->
            <div class="submenu-col">
              <h5 class="col-title">Home Appliances</h5>

              <router-link to="/products/refrigerators" class="sub-link" @click="closeAll">
                Refrigerators
              </router-link>

              <router-link to="/products/washing-machines" class="sub-link" @click="closeAll">
                Washing Machines
              </router-link>

              <router-link to="/products/air-conditioners" class="sub-link" @click="closeAll">
                Air Conditioners
              </router-link>

              <router-link to="/products/air-coolers" class="sub-link" @click="closeAll">
                Air Coolers
              </router-link>

              <router-link to="/products/fans" class="sub-link" @click="closeAll">
                Fans
              </router-link>

            </div>


            <!-- Kitchen Appliances -->
            <div class="submenu-col">
              <h5 class="col-title">Kitchen Appliances</h5>

              <router-link to="/products/microwave" class="sub-link" @click="closeAll">
                Microwave Ovens
              </router-link>

              <router-link to="/products/water-purifiers" class="sub-link" @click="closeAll">
                Water Purifiers
              </router-link>

              <router-link to="/products/stoves" class="sub-link" @click="closeAll">
                Gas Stoves & Cooktops
              </router-link>

            </div>

          </div>
        </div>


        <!-- Offers -->
        <router-link to="/offers" class="nav-item" @click="closeAll">
          Offers
        </router-link>


        <!-- About -->
        <router-link to="/about" class="nav-item" @click="closeAll">
          About Us
        </router-link>


        <!-- Contact -->
        <router-link to="/contact" class="nav-item" @click="closeAll">
          Contact Us
        </router-link>

      </nav>


      <!-- Actions -->
      <div class="actions">

        <!-- <button class="search-btn" aria-label="Search">
          🔍
        </button> -->

        <router-link to="/cart" class="cart-btn" aria-label="Cart">
          🛒
        </router-link>

        <!-- Mobile Menu Button -->
        <button class="burger" @click="toggleMenu" aria-label="Toggle menu">

          <span :class="{ active: menuOpen }"></span>
          <span :class="{ active: menuOpen }"></span>
          <span :class="{ active: menuOpen }"></span>

        </button>

      </div>

    </div>
  </header>
</template>


<script>
export default {

  name: "Header",

  data() {
    return {
      menuOpen: false,
      openSubmenu: null,
      hoverTimeout: null,
    };
  },

  methods: {

    toggleMenu() {
      this.menuOpen = !this.menuOpen;
      if (!this.menuOpen) this.openSubmenu = null;
    },

    toggleSubmenu(name) {
      this.openSubmenu =
        this.openSubmenu === name ? null : name;
    },

    onHover(name) {
      clearTimeout(this.hoverTimeout);
      this.openSubmenu = name;
    },

    onLeave(name) {
      this.hoverTimeout = setTimeout(() => {
        if (this.openSubmenu === name)
          this.openSubmenu = null;
      }, 180);
    },

    closeAll() {
      this.menuOpen = false;
      this.openSubmenu = null;
    },

  },

};
</script>

<style scoped>
.site-header {
  background: linear-gradient(90deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
  color: #fff;
  position: sticky;
  top: 0;
  z-index: 60;
  box-shadow: 0 6px 18px rgba(2, 6, 23, 0.5);
}

.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0.6rem 1rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  justify-content: space-between;
  height: 90px;
}

.brand .logo {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  text-decoration: none;
  color: inherit;
}

.logo-icon {
  font-size: 1.8rem;
  transform: translateY(-2px);
}

.logo-text {
  font-weight: 800;
  font-size: 1.8rem;
  letter-spacing: 0.6px;

  background: linear-gradient(90deg, #38bdf8, #22c55e, #38bdf8);
   /* Standard property */
  background-clip: text;
  -webkit-background-clip: text;
  
  -webkit-text-fill-color: transparent;
  transition: 0.3s;
}

.logo-text:hover {
  transform: scale(1.05);
}

.nav {
  display: flex;
  gap: 1rem;
  align-items: center;
  position: relative;
}

.nav-item,
.group-btn {
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.95);
  padding: 0.45rem 0.6rem;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 600;
  cursor: pointer;
}

.nav-item:hover,
.group-btn:hover {
  background: rgba(255, 255, 255, 0.06);
  transform: translateY(-2px);
}

.nav-group {
  position: relative;
}

.submenu {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  display: flex;
  gap: 1rem;
  background: linear-gradient(180deg, rgba(2, 6, 23, 0.98), rgba(2, 6, 23, 0.96));
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 12px 30px rgba(2, 6, 23, 0.55);
  min-width: 720px;
}

.submenu-col {
  min-width: 220px;
  max-width: 260px;
}

.col-title {
  color: #cbd5e1;
  margin: 0 0 0.5rem;
  font-size: 0.95rem;
}

.sub-link {
  display: block;
  color: #fff;
  text-decoration: none;
  padding: 0.28rem 0;
  font-weight: 500;
}

.sub-link:hover {
  color: #a7f3d0;
}

.actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.search-btn,
.cart-btn {
  background: rgba(255, 255, 255, 0.06);
  border: none;
  color: #fff;
  padding: 0.45rem;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
}

.burger {
  display: none;
  flex-direction: column;
  gap: 4px;
  padding: 6px;
  border: none;
  background: transparent;
  cursor: pointer;
}

.burger span {
  display: block;
  width: 20px;
  height: 2px;
  background: #fff;
  border-radius: 2px;
  transition: transform 200ms, opacity 200ms;
}

.burger span.active:nth-child(1) {
  transform: translateY(6px) rotate(45deg);
}

.burger span.active:nth-child(2) {
  opacity: 0;
}

.burger span.active:nth-child(3) {
  transform: translateY(-6px) rotate(-45deg);
}

@media (max-width: 920px) {
  .submenu {
    position: static;
    min-width: auto;
    box-shadow: none;
    flex-direction: column;
    gap: 0.6rem;
  }

  .nav {
    position: absolute;
    top: 64px;
    left: 0;
    right: 0;
    background: linear-gradient(180deg, rgba(2, 6, 23, 0.98), rgba(2, 6, 23, 0.96));
    flex-direction: column;
    padding: 0.75rem 1rem;
    gap: 0.25rem;
    transform: translateY(-10px);
    opacity: 0;
    pointer-events: none;
    transition: opacity 180ms, transform 180ms;
  }

  .nav.open {
    opacity: 1;
    pointer-events: auto;
    transform: translateY(0);
  }

  .burger {
    display: flex;
  }

  .search-btn,
  .cart-btn {
    display: none;
  }
}
</style>
