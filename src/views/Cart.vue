<template>
  <div class="cart">
    <h1>Your Shopping Cart</h1>
    <div v-if="cartItems.length === 0">
      <p>Your cart is empty.</p>
    </div>
    <div v-else>
      <ul>
        <li v-for="item in cartItems" :key="item.id">
          <h2>{{ item.name }}</h2>
          <p>Price: {{ item.price }}</p>
          <p>Quantity: {{ item.quantity }}</p>
        </li>
      </ul>
      <div class="cart-total">
        <h2>Total: {{ totalPrice }}</h2>
        <button @click="proceedToCheckout">Proceed to Checkout</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Cart',
  data() {
    return {
      cartItems: [], // This should be populated from the store
    };
  },
  computed: {
    totalPrice() {
      return this.cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    },
  },
  methods: {
    proceedToCheckout() {
      this.$router.push({ name: 'Checkout' });
    },
  },
  mounted() {
    // Fetch cart items from the store or API
  },
};
</script>

<style scoped>
.cart {
  padding: 20px;
}
.cart-total {
  margin-top: 20px;
}
</style>