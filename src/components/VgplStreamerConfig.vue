<script setup lang="tsx">
const errorMessage: Ref<string | null> = ref(null);
const username: Ref<string> = ref("");

function clearError() {
  errorMessage.value = null;
}
</script>

<template>
  <div id="App">
    <VgplNavBar />
    <div id="Register" class="vgpl-container">
      <div class="flex flex-row">
        <div class="vgpl-title mb-3">Streamer Config</div>
      </div>

      <div class="vgpl-profile-form">
        <form name="update_email" method="POST" @submit.prevent>
          <div class="row">
            <div class="label">
              <label for="email">E-Mail:</label>
            </div>
            <div class="input">
              <input v-model="username" type="text" name="email" />
            </div>
            <div class="vgpl-button-neutral">
              <button type="submit">Update Email</button>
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
