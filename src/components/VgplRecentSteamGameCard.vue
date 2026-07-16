<script setup lang="tsx">
import { ref } from "vue";
import * as Steam from "@/SteamInterface";
import * as Igdb from "@/IgdbInterface";

interface Props {
  game: Steam.RecentGameCard;
}

const SummaryOpen: Ref<boolean> = ref(false);

const props = defineProps<Props>();

function GetSummaryClass() {
  return SummaryOpen.value
    ? "card-summary-body open"
    : "card-summary-body closed";
}
</script>

<template>
  <div class="recent-card-main">
    <div class="card-title">
      <a :href="props.game.url">{{ props.game.title }}</a>
    </div>
    <div class="card-infobox">
      <div class="infobox-left">
        <div class="card-infobox-image">
          <img :src="props.game.cover" />
        </div>
        <div class="infobox-playtime">
          <div>Two Weeks:</div>
          <div>* {{ props.game.playtime_recent }}</div>
          <div>All Time:</div>
          <div>* {{ props.game.playtime_all }}</div>
        </div>
      </div>

      <div class="card-infobox-data">
        <div>Developer:</div>
        <div>{{ Igdb.GetDeveloperString(props.game) }}</div>
        <div>Publisher:</div>
        <div>{{ Igdb.GetPublisherString(props.game) }}</div>
        <div>Genre:</div>
        <div>{{ Igdb.GetGenreString(props.game) }}</div>
        <div>Released:</div>
        <div>{{ props.game.release_date }}</div>
      </div>
    </div>
    <div class="card-summary-label" @click="SummaryOpen = !SummaryOpen">
      <div>Summary</div>
      <div class="vgpl-dropdown-arrow">{{ SummaryOpen ? "^" : "v" }}</div>
    </div>
    <div :class="GetSummaryClass()">
      {{ JSON.stringify(props.game.desc) }}
    </div>
  </div>
</template>
