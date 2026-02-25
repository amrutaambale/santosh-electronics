<template>
  <div class="checkout">
    <h1>Checkout</h1>
    <form @submit.prevent="handleCheckout">
      <div>
        <label for="name">Name:</label>
        <input type="text" id="name" v-model="customer.name" required />
      </div>
      <div>
        <label for="email">Email:</label>
        <input type="email" id="email" v-model="customer.email" required />
      </div>
      <div>
        <label for="address">Address:</label>
        <input type="text" id="address" v-model="customer.address" required />
      </div>
      <div>
        <label for="payment">Payment Method:</label>
        <select id="payment" v-model="customer.paymentMethod" required>
          <option value="credit">Credit Card</option>
          <option value="paypal">PayPal</option>
        </select>
      </div>
      <button type="submit">Complete Purchase</button>
    </form>
    <div v-if="message">{{ message }}</div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      customer: {
        name: '',
        email: '',
        address: '',
        paymentMethod: 'credit',
      },
      message: '',
    };
  },
  methods: {
    handleCheckout() {
      // Logic for handling checkout process
      this.message = 'Thank you for your purchase!';
      // Reset form or redirect as needed
    },
  },
};
</script>

<style scoped>
.checkout {
  max-width: 600px;
  margin: auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 5px;
}
h1 {
  text-align: center;
}
form div {
  margin-bottom: 15px;
}
</style>