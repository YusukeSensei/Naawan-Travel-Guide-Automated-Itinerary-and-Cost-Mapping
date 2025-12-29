<template>
  <section class="hero"></section>
  <div class="centered-login">
    <div class="login-header">
      <div class="main-logo-wrapper">
        <img
          src="https://tse1.mm.bing.net/th/id/OIP.mlSOFlCtf6pVgrzqSG8IHgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
          alt="Municipality of Naawan Logo"
          class="main-logo"
        />
      </div>
      <div class="header-card">
        <div class="header-title">Municipality of Naawan</div>
        <div class="header-sub">Tourism Promotion and Destination System</div>
      </div>
    </div>
    <div class="card">
      <h2 class="card-title">Welcome Back</h2>
      <p class="muted">Sign in to access the system</p>
      <form class="form" @submit.prevent="onSubmit">
        <label class="field">
          <div class="label">Email Address</div>
          <input type="email" v-model="email" placeholder="Enter your email address" required />
        </label>
        <label class="field">
          <div class="label">Password</div>
          <input type="password" v-model="password" placeholder="Enter your password" required />
        </label>
        <button class="btn primary" type="submit">Sign In</button>
      </form>
      <a class="forgot" href="#">Forgot Password?</a>
      <div class="demo">
        <strong>Demo Credentials:</strong>
        <div class="demo-item">
          <small>Tourism Officer:</small>
          <div class="cred">tourismofficer@naawan.gov.ph</div>
        </div>
        <div class="demo-item">
          <small>Tourist Spot Manager:</small>
          <div class="cred">touristspot.manager@naawan.gov.ph</div>
        </div>
        <div class="hint">(Use any password for demo)</div>
      </div>
      <p class="copyright">© 2025 Municipality of Naawan<br /><small>Tourism Promotion and Destination System</small></p>
    </div>
  </div>
</template>


<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const email = ref('')
const password = ref('')
const router = useRouter()

function onSubmit() {
  const demoEmails = [
    'tourismofficer@naawan.gov.ph',
    'touristspot.manager@naawan.gov.ph'
  ]
  if (demoEmails.includes(email.value)) {
    router.push('/dashboard')
  } else {
    alert('Invalid credentials. Use demo email.')
  }
}
</script>

<style scoped>
/* Full background image for login */
.hero {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  background-image: url('https://scontent.fdvo1-2.fna.fbcdn.net/v/t39.30808-6/500269917_1066565715526232_2074694695176379739_n.png?_nc_cat=102&ccb=1-7&_nc_sid=cc71e4&_nc_eui2=AeG17HWw3N-n4XjYxiXJ5RIewfMvZS4LyY7B8y9lLgvJjhKOiIO_vcBmZxHw5w_Xp1pklUT2jN4_yer25YCALM3u&_nc_ohc=uWbr84UOPmgQ7kNvwFQzQIV&_nc_oc=AdmbFyW9pgEoI-10hSbBe4ssjCYwQECAY8RFmyXReCJMIu_zqMKRrbatcMNXucPDK2o&_nc_zt=23&_nc_ht=scontent.fdvo1-2.fna&_nc_gid=55xEThnthtNSdb_idBVcew&oh=00_AfmdTsMg4DM6EjLEXmATOkZCysWx5wud7rIvE3sOjAnpjQ&oe=695812A0');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index: 0;
}
.hero::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.25));
}
.main-logo-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
}
.main-logo {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  box-shadow: 0 4px 24px 0 rgba(0,0,0,0.25), 0 0 0 6px #fff;
  background: #fff;
  object-fit: cover;
  border: none;
  display: block;
}
.login-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 20px;
  margin-bottom: 0;
  z-index: 2;
  position: relative;
}
.header-card {
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.10);
  padding: 18px 36px 10px 36px;
  text-align: center;
  min-width: 340px;
  max-width: 95vw;
  margin-bottom: 20px;
}
.header-title {
  font-size: 1.45rem;
  font-weight: 700;
  color: #222;
  margin-bottom: 2px;
}
.header-sub {
  font-size: 1.05rem;
  color: #666;
  font-weight: 400;
}
.centered-login {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 1;
}
.card {
  width: 420px;
  max-width: calc(100% - 2rem);
  background: rgba(255,255,255,0.95);
  border-radius: 14px;
  padding: 22px;
  box-shadow: 0 10px 40px rgba(6, 24, 44, 0.3);
  text-align: center;
  backdrop-filter: blur(6px);
  margin-top: 0;
}
.card-title {
  margin: 6px 0 0 0;
  font-size: 1.2rem;
}
.muted {
  color: #6b7280;
  font-size: 0.9rem;
  margin-bottom: 12px;
}
.form .field { text-align: left; margin-top: 12px; }
.label { font-size: 0.85rem; color: #475569; }
input {
  width: 100%;
  margin-top: 8px;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #e6eef2;
  background: #fff;
  box-sizing: border-box;
}
.btn { display: inline-block; width: 100%; padding: 12px; border-radius: 10px; border: none; cursor: pointer; margin-top: 14px; }
.btn.primary { background: #3b6b3b; color: white; font-weight: 600; }
.forgot { display: inline-block; margin-top: 10px; color: #4b5563; font-size: 0.9rem; text-decoration: none; }
.forgot:hover { text-decoration: underline; }
.demo { margin-top: 16px; background: #f6fbf6; padding: 12px; border-radius: 8px; text-align: left; border: 1px solid #e8f1e8; }
.demo-item { margin-top: 8px; }
.cred { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, 'Roboto Mono', monospace; margin-top: 6px; padding: 8px; background: #fff; border-radius: 6px; border: 1px solid #eef5ef; }
.hint { font-size: 0.85rem; color: #6b7280; margin-top: 8px; }
.copyright { margin-top: 16px; font-size: 0.8rem; color: #6b7280; }

@media (max-width: 480px) {
  .card { width: 92%; padding: 16px; }
  h2 { font-size: 1.05rem; }
}
</style>
