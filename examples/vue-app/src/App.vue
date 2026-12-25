<script setup lang="ts">
// No so-css import: components and their CSS come from soCssResolver.
const items = [
  { id: 'readable', label: 'ReadableText' },
  { id: 'dialog', label: 'Dialog' },
  { id: 'shape', label: 'ShapeWrap' },
]
</script>

<template>
  <SoToc :items="items" label="Sections" class="toc" />
  <main>
    <section id="readable" class="section">
      <div class="hero">
        <SoReadableText as="h1">
          so-css example
        </SoReadableText>
      </div>
      <SoReadableText mode="contrast" background="navy">
        On navy
      </SoReadableText>
    </section>
    <section id="dialog" class="section">
      <button type="button" commandfor="confirm" command="show-modal">
        Delete file
      </button>
      <SoDialog id="confirm" title="Delete file?">
        This cannot be undone.
        <template #actions>
          <button type="button" commandfor="confirm" command="close">
            Cancel
          </button>
        </template>
      </SoDialog>
    </section>
    <section id="shape" class="section">
      <SoShapeWrap src="/circle.png" alt="" margin="0px">
        <p v-for="n in 20" :key="n" class="line">
          x
        </p>
      </SoShapeWrap>
    </section>
  </main>
</template>

<style>
body { margin: 0; font: 10px/10px monospace; }
.toc { position: fixed; top: 0; right: 0; width: 150px; }
main { width: 600px; }
.section { min-height: 1200px; }
.hero { isolation: isolate; padding: 1rem; background: black; }
.line { margin: 0; }
.so-shape-wrap__visual { width: 200px; max-width: none; }
</style>
