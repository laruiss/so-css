<script setup lang="ts">
import { SoDialog } from '@so-css/vue'
</script>

<template>
  <button type="button" commandfor="light" command="show-modal">
    Light dismiss
  </button>

  <SoDialog id="light" title="Light dismiss" closedby="any">
    Click outside this dialog, press Escape or use the close button.
  </SoDialog>
</template>
