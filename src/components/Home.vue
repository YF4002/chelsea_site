<script setup>
import { ref } from 'vue'
import stadium from '../assets/stamford_bridge.jpg'

</script>

<template>
  <div class="home">
    <p class="welcome">Welcome to the home page of our Chelsea F.C fan site! Here, you can learn more about the club.
       Stay tuned for more exciting content about your favorite football club!
    </p>

  </div>
  <div class="stamford">
    <img :src="stadium" class="stamford-image" alt="Stamford Bridge"/>
  </div>
</template>

<style scoped>
*{
  background-color: #85bbed;
  padding: 0;
  margin: 0;

}
.home {
  display: flex;
  flex-direction: column;
  padding: 2em;
  color: #fff;
}
.welcome {
  font-size: 1.2em;
  text-align: center;
  max-width: 600px;
  align-self: center;
}

.stamford{
  display: flex;
  justify-content: center;
}

.stamford-image {
  display: flex;
  height: 40em;
}



</style>
