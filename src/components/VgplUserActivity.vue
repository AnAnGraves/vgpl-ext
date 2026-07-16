<script setup lang="tsx">
import { ref } from "vue";
import * as Vgpl from "@/common";
import * as Steam from "@/SteamInterface";
import VgplRecentSteamGameCard from "@/components/VgplRecentSteamGameCard.vue";
import VgplErrorTemplate from "@/components/VgplErrorTemplate.vue";

import type {
  TwitchExtensionAuthResponse,
  TwitchExtensionContextResponse,
} from "@/common/interfaces/twitch.interface";

const dataLoading: Ref<boolean> = ref(true); //starts loading immediately here
const gameData: Ref<Steam.RecentGameCards | undefined> = ref<
  Steam.RecentGameCards | undefined
>();
const errorMessage: Ref<string | undefined> = ref<string>();

const username: Ref<string> = ref<string>("Admin");

window.Twitch.ext.onAuthorized((auth: TwitchExtensionAuthResponse) => {
  console.log("AUTH:\n" + JSON.stringify(auth));
});

window.Twitch.ext.onContext(
  (
    context: TwitchExtensionContextResponse,
    changedContextProperties: string[],
  ) => {
    console.log("CONTEXT:\n" + JSON.stringify(context));
    console.log("CHANGED:\n" + JSON.stringify(changedContextProperties));
  },
);

window.Twitch.ext.onError((err) => {
  console.log("ERROR:\n" + JSON.stringify(err));
});

let TargetUser: Vgpl.OtherUser = {};
Vgpl.GetUserInfo("Admin") //PUT CORRECT NAME HERE
  .then((response) => {
    TargetUser = response;

    //immediately load games if profile is linked
    if (TargetUser.user) {
      populateGames(TargetUser.user.steamid || "");
    } else if (TargetUser.msg) {
      dataLoading.value = false;
    } else {
      dataLoading.value = false;
      errorMessage.value = "Unknown error fetching user data!";
    }
  })
  .catch((err) => {
    dataLoading.value = false;
    errorMessage.value = "Error fetching user data: " + err;
  });

let CardIdx = 0;
const MaxCardIdx = 65535;

function IndexForCard(): number {
  const out = CardIdx;
  CardIdx = (CardIdx + 1) % MaxCardIdx;
  return out;
}

function clearError() {
  console.log("CLEAR");
  errorMessage.value = undefined;
}

async function populateGames(steamid: string) {
  gameData.value = [];
  dataLoading.value = true;
  clearError();

  gameData.value.push(Steam.RecentLoadingCard);

  const data: Steam.RecentGameCards =
    await Steam.GetRecentGamesForUser(steamid);
  if (data && data.length) {
    gameData.value = [];

    //set slot indices on the cards for v-for - id doesn't work bc errors all return id 0
    const tmpArray = [...data];
    tmpArray.forEach((item) => {
      item.idx = IndexForCard();
    });

    gameData.value.push(...tmpArray);
  } else {
    gameData.value = [];
    gameData.value.push(Steam.RecentErrorCard);
    errorMessage.value = "Server returned no game data!";
  }

  dataLoading.value = false;
}
</script>

<template>
  <div className="App">
    <VgplErrorTemplate
      v-if="!username.length"
      message="Username Not Configured!"
    />
    <div
      v-else
      class="vgpl-main max-w-twitch-iframe flex flex-col items-center"
    >
      <div class="sticky top-0 z-10 flex w-full flex-row bg-neutral-950">
        <div class="vgpl-small-title mb-3">Recent Steam Games</div>
      </div>

      <div
        v-if="TargetUser.user && TargetUser.user.steamlinked"
        class="flex w-full flex-row justify-center"
      >
        <div v-if="gameData" class="vgpl-recent-card-container">
          <div v-for="game in gameData" :key="game.idx || 1">
            <VgplRecentSteamGameCard :game="game" />
          </div>
        </div>
      </div>

      <VgplErrorTemplate
        v-else-if="TargetUser.user && !TargetUser.user.steamlinked"
        message="User has not linked their Steam account!"
      />

      <VgplErrorTemplate v-else-if="TargetUser.msg" :message="TargetUser.msg" />

      <div v-show="dataLoading" class="pa-2 m-2 rounded text-center">
        <span>Loading...</span>
      </div>

      <div
        v-if="errorMessage && errorMessage.length"
        class="vgpl-text-danger m-2 rounded-md border border-neutral-500 p-2"
      >
        <div class="flex flex-row items-center justify-center gap-3 px-2 py-1">
          <button class="vgpl-button vgpl-button-danger" @click="clearError">
            <span class="icon-[mdi--close-outline]" />
          </button>
          <span class="text-body-large">{{ errorMessage }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
