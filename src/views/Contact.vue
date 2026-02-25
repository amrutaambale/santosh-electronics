<template>
  <main class="contact-page">

    <!-- HERO -->
    <section class="contact-hero text-white">
      <div class="container text-center">
        <h1>Contact Santosh Electronics</h1>
        <p>We are here to help you with your electronics needs</p>
      </div>
    </section>


    <!-- CONTACT SECTION -->
    <section class="container py-5">

      <div class="row g-4">

        <!-- FORM -->
        <div class="col-lg-6">

          <div class="card contact-card">

            <h4 class="mb-3">Send us a Message</h4>

            <form @submit.prevent="submitForm">

              <div class="mb-3">
                <label>Name</label>
                <input v-model="form.name" type="text" class="form-control">
              </div>

              <div class="mb-3">
                <label>Email</label>
                <input v-model="form.email" type="email" class="form-control">
              </div>

              <div class="mb-3">
                <label>Phone</label>
                <input v-model="form.phone" type="text" class="form-control">
              </div>

              <div class="mb-3">
                <label>Message</label>
                <textarea v-model="form.message" class="form-control"></textarea>
              </div>

              <button class="btn btn-primary w-100">
                Send Message
              </button>

              <p v-if="success" class="text-success mt-3">
                Message sent successfully!
              </p>

            </form>

          </div>

        </div>


        <!-- CONTACT INFO -->
        <div class="col-lg-6">

          <div class="card contact-card">

            <h4 class="mb-3">Contact Information</h4>

            <p>
              📍 123 Market Road, Main City, India
            </p>

            <p>
              📞 +91 12345 67890
            </p>

            <p>
              ✉ info@santosh-electronics.com
            </p>

            <p>
              🕒 Mon – Sat: 10 AM – 7 PM
            </p>


            <!-- GOOGLE MAP -->
            <iframe
              class="map"
              src="https://maps.google.com/maps?q=mumbai&t=&z=13&ie=UTF8&iwloc=&output=embed"
            >
            </iframe>

          </div>

        </div>

      </div>

    </section>

  </main>
</template>


<script>
export default {

  data() {

    return {

      success: false,

      form: {
        name: "",
        email: "",
        phone: "",
        message: ""
      }

    }

  },

  methods: {

    submitForm(){

      if(!this.form.name || !this.form.email || !this.form.message){

        alert("Please fill required fields")
        return

      }

      this.success = true

      this.form = {
        name:"",
        email:"",
        phone:"",
        message:""
      }

    }

  }

}
</script>


<style scoped>

.contact-hero {

  background: linear-gradient(90deg,#0f172a,#0369a1);
  padding: 60px 20px;

}

.contact-card {

  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);

}

.contact-card:hover {

  transform: translateY(-5px);
  transition: 0.3s;

}

.map {

  width: 100%;
  height: 250px;
  border-radius: 10px;
  margin-top: 15px;
  border: none;

}

.btn-primary {

  background: #0369a1;
  border: none;

}

.btn-primary:hover {

  background: #0f172a;

}

</style>