<script setup lang="tsx">
import { ref } from "vue";
import * as Steam from "@/SteamInterface";

interface Props {
  game: Steam.RecentGameCard;
}

//const SummaryOpen: Ref<boolean> = ref(false);

const props = defineProps<Props>();
/*
function GetSummaryClass() {
  return SummaryOpen.value
    ? "card-summary-body open"
    : "card-summary-body closed";
}
*/
</script>

<template>
  <div class="recent-card-main">
    <div class="card-title">
      <a :href="props.game.url" target="_blank" rel="noopener noreferrer">{{
        props.game.title
      }}</a>
    </div>
    <div class="card-infobox">
      <div class="infobox-left">
        <div class="card-infobox-image">
          <img :src="props.game.cover" />
        </div>
      </div>

      <div class="card-infobox-data">
        <div>Released:</div>
        <div>{{ props.game.release_date }}</div>
        <div>Two Weeks:</div>
        <div>* {{ Steam.GetPlaytimeString(props.game.playtime_2weeks) }}</div>
        <div>All Time:</div>
        <div>* {{ Steam.GetPlaytimeString(props.game.playtime_forever) }}</div>
      </div>
    </div>
    <!---
    <div class="card-summary-label" @click="SummaryOpen = !SummaryOpen">
      <div>Summary</div>
      <div class="vgpl-dropdown-arrow">{{ SummaryOpen ? "^" : "v" }}</div>
    </div>
    <div :class="GetSummaryClass()">
      {{ SummaryOpen ? JSON.stringify(props.game.desc) : "· · ·" }}
    </div>-->
  </div>
</template>
