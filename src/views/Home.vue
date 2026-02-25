<template>
  <main class="home">

    <!-- HERO SECTION -->
    <section class="hero">
      <div class="hero-overlay"></div>

      <div class="container hero-content">

        <div class="hero-left">

          <h1>Upgrade Your Home with Smart Appliances</h1>

          <p>
            Discover latest TVs, Refrigerators, Washing Machines & ACs at unbeatable prices.
          </p>

          <div class="hero-buttons">

            <router-link to="/products" class="btn shop-btn">
              Shop Now →
            </router-link>

            <router-link to="/about" class="btn explore-btn">
              Explore More
            </router-link>

          </div>

          <div class="hero-stats">

            <div>
              <strong>10,000+</strong>
              <span>Customers</span>
            </div>

            <div>
              <strong>500+</strong>
              <span>Products</span>
            </div>

            <div>
              <strong>4.8★</strong>
              <span>Ratings</span>
            </div>

          </div>

        </div>

        <div class="hero-right">

          <img src="../assets/images/tv.jpg" class="hero-img main">

          <img src="../assets/images/fridge.jpg" class="hero-img small">

        </div>

      </div>
    </section>


    <!-- CATEGORIES -->
    <section class="categories">
      <div class="container">

        <button class="cat">TV & Home Theater</button>
        <button class="cat">Kitchen Appliances</button>
        <button class="cat">Washing Machines</button>
        <button class="cat">Air Conditioners</button>

      </div>
    </section>


    <!-- FEATURED PRODUCTS -->
    <section class="featured">

      <div class="container">

        <h2>Featured Products</h2>

        <p class="subtitle">
          Best selling and latest appliances
        </p>

        <div class="product-grid">

          <div
            v-for="product in products"
            :key="product.id"
            class="product"
          >

            <div
              class="thumb"
              :style="{ backgroundImage: `url(${product.image})` }"
            ></div>

            <div class="info">

              <h3>{{ product.name }}</h3>

              <p class="price">₹{{ product.price.toLocaleString() }}</p>

              <button
                class="add"
                @click="addToCart(product)"
              >
                Add to Cart
              </button>

            </div>

          </div>

        </div>

      </div>

    </section>


    <!-- BENEFITS -->
    <section class="benefits">

      <div class="container benefit-grid">

        <div class="benefit">
          🚚
          <h4>Free Delivery</h4>
          <p>On orders above ₹999</p>
        </div>

        <div class="benefit">
          🛡️
          <h4>1 Year Warranty</h4>
          <p>Trusted product protection</p>
        </div>

        <div class="benefit">
          🔄
          <h4>Easy Returns</h4>
          <p>30-day return policy</p>
        </div>

        <div class="benefit">
          📞
          <h4>24/7 Support</h4>
          <p>Always here to help</p>
        </div>

      </div>

    </section>


  </main>
</template>


<script>
import tv from "../assets/images/tv.jpg"
import fridge from "../assets/images/fridge.jpg"
import wm from "../assets/images/wm.jpg"
import ac from "../assets/images/ac.jpg"

export default {

  name: "Home",

  data() {

    return {

      products: [

        {
          id: 1,
          name: "Smart LED TV 50 inch",
          price: 29999,
          image: tv,
        },

        {
          id: 2,
          name: "Double Door Refrigerator",
          price: 25999,
          image: fridge,
        },

        {
          id: 3,
          name: "Front Load Washing Machine",
          price: 19999,
          image: wm,
        },

        {
          id: 4,
          name: "Inverter AC 1.5 Ton",
          price: 34999,
          image: ac,
        },

      ],

    }

  },

  methods: {

    addToCart(product) {

      alert(product.name + " added to cart")

    },

  },

}
</script>


<style scoped>

/* PAGE */
.home {
  background: #f1f5f9;
  padding: 20px;
}


/* CONTAINER */
.container {
  max-width: 1200px;
  margin: auto;
}


/* HERO */
.hero {
  position: relative;
  background: linear-gradient(135deg, #0f172a, #0369a1);
  border-radius: 16px;
  overflow: hidden;
  color: white;
  margin-bottom: 30px;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at right, rgba(255,255,255,0.1), transparent);
}

.hero-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 60px 30px;
  position: relative;
}

.hero-left h1 {
  font-size: 42px;
  margin-bottom: 15px;
}

.hero-left p {
  font-size: 18px;
  margin-bottom: 20px;
}

.hero-buttons {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
}

.shop-btn {
  background: #22c55e;
  padding: 12px 22px;
  border-radius: 10px;
  color: white;
  text-decoration: none;
}

.explore-btn {
  border: 2px solid white;
  padding: 12px 22px;
  border-radius: 10px;
  color: white;
  text-decoration: none;
}

.hero-stats {
  display: flex;
  gap: 30px;
}

.hero-right {
  position: relative;
}

.hero-img.main {
  width: 320px;
  border-radius: 16px;
}

.hero-img.small {
  position: absolute;
  width: 180px;
  left: -80px;
  bottom: -20px;
  border-radius: 16px;
}


/* CATEGORIES */
.categories {
  margin-bottom: 30px;
}

.categories .container {
  display: flex;
  gap: 15px;
}

.cat {
  background: linear-gradient(135deg, #0ea5e9, #0369a1);
  color: white;
  border: none;
  padding: 12px 18px;
  border-radius: 30px;
  cursor: pointer;
}


/* PRODUCTS */
.featured h2 {
  margin-bottom: 5px;
}

.subtitle {
  color: gray;
  margin-bottom: 20px;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 20px;
}

.product {
  background: white;
  border-radius: 14px;
  overflow: hidden;
  transition: 0.3s;
}

.product:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.15);
}

.thumb {
  height: 180px;
  background-size: cover;
  background-position: center;
}

.info {
  padding: 15px;
}

.price {
  font-weight: bold;
  margin: 10px 0;
}

.add {
  background: #0ea5e9;
  color: white;
  border: none;
  padding: 10px;
  border-radius: 8px;
  width: 100%;
}


/* BENEFITS */
.benefits {
  margin-top: 40px;
}

.benefit-grid {
  display: grid;
  grid-template-columns: repeat(4,1fr);
  gap: 20px;
}

.benefit {
  background: white;
  padding: 20px;
  border-radius: 12px;
  text-align: center;
}

</style>