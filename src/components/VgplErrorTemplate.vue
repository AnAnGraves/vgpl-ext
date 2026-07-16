<script setup lang="tsx">
interface Props {
  message: string;
}

const props = defineProps<Props>();
</script>

<template>
  <div class="vgpl-text-danger m-2 rounded-md border border-neutral-500 p-2">
    <div class="flex flex-row items-center justify-center gap-3 px-2 py-1">
      <button class="vgpl-button vgpl-button-danger">
        <span class="icon-[mdi--close-outline]" />
      </button>
      <span class="text-body-large">
        {{ props.message }}
      </span>
    </div>
  </div>
</template>
