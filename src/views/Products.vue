<template>
  <main class="products-page">

    <div class="container">

      <!-- HEADER -->
      <div class="header">

        <div>
          <h1>Our Products</h1>
          <p>Find the best appliances for your home</p>
        </div>

        <!-- SEARCH -->
        <input v-model="search" type="text" placeholder="Search products..." class="search" />

      </div>


      <!-- CATEGORY FILTER -->
      <div class="filters">

        <button v-for="cat in categories" :key="cat" @click="selectedCategory = cat"
          :class="['filter-btn', selectedCategory === cat ? 'active' : '']">
          {{ cat }}
        </button>

      </div>


      <!-- PRODUCTS GRID -->
      <div class="product-grid">

        <div v-for="product in filteredProducts" :key="product.id" class="product-card">

          <div class="product-image" :style="{ backgroundImage: `url(${product.image})` }"></div>

          <div class="product-info">

            <h3>{{ product.name }}</h3>

            <p class="category">{{ product.category }}</p>

            <p class="price">
              ₹{{ product.price.toLocaleString() }}
            </p>

            <button class="btn-cart" @click="addToCart(product)">
              Add to Cart
            </button>

          </div>

        </div>

      </div>

    </div>

  </main>
</template>


<script>
// TVs
import tv from "../assets/images/tv.jpg"
import tv2 from "../assets/images/tv2.jpg"
import tv3 from "../assets/images/tv3.jpg"
import tv4 from "../assets/images/tv4.jpg"
import tv5 from "../assets/images/tv5.jpg"
import tv6 from "../assets/images/tv6.jpg"
import tv7 from "../assets/images/tv7.jpg"
import tv8 from "../assets/images/tv8.jpg"
import tv9 from "../assets/images/tv9.jpg"
import tv10 from "../assets/images/tv10.jpg"
// Refrigerators
import fridge from "../assets/images/fridge.jpg"
import fridge2 from "../assets/images/fridge2.jpg"
import fridge3 from "../assets/images/fridge3.jpg"
import fridge4 from "../assets/images/fridge4.jpg"
import fridge5 from "../assets/images/fridge5.jpg"
import fridge6 from "../assets/images/fridge6.jpg"
import fridge7 from "../assets/images/fridge7.jpg"
import fridge8 from "../assets/images/fridge8.jpg"
import fridge9 from "../assets/images/fridge9.jpg"
import fridge10 from "../assets/images/fridge10.jpg"
// Washing Machines
import wm from "../assets/images/wm.jpg"
import wm2 from "../assets/images/wm2.jpg"
import wm3 from "../assets/images/wm3.jpg"
import wm4 from "../assets/images/wm4.jpg"
import wm5 from "../assets/images/wm5.jpg"
import wm6 from "../assets/images/wm6.jpg"
import wm7 from "../assets/images/wm7.jpg"
import wm8 from "../assets/images/wm8.jpg"
import wm9 from "../assets/images/wm9.jpg"
import wm10 from "../assets/images/wm10.jpg"
// AC
import ac from "../assets/images/ac.jpg"
import ac2 from "../assets/images/ac2.jpg"
import ac3 from "../assets/images/ac3.jpg"
import ac4 from "../assets/images/ac4.jpg"
import ac5 from "../assets/images/ac5.jpg"
import ac6 from "../assets/images/ac6.jpg"
import ac7 from "../assets/images/ac7.jpg"
import ac8 from "../assets/images/ac8.jpg"
import ac9 from "../assets/images/ac9.jpg"
import ac10 from "../assets/images/ac10.jpg"

export default {

  name: "Products",

  data() {

    return {

      search: "",

      selectedCategory: "All",

      categories: [
        "All",
        "TV",
        "Refrigerator",
        "Washing Machine",
        "Air Conditioners",
      ],

      products: [
        // TVs
        { id: 1, name: "Smart LED TV 50 inch", price: 29999, image: tv, category: "TV"},
        { id: 2, name: "LG 50\" 4K UHD Smart TV", price: 34999, image: tv2, category: "TV" },
        { id: 3, name: "Sony Bravia 55\" Smart TV", price: 55999, image: tv3, category: "TV" },
        { id: 4, name: "OnePlus 43\" Android TV", price: 24999, image: tv4, category: "TV" },
        { id: 5, name: "Mi 50\" Smart TV", price: 32999, image: tv5, category: "TV" },
        { id: 6, name: "TCL 55\" QLED TV", price: 41999, image: tv6, category: "TV" },
        { id: 7, name: "Panasonic 43\" LED TV", price: 26999, image: tv7, category: "TV" },
        { id: 8, name: "Realme 50\" Smart TV", price: 29999, image: tv8, category: "TV" },
        { id: 9, name: "Vu 55\" 4K Smart TV", price: 37999, image: tv9, category: "TV" },
        { id: 10, name: "Samsung 65\" Crystal TV", price: 64999, image: tv10, category: "TV" },
        // Refrigerators
        { id: 11, name: "Double Door Refrigerator", price: 25999, image: fridge, category: "Refrigerator" },
        { id: 12, name: "Samsung 253L Refrigerator", price: 23999, image: fridge2, category: "Refrigerator" },
        { id: 13, name: "Whirlpool 240L Refrigerator", price: 21999, image: fridge3, category: "Refrigerator" },
        { id: 14, name: "Haier 258L Refrigerator", price: 22999, image: fridge4, category: "Refrigerator" },
        { id: 15, name: "Godrej 265L Refrigerator", price: 24999, image: fridge5, category: "Refrigerator" },
        { id: 16, name: "LG 190L Single Door", price: 17999, image: fridge6, category: "Refrigerator" },
        { id: 17, name: "Samsung 198L Refrigerator", price: 18999, image: fridge7, category: "Refrigerator" },
        { id: 18, name: "Whirlpool 215L Refrigerator", price: 19999, image: fridge8, category: "Refrigerator" },
        { id: 19, name: "Haier 320L Refrigerator", price: 30999, image: fridge9, category: "Refrigerator" },
        { id: 20, name: "Godrej 280L Refrigerator", price: 27999, image: fridge10, category: "Refrigerator" },
         // Washing Machines
        { id: 21, name: "Front Load Washing Machine",price: 19999, image: wm, category: "Washing Machine" },
        { id: 22, name: "Samsung 6.5kg Washing Machine", price: 17999, image: wm2, category: "Washing Machine" },
        { id: 23, name: "Whirlpool 7kg Washing Machine", price: 18999, image: wm3, category: "Washing Machine" },
        { id: 24, name: "IFB 8kg Front Load", price: 32999, image: wm4, category: "Washing Machine" },
        { id: 25, name: "Bosch 7kg Washing Machine", price: 30999, image: wm5, category: "Washing Machine" },
        { id: 26, name: "LG 6kg Top Load", price: 15999, image: wm6, category: "Washing Machine" },
        { id: 27, name: "Samsung 7kg Top Load", price: 16999, image: wm7, category: "Washing Machine" },
        { id: 28, name: "Whirlpool 8kg Washing Machine", price: 21999, image: wm8, category: "Washing Machine" },
        { id: 29, name: "IFB 6.5kg Washing Machine", price: 19999, image: wm9, category: "Washing Machine" },
        { id: 30, name: "Bosch 8kg Front Load", price: 35999, image: wm10, category: "Washing Machine" },
         // AC
        { id: 31, name: "Inverter AC 1.5 Ton", price: 34999, image: ac, category: "Air Conditioners"},
        { id: 32, name: "LG 1.5 Ton Inverter AC", price: 36999, image: ac2, category: "Air Conditioners" },
        { id: 33, name: "Samsung 1 Ton Split AC", price: 28999, image: ac3, category: "Air Conditioners" },
        { id: 34, name: "Daikin 1.5 Ton AC", price: 38999, image: ac4, category: "Air Conditioners" },
        { id: 35, name: "Blue Star 1 Ton AC", price: 27999, image: ac5, category: "Air Conditioners" },
        { id: 36, name: "Hitachi 1.5 Ton AC", price: 40999, image: ac6, category: "Air Conditioners" },
        { id: 37, name: "Voltas 1 Ton AC", price: 26999, image: ac7, category: "Air Conditioners" },
        { id: 38, name: "LG 2 Ton Split AC", price: 54999, image: ac8, category: "Air Conditioners" },
        { id: 39, name: "Samsung 1.5 Ton AC", price: 35999, image: ac9, category: "Air Conditioners" },
        { id: 40, name: "Daikin 2 Ton AC", price: 59999, image: ac10, category: "Air Conditioners" },
      ],

    }

  },
  mounted() {

    const category = this.$route.params.category;

    if (category) {

      if (category === "tvs") this.selectedCategory = "TV";

      if (category === "refrigerators") this.selectedCategory = "Refrigerator";

      if (category === "washing-machines") this.selectedCategory = "Washing Machine";

      if (category === "air-conditioners") this.selectedCategory = "Air Conditioners";

    }

  },
  watch: {

    '$route.params.category'(newCategory) {

      if (newCategory === "tvs") this.selectedCategory = "TV";

      if (newCategory === "refrigerators") this.selectedCategory = "Refrigerator";

      if (newCategory === "washing-machines") this.selectedCategory = "Washing Machine";

      if (newCategory === "air-conditioners") this.selectedCategory = "Air Conditioners";

    }

  },
  computed: {

    filteredProducts() {

      return this.products.filter(product => {

        const matchesCategory =
          this.selectedCategory === "All" ||
          product.category === this.selectedCategory

        const matchesSearch =
          product.name.toLowerCase().includes(this.search.toLowerCase())

        return matchesCategory && matchesSearch

      })

    },

  },

  methods: {

    addToCart(product) {

      alert(product.name + " added to cart")

    },

  },

}
</script>


<style scoped>
.products-page {
  background: #f1f5f9;
  min-height: 100vh;
  padding: 30px 0;
}

.container {
  max-width: 1200px;
  margin: auto;
}


/* HEADER */

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.search {
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ddd;
  width: 250px;
}


/* FILTERS */

.filters {
  margin-bottom: 25px;
  display: flex;
  gap: 10px;
}

.filter-btn {
  border: none;
  padding: 8px 16px;
  border-radius: 20px;
  background: #e2e8f0;
  cursor: pointer;
}

.filter-btn.active {
  background: #0ea5e9;
  color: white;
}


/* PRODUCT GRID */

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}


/* PRODUCT CARD */

.product-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  transition: 0.3s;
}

.product-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
}

.product-image {
  height: 200px;
  background-size: cover;
  background-position: center;
}

.product-info {
  padding: 15px;
}

.category {
  color: gray;
  font-size: 14px;
}

.price {
  font-weight: bold;
  margin: 10px 0;
}

.btn-cart {
  background: #0ea5e9;
  border: none;
  padding: 10px;
  width: 100%;
  border-radius: 8px;
  color: white;
  cursor: pointer;
}

.btn-cart:hover {
  background: #0284c7;
}
</style>