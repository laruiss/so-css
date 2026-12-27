<script setup lang="ts">
import { SoShapeWrap } from '@so-css/vue'
</script>

<template>
  <SoShapeWrap
    side="end"
    shape="polygon(100% 0, 100% 100%, 0 100%)"
    margin="0.5rem"
  >
    <template #visual>
      <div class="triangle" />
    </template>
    <p>
      Text no longer has to stop at the edge of a rectangle. With
      CSS shapes, it follows the actual outline of the visual next
      to it: the opaque area of an image, or a circle, an ellipse or
      a polygon. Nothing is measured or positioned in JavaScript:
      the browser lays out each line around the shape, and keeps
      doing it as the column is resized, the font changes or the
      text is translated. Once past the visual, the lines take the
      full width of the column again, like in any other paragraph.
      Try it: make the window narrower, or zoom in, and the text
      finds its way.
    </p>
  </SoShapeWrap>
</template>

<style>
.triangle {
  width: 140px;
  height: 140px;
  background: rebeccapurple;
  clip-path: polygon(100% 0, 100% 100%, 0 100%);
}
</style>
