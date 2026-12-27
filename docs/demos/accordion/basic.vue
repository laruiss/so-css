<script setup lang="ts">
import { SoAccordion } from '@so-css/vue'
</script>

<template>
  <SoAccordion title="Does it need a script?" open>
    No. The browser toggles the panel, even before Vue has loaded.
  </SoAccordion>
  <SoAccordion title="Can several panels stay open?">
    Yes, unless you give them the same <code>name</code>.
  </SoAccordion>
  <SoAccordion title="Can I search in a closed panel?">
    Chromium opens the panel when it contains the text you look for
    with the browser's search.
  </SoAccordion>
</template>
