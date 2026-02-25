<template>
  <div class="product-detail">
    <h1>{{ product.name }}</h1>
    <img :src="product.image" alt="Product Image" />
    <p>{{ product.description }}</p>
    <p>Price: {{ product.price }}</p>
    <button @click="addToCart">Add to Cart</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      product: {
        name: '',
        image: '',
        description: '',
        price: 0
      }
    };
  },
  created() {
    const productId = this.$route.params.id;
    // Fetch product details using productId
    // This is a placeholder for the actual fetch logic
    this.product = {
      name: 'Sample Product',
      image: 'path/to/image.jpg',
      description: 'This is a sample product description.',
      price: 99.99
    };
  },
  methods: {
    addToCart() {
      // Logic to add the product to the cart
      console.log(`${this.product.name} added to cart.`);
    }
  }
};
</script>

<style scoped>
.product-detail {
  padding: 20px;
}
.product-detail img {
  max-width: 100%;
  height: auto;
}
</style>