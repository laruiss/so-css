<script setup lang="ts">
import { SoShapeWrap } from '@so-css/vue'
</script>

<template>
  <SoShapeWrap src="/shape-wrap/circle.png" alt="">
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
