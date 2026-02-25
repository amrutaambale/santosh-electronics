<template>
  <footer class="site-footer">
    <div class="container">
      <div class="brand-col">
        <a class="logo" href="#">
          <span class="logo-icon">🔌</span>
          <span class="logo-text">Santosh Electronics</span>
        </a>
        <p class="tagline">Quality electronics & home appliances — trusted service.</p>
      </div>

      <nav class="links-col" aria-label="Footer navigation">
        <h4>Explore</h4>
        <a href="#about" class="footer-link">About Us</a>
        <a href="#products" class="footer-link">Products</a>
        <a href="#contact" class="footer-link">Contact Us</a>
      </nav>

      <div class="contact-col">
        <h4>Contact</h4>
        <p>
          Email:
          <a href="mailto:info@santosh-electronics.local"
            >info@santosh-electronics.local</a
          >
        </p>
        <p>Phone: <a href="tel:+911234567890">+91 12345 67890</a></p>
        <div class="social">
          <a href="#" aria-label="Facebook">📘</a>
          <a href="#" aria-label="Twitter">🐦</a>
          <a href="#" aria-label="Instagram">📸</a>
        </div>
      </div>
    </div>

    <div class="bottom-bar">
      <div class="container">
        <small
          >© {{ new Date().getFullYear() }} Santosh Electronics. All rights
          reserved.</small
        >
        <div class="bottom-links">
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: "Footer",
};
</script>

<style scoped>
.site-footer {
  background: linear-gradient(180deg, #071029 0%, #0f172a 100%);
  color: #cbd5e1;
  padding-top: 2rem;
  margin-top: 2.5rem;
  box-shadow: 0 -6px 18px rgba(2, 6, 23, 0.5);
}
.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0.75rem 1rem;
  display: flex;
  gap: 2rem;
  align-items: flex-start;
  justify-content: space-between;
}
.brand-col {
  flex: 1.2;
}
.logo {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  text-decoration: none;
  color: inherit;
  font-weight: 700;
}
.logo-icon {
  font-size: 1.6rem;
}
.logo-text {
  background: linear-gradient(90deg, #fff, #cbd5e1);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-size: 1.05rem;
}
.tagline {
  margin-top: 0.5rem;
  color: #94a3b8;
  font-size: 0.95rem;
}
.links-col,
.contact-col {
  flex: 0.9;
}
.links-col h4,
.contact-col h4 {
  margin-bottom: 0.5rem;
  color: #fff;
}
.footer-link {
  display: block;
  color: #cbd5e1;
  text-decoration: none;
  margin: 0.28rem 0;
  transition: color 150ms;
}
.footer-link:hover {
  color: #fff;
}
.contact-col a {
  color: #cbd5e1;
  text-decoration: none;
}
.social {
  margin-top: 0.5rem;
  display: flex;
  gap: 0.6rem;
}
.social a {
  background: rgba(255, 255, 255, 0.04);
  padding: 6px 8px;
  border-radius: 6px;
  color: #fff;
  text-decoration: none;
}
.bottom-bar {
  border-top: 1px solid rgba(255, 255, 255, 0.04);
  margin-top: 1.25rem;
  padding: 0.75rem 0;
}
.bottom-bar .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 1rem;
}
.bottom-links a {
  color: #94a3b8;
  text-decoration: none;
  margin-left: 1rem;
  font-size: 0.95rem;
}
.bottom-links a:hover {
  color: #fff;
}

/* Responsive */
@media (max-width: 820px) {
  .container {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
  .bottom-bar .container {
    flex-direction: column;
    gap: 0.5rem;
    align-items: flex-start;
  }
  .bottom-links {
    display: flex;
    gap: 0.6rem;
  }
}
</style>
