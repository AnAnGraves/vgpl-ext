<script setup lang="tsx">
import type {
  TwitchExtensionAuthResponse,
  TwitchExtensionContextResponse,
} from "@/common/interfaces/twitch.interface";

const errorMessage: Ref<string | null> = ref(null);
const username: Ref<string> = ref("");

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

window.Twitch.ext.configuration.onChanged(() => {
  if (window.Twitch.ext.configuration.broadcaster) {
    try {
      // Parse the JSON data saved by the broadcaster
      const config = JSON.parse(
        window.Twitch.ext.configuration.broadcaster.content,
      );
      console.log("Loaded configuration:", config);

      // Apply your config changes here (e.g., updating UI elements)
      username.value = config.username;
    } catch (err) {
      console.error("Failed to parse broadcaster config: " + err);
    }
  }
});

function clearError() {
  errorMessage.value = null;
}

function setUsernameInConfig() {
  console.log(
    "setting broadcaster config: " +
      JSON.stringify({ username: username.value }),
  );
  window.Twitch.ext.configuration.set(
    "broadcaster",
    "1",
    JSON.stringify({ username: username.value }),
  );
  console.log(
    "broadcaster config: " +
      JSON.stringify(window.Twitch.ext.configuration.broadcaster),
  );
}
</script>

<template>
  <div id="App">
    <div id="Register" class="vgpl-container">
      <div class="flex flex-row">
        <div class="vgpl-small-title">Streamer Config</div>
      </div>

      <div class="vgpl-profile-form">
        <form
          name="update_email"
          method="POST"
          @submit.prevent="setUsernameInConfig"
        >
          <div class="row">
            <div class="label">
              <label for="email">Username:</label>
            </div>
          </div>
          <div class="row">
            <div class="input">
              <input v-model="username" type="text" name="email" />
            </div>
          </div>
          <div class="row">
            <div class="button vgpl-button-neutral">
              <button type="submit">Set</button>
            </div>
          </div>
        </form>
      </div>
      <div
        v-if="errorMessage && errorMessage.length"
        class="vgpl-error-container"
      >
        <button class="vgpl-button vgpl-button-danger" @click="clearError">
          <span class="icon-[mdi--close-outline]" />
        </button>
        <span class="text-body-large">{{ errorMessage }}</span>
      </div>
    </div>
  </div>
</template>
