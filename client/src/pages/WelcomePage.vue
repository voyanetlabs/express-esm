<script setup>
import { ref } from 'vue';

let data = ref(new Date().toLocaleString());

let intervalId = setInterval(() => {
  data.value = new Date().toLocaleString();
}, 1000);

</script>

<template>
  <div class="flex">
    <div class="subflex">
      <div class="logo">EXPRESSesm</div>
      <div class="sublogo">powered by Vue</div>
    </div>
    <div>{{ data }}</div>
    <div class="sublogo">by Voyanet Labs</div>
  </div>
</template>

<style scoped>
.flex {
  padding: 1em;
  font-family: 'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

.subflex {
  flex-direction: column;
}

.logo {
  color: gold;
  text-shadow: 3px 3px 5px black;
  font-size: 4em;
}

.sublogo {
  font-style: italic;
  color: slategray;
  font-size: 1.5em;
}
</style>