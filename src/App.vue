<script setup>

</script>

<template>
  <div class="header">
    <div class="brand">
      <h1 class="title">CHELSEA F.C</h1>
      <img src="/src/assets/chelsea-fc-2.svg" class="logo" alt="Chelsea logo"/>
    </div>

    <nav class="pages">
      <router-link to="/" class="a">Home</router-link>
      <router-link to="/About" class="a">About</router-link>
      <router-link to="/Squad" class="a">Squad</router-link>
    </nav>
  </div>
    <!-- Router will render Home, About, Squad based on the current route -->
    <router-view />
</template>

<style scoped>
.header{
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  padding: 2em;
}

.brand {
  display: flex;
  flex-direction: row;
  gap: 1rem;
  margin-bottom: 0.5em;
}

.title {
  font-size: 2.5em;
  margin: 0; 
}

.logo{
  height: 4em;
}

.pages{
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
}

.a {
  color: #fff;
  text-decoration: none;
  margin: 0 1em;
  font-size: 1.2em;
}
</style>

