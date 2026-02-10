<script setup>
import {ref} from 'vue';

let data = ref(new Date().toLocaleString());

let intervalId = setInterval(() => {
  data.value = new Date().toLocaleString();
}, 1000);

</script>

<template>
  <div class="fullscreen flex flex-column">
    <div class="flex flex-row toolbar lm-rounded lm-shadow">
      <div class="subflex">
        <div class="logo">
          <span>EXPRESS</span>
          <sub>esm</sub>
        </div>
        <div class="sublogo">powered by Vue</div>
      </div>
      <div>{{ data }}</div>
      <div class="sublogo">by Voyanet Labs</div>
    </div>
    <div class="flex flex-row">
      <div class="flex flex-column colonnasinistra lm-padding lm-rounded lm-shadow">
        <div>colonna sinistra</div>
      </div>
      <div class="flex colonnadestra lm-padding lm-rounded lm-shadow">
        <div>area principale</div>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>