<script setup lang="tsx">
const errorMessage: Ref<string | null> = ref(null);
const username: Ref<string> = ref("");

const version: string = "1";

const ready: Ref<boolean> = ref(false);

if (window.Twitch.ext.configuration?.broadcaster?.content) {
  const config = JSON.parse(
    window.Twitch.ext.configuration.broadcaster.content,
  );

  username.value = config.username;
}

window.Twitch.ext.onAuthorized(() => {
  if (window.Twitch.ext.configuration?.broadcaster?.content) {
    const config = JSON.parse(
      window.Twitch.ext.configuration.broadcaster.content,
    );

    username.value = config.username;
  }
  ready.value = true;
});

window.Twitch.ext.onContext(() => {});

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
  window.Twitch.ext.configuration.set(
    "broadcaster",
    version,
    JSON.stringify({ username: username.value }),
  );
}
</script>

<template>
  <div id="App">
    <div v-if="ready" class="vgpl-container">
      <div class="flex flex-row">
        <div class="vgpl-small-title">Streamer Config</div>
      </div>

      <div class="vgpl-profile-form">
        <form
          name="update_username"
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
    <div v-else>Waiting for Twitch...</div>
  </div>
</template>
