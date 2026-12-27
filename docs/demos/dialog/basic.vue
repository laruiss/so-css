<script setup lang="ts">
import { SoDialog } from '@so-css/vue'
</script>

<template>
  <button type="button" commandfor="confirm" command="show-modal">
    Delete file
  </button>

  <SoDialog id="confirm" title="Delete file?">
    This file will be permanently deleted. This cannot be undone.
    <template #actions>
      <button type="button" commandfor="confirm" command="close">
        Cancel
      </button>
      <button type="button" commandfor="confirm" command="close">
        Delete
      </button>
    </template>
  </SoDialog>
</template>
