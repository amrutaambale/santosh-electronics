<template>
  <main class="offers-page">

    <!-- HERO -->
    <section class="offers-hero text-white text-center">
      <div class="container">
        <h1 class="fw-bold">Special Offers & Deals</h1>
        <p>Save big on TVs, Refrigerators, ACs and Washing Machines</p>
      </div>
    </section>


    <!-- OFFERS GRID -->
    <section class="container py-5">

      <h3 class="mb-4">Hot Deals</h3>

      <div class="row g-4">

        <div
          class="col-md-3"
          v-for="offer in offers"
          :key="offer.id"
        >

          <div class="card offer-card h-100">

            <!-- Discount Badge -->
            <span class="badge bg-danger discount-badge">
              {{ offer.discount }}% OFF
            </span>

            <img
              :src="offer.image"
              class="card-img-top"
            >

            <div class="card-body">

              <h6>{{ offer.name }}</h6>

              <p class="mb-1">

                <span class="new-price">
                  ₹{{ offer.newPrice.toLocaleString() }}
                </span>

                <span class="old-price">
                  ₹{{ offer.oldPrice.toLocaleString() }}
                </span>

              </p>

              <button class="btn btn-primary w-100">
                Shop Now
              </button>

            </div>

          </div>

        </div>

      </div>

    </section>


    <!-- COUPON SECTION -->
    <section class="coupon-section text-center text-white">

      <div class="container">

        <h3>Extra 10% OFF</h3>

        <p>Use Coupon Code</p>

        <div class="coupon-code">
          SANTOSH10
        </div>

      </div>

    </section>


    <!-- CTA -->
    <section class="container text-center py-5">

      <h3>Limited Time Offers</h3>

      <p>Don't miss these amazing deals</p>

      <router-link
        to="/products"
        class="btn btn-dark"
      >
        Browse Products
      </router-link>

    </section>

  </main>
</template>


<script>
export default {

  name: "Offers",

  data() {

    return {

      offers: [

        {
          id: 1,
          name: "Samsung 55\" Smart TV",
          oldPrice: 65000,
          newPrice: 49999,
          discount: 23,
          image:
            "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=400"
        },

        {
          id: 2,
          name: "LG Double Door Fridge",
          oldPrice: 42000,
          newPrice: 33999,
          discount: 19,
          image:
            "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400"
        },

        {
          id: 3,
          name: "Voltas 1.5 Ton AC",
          oldPrice: 48000,
          newPrice: 38999,
          discount: 18,
          image:
            "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=400"
        },

        {
          id: 4,
          name: "Bosch Washing Machine",
          oldPrice: 35000,
          newPrice: 26999,
          discount: 22,
          image:
            "https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?w=400"
        }

      ]

    }

  }

}
</script>


<style scoped>

.offers-hero {

  background: linear-gradient(90deg,#0f172a,#0369a1);
  padding: 60px 20px;

}

.offer-card {

  border-radius: 12px;
  overflow: hidden;
  transition: 0.3s;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);

}

.offer-card:hover {

  transform: translateY(-8px);

}

.offer-card img {

  height: 180px;
  object-fit: cover;

}

.discount-badge {

  position: absolute;
  top: 10px;
  left: 10px;

}

.old-price {

  text-decoration: line-through;
  color: gray;
  margin-left: 8px;

}

.new-price {

  color: #0369a1;
  font-weight: bold;

}

.coupon-section {

  background: linear-gradient(90deg,#0369a1,#0f172a);
  padding: 50px;

}

.coupon-code {

  display: inline-block;
  background: white;
  color: black;
  padding: 10px 20px;
  font-weight: bold;
  border-radius: 8px;
  margin-top: 10px;

}

</style>