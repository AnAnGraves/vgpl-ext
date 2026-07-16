<script setup lang="ts">
const twitchHelper = document.createElement("script");
twitchHelper.setAttribute(
  "src",
  "https://extension-files.twitch.tv/helper/v1/twitch-ext.min.js",
);
document.head.appendChild(twitchHelper);
</script>

<template>
  <main>
    <VgplUserActivity />
  </main>
</template>
