import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import About from '../views/About.vue';
import Products from '../views/Products.vue';
import Contact from '../views/Contact.vue';
import Cart from "../views/Cart.vue"
import Offers from '../views/Offers.vue';

const routes = [
  // Home
  { path: '/', name: 'Home', component: Home },

  // About
  { path: '/about', name: 'About', component: About },

  //  Products
  { path: '/products', name: 'Products', component: Products },
  //  Products category
  {
    path: '/products/:category',
    name: 'ProductsByCategory',
    component: Products,
    props: true
  },
  // Contact
  { path: '/contact', name: 'Contact', component: Contact },

  // Cart
  { path: "/cart", name: 'Cart', component: Cart },

  // Offers
  { path: '/offers',name: 'Offers',component: Offers},
  
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;