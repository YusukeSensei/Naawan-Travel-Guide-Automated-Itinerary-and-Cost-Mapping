<template>
  <nav class="navbar">
    <div class="logo">MySite</div>
    <ul class="menu">
      <li>Home</li>
      <li>About</li>
      <li>Contact</li>
    </ul>
  </nav>
</template>

<script setup></script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  padding: 20px 50px;
  background: #ffffff;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
}
.menu {
  display: flex;
  gap: 20px;
  list-style: none;
}
</style>
