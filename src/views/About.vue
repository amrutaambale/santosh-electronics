<template>
  <main class="about-page">

    <!-- HERO SECTION -->
    <section class="hero text-white py-5">
      <div class="container hero-container">

        <div class="hero-text">
          <h1 class="fw-bold">About Santosh Electronics</h1>

          <p class="lead">
            Your trusted destination for quality electronics and home appliances.
            We bring you the best brands, best prices, and best service.
          </p>

          <div class="mt-3">
            <router-link to="/products" class="btn btn-light me-2">
              Shop Products
            </router-link>

            <router-link to="/contact" class="btn btn-outline-light">
              Contact Us
            </router-link>
          </div>
        </div>

        <div class="hero-image">
          <img
            src="../assets/images/electronic_shop.jpg"
            alt="Electronics Store"
          />
        </div>

      </div>
    </section>


    <!-- MISSION -->
    <section class="mission py-5">
      <div class="container grid-2">

        <div>
          <h2>Our Mission</h2>

          <p class="text-muted">
            To provide reliable, affordable and modern technology solutions for
            every home with trusted service and customer satisfaction.
          </p>

          <ul class="list">
            <li>✔ Trusted electronics brands</li>
            <li>✔ Affordable prices</li>
            <li>✔ Fast delivery</li>
            <li>✔ Excellent support</li>
          </ul>

        </div>

        <img
          src="https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=600"
          class="rounded shadow"
        />

      </div>
    </section>


    <!-- WHY CHOOSE US -->
    <section class="why-us py-5 bg-light">
      <div class="container">

        <h2 class="text-center mb-4">
          Why Choose Santosh Electronics
        </h2>

        <div class="grid-4">

          <div class="card-box">
            <div class="icon">💰</div>
            <h5>Best Prices</h5>
            <p>Competitive and affordable pricing</p>
          </div>

          <div class="card-box">
            <div class="icon">🚚</div>
            <h5>Fast Delivery</h5>
            <p>Quick delivery and installation</p>
          </div>

          <div class="card-box">
            <div class="icon">🛠</div>
            <h5>Expert Support</h5>
            <p>Professional customer assistance</p>
          </div>

          <div class="card-box">
            <div class="icon">⭐</div>
            <h5>Trusted Service</h5>
            <p>10+ years trusted experience</p>
          </div>

        </div>

      </div>
    </section>


    <!-- BRANDS -->
    <section class="brands py-5">
      <div class="container text-center">

        <h2 class="mb-4">Brands We Sell</h2>

        <div class="brands-grid">

          <div class="brand">Samsung</div>
          <div class="brand">LG</div>
          <div class="brand">Sony</div>
          <div class="brand">Whirlpool</div>
          <div class="brand">Panasonic</div>
          <div class="brand">Godrej</div>

        </div>

      </div>
    </section>


    <!-- TEAM -->
    <section class="team py-5 bg-light">
      <div class="container">

        <h2 class="mb-4">Meet Our Team</h2>

        <div class="grid-4">

          <div
            class="team-card"
            v-for="member in team"
            :key="member.id"
          >

            <img :src="member.photo" />

            <h5>{{ member.name }}</h5>

            <p>{{ member.role }}</p>

          </div>

        </div>

      </div>
    </section>


    <!-- STATS -->
    <section class="stats py-5">
      <div class="container grid-4 text-center">

        <div v-for="s in stats" :key="s.label">
          <h3>{{ s.value }}</h3>
          <p>{{ s.label }}</p>
        </div>

      </div>
    </section>


    <!-- STORE IMAGE -->
    <section class="store py-5 bg-light">
      <div class="container">

        <h2 class="mb-3">Our Store</h2>

        <img
          src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=900"
          class="store-img"
        />

      </div>
    </section>


    <!-- CTA -->
    <section class="cta text-white text-center py-5">

      <div class="container">

        <h2>Upgrade your home with latest electronics</h2>

        <router-link to="/products" class="btn btn-light mt-3">
          Browse Products
        </router-link>

      </div>

    </section>


  </main>
</template>


<script>
export default {

  name: "About",

  data() {

    return {

      team: [

        {
          id: 1,
          name: "Santosh Kumar",
          role: "Founder",
          photo:
            "https://randomuser.me/api/portraits/men/1.jpg",
        },

        {
          id: 2,
          name: "Neha Sharma",
          role: "Sales Manager",
          photo:
            "https://randomuser.me/api/portraits/women/2.jpg",
        },

        {
          id: 3,
          name: "Amit Patel",
          role: "Support Head",
          photo:
            "https://randomuser.me/api/portraits/men/3.jpg",
        },

        {
          id: 4,
          name: "Priya Singh",
          role: "Customer Support",
          photo:
            "https://randomuser.me/api/portraits/women/4.jpg",
        },

      ],

      stats: [

        {
          label: "Products",
          value: "1500+",
        },

        {
          label: "Customers",
          value: "20,000+",
        },

        {
          label: "Experience",
          value: "10 Years",
        },

        {
          label: "Stores",
          value: "5 Locations",
        },

      ],

    };

  },

};
</script>


<style scoped>

.container {
  max-width: 1200px;
  margin: auto;
  padding: 0 20px;
}

.hero {
  background: linear-gradient(90deg,#0f172a,#0369a1);
}

.hero-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
}

.hero img {
  width: 100%;
  border-radius: 10px;
}

.grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  align-items: center;
}

.grid-4 {
  display: grid;
  grid-template-columns: repeat(4,1fr);
  gap: 20px;
}

.card-box {
  background: white;
  padding: 20px;
  border-radius: 10px;
  text-align: center;
}

.icon {
  font-size: 30px;
}

.brand {
  background: white;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 5px 10px rgba(0,0,0,0.1);
}

.brands-grid {
  display: flex;
  gap: 20px;
  justify-content: center;
}

.team-card {
  background: white;
  padding: 15px;
  text-align: center;
  border-radius: 10px;
}

.team-card img {
  width: 100%;
  border-radius: 10px;
}

.store-img {
  width: 100%;
  border-radius: 10px;
}

.cta {
  background: linear-gradient(90deg,#0369a1,#0f172a);
}

.text-center {
  text-align: center;
}

.bg-light {
  background: #f1f5f9;
}

.text-white {
  color: white;
}

.text-muted {
  color: gray;
}

.btn {
  padding: 10px 20px;
  border-radius: 8px;
  text-decoration: none;
}

.btn-light {
  background: white;
  color: black;
}

.btn-outline-light {
  border: 1px solid white;
  color: white;
}

.list {
  padding-left: 0;
  list-style: none;
}

.list li {
  margin-bottom: 8px;
}

</style>