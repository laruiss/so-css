<script setup lang="ts">
// Components and their CSS come from soCssResolver. This code runs at build time only.
const sections = [
  {
    id: 'surface',
    label: 'The surface',
    children: [
      { id: 'landmarks', label: 'Three landmarks' },
    ],
  },
  { id: 'phases', label: 'A month of phases' },
  { id: 'colors', label: 'What color is it?' },
  { id: 'eclipse', label: 'In Earth’s shadow' },
  { id: 'questions', label: 'Common questions' },
  { id: 'observation', label: 'Your observation' },
  { id: 'page', label: 'About this page' },
]

const questions = [
  { id: 'illusion', title: 'Why does the Moon look bigger near the horizon?', text: 'It does not get bigger. Hold a coin at arm’s length against it, near the horizon and again a few hours later: it covers the same part of the Moon. This is an illusion of perception, and its exact cause is still debated.' },
  { id: 'dark-side', title: 'Is there a dark side of the Moon?', text: 'There is a far side, which we never see from Earth, but it gets as much sunlight as the near side. During a new moon, the far side is fully lit.' },
  { id: 'daytime', title: 'Why can I see it during the day?', text: 'It is bright enough to stand out against a blue sky, and it is above the horizon for about half of the day. Try the afternoon around first quarter, or the morning around last quarter.' },
]

const landmarks = [
  {
    id: 'tranquility',
    name: 'Sea of Tranquility',
    kind: 'Lava plain',
    size: 'About 870 km across',
    text: 'A basalt plain, dark because its rock is rich in iron. Apollo 11 landed near its southern edge on 20 July 1969.',
    look: 'Right of center, easy to see with the naked eye.',
  },
  {
    id: 'tycho',
    name: 'Tycho',
    kind: 'Impact crater',
    size: 'About 85 km across',
    text: 'One of the youngest large craters, roughly 108 million years old. Its bright rays cross much of the near side.',
    look: 'Far south, brightest around the full moon.',
  },
  {
    id: 'copernicus',
    name: 'Copernicus',
    kind: 'Impact crater',
    size: 'About 93 km across',
    text: 'A crater with terraced walls and a group of central peaks, formed around 800 million years ago.',
    look: 'Left of center, best one or two days after first quarter.',
  },
]

const phases = [
  { name: 'New moon', at: 0, rises: 'Rises at sunrise' },
  { name: 'Waxing crescent', at: 0.125, rises: 'Rises mid-morning' },
  { name: 'First quarter', at: 0.25, rises: 'Rises around noon' },
  { name: 'Waxing gibbous', at: 0.375, rises: 'Rises mid-afternoon' },
  { name: 'Full moon', at: 0.5, rises: 'Rises at sunset' },
  { name: 'Waning gibbous', at: 0.625, rises: 'Rises mid-evening' },
  { name: 'Last quarter', at: 0.75, rises: 'Rises around midnight' },
  { name: 'Waning crescent', at: 0.875, rises: 'Rises before dawn' },
]

/** Lit part of the disc, as seen from the northern hemisphere (drawn waxing, mirrored when waning). */
function litPath(at: number): string {
  const terminator = Math.cos(2 * Math.PI * at)
  return `M0 -1A1 1 0 0 1 0 1A${Math.abs(terminator).toFixed(3)} 1 0 0 ${terminator > 0
    ? 0
    : 1} 0 -1Z`
}

const phaseOptions = [
  { value: 'new-moon', label: 'New moon' },
  { value: 'full-moon', label: 'Full moon' },
  {
    label: 'Growing',
    options: phaseChoices(0, 0.5),
  },
  {
    label: 'Shrinking',
    options: phaseChoices(0.5, 1),
  },
]

/** Options for the phases strictly between two points of the cycle. */
function phaseChoices(start: number, end: number): { value: string, label: string }[] {
  return phases
    .filter(({ at }) => at > start && at < end)
    .map(({ name }) => ({
      value: name.toLowerCase().replaceAll(' ', '-'),
      label: name,
    }))
}

const colors = [
  { name: 'High in the sky', background: '#eef0f3' },
  { name: 'Near the horizon', background: '#f0a541' },
  { name: 'Total eclipse', background: '#7d2415' },
  { name: 'Earthshine', background: '#26364f' },
  { name: 'The actual rock', background: '#4c4a48' },
]

const accents = [
  { id: 'tide', label: 'Tide' },
  { id: 'harvest', label: 'Harvest' },
  { id: 'eclipse', label: 'Eclipse' },
]
const schemes = [
  { id: 'system', label: 'System' },
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
]
</script>

<template>
  <SoStickyHeader id="masthead" class="masthead">
    <a class="masthead__home" href="#top" interestfor="masthead-hint" aria-describedby="masthead-hint">The Moon</a>
    <SoTooltip id="masthead-hint" placement="bottom">
      You are not imagining it: this bar changes its background and gains a shadow when it sticks. It also gets lighter when you scroll back up. All of it is CSS.
    </SoTooltip>
    <nav aria-label="Project">
      <a href="https://so-css.netlify.app/">Docs</a>
      <a href="https://github.com/laruiss/so-css">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
        so-css on GitHub
      </a>
    </nav>
  </SoStickyHeader>

  <div id="top" class="hero">
    <SoReadableText as="h1" class="hero__title">
      Half of it is always lit
    </SoReadableText>
  </div>

  <div id="menu" class="layout">
    <aside class="aside">
      <SoToc :items="sections" label="On this page" />
      <p class="unsupported unsupported--toc">
        Your browser does not highlight the current section yet. The links still work.
      </p>
    </aside>

    <main>
      <p class="lead">
        A short field guide to the Moon. It is also a demo: the menu follows your reading, text wraps around shapes and dialogs open, all without a single line of JavaScript on this page.
      </p>
      <p class="unsupported unsupported--page">
        This page uses recent CSS and HTML that your browser does not fully support, so some parts may look plain or not respond.
      </p>

      <p class="unsupported unsupported--sticky-header">
        Your browser does not make the bar at the top look raised yet. The bar still stays visible while you scroll.
      </p>

      <section id="surface">
        <h2>The surface</h2>
        <SoShapeWrap src="/moon.svg" alt="Drawing of the near side of the Moon, with dark plains and bright craters" margin="1.5rem" class="moon">
          <p>Look up on a clear night and you always see the same face. The Moon turns once on its axis in the time it takes to go around Earth, so the far side stayed unknown until a Soviet probe, Luna 3, photographed it in 1959.</p>
          <p>The dark patches are called seas, or maria. Early observers thought they might hold water. They are plains of basalt, left by lava that filled huge impact basins billions of years ago. The brighter areas around them are older highlands, covered in craters.</p>
          <p>With no air and no rain, almost nothing wears the surface down. A footprint left by an astronaut can last for millions of years.</p>
        </SoShapeWrap>

        <h3 id="landmarks">
          Three landmarks
        </h3>
        <p>You can find these with binoculars. Pick one to see where to look.</p>
        <ul class="landmarks">
          <li v-for="landmark in landmarks" :key="landmark.id">
            <button type="button" class="button" :commandfor="landmark.id" command="show-modal" :interestfor="`${landmark.id}-size`" :aria-describedby="`${landmark.id}-size`">
              {{ landmark.name }}
            </button>
            <SoTooltip :id="`${landmark.id}-size`">
              {{ landmark.size }}
            </SoTooltip>
          </li>
        </ul>
        <p class="unsupported unsupported--tooltip">
          Your browser does not show tooltips on these buttons yet. The size of each landmark is also in its description.
        </p>
        <SoDialog v-for="landmark in landmarks" :id="landmark.id" :key="landmark.id" :title="landmark.name" closedby="any">
          <p class="landmark__facts">
            {{ landmark.kind }}. {{ landmark.size }}.
          </p>
          <p>{{ landmark.text }}</p>
          <p><strong>Where to look:</strong> {{ landmark.look }}</p>
          <template #actions>
            <button type="button" class="button" :commandfor="landmark.id" command="close">
              Done
            </button>
          </template>
        </SoDialog>
      </section>

      <section id="phases">
        <h2>A month of phases</h2>
        <p>The Sun always lights one half of the Moon. What changes is how much of that half faces us. The full cycle takes about 29.5 days, and the phase also tells you when the Moon rises.</p>
        <SoCarousel id="phase-carousel" label="Phases of the Moon" previous-label="Previous phase" next-label="Next phase" centered class="phases">
          <SoCarouselSlide v-for="phase in phases" :key="phase.name" :label="phase.name">
            <svg viewBox="-1.05 -1.05 2.1 2.1" aria-hidden="true">
              <circle r="1" class="phases__dark" />
              <path v-if="phase.at" :d="litPath(phase.at)" :transform="phase.at > 0.5 ? 'scale(-1 1)' : undefined" class="phases__lit" />
            </svg>
            <strong>{{ phase.name }}</strong>
            <span>{{ phase.rises }}</span>
          </SoCarouselSlide>
        </SoCarousel>
        <p class="unsupported unsupported--carousel">
          Your browser does not show buttons and dots under the phases yet. Swipe or scroll sideways to see all eight.
        </p>
        <p class="note">
          Drawn as seen from the northern hemisphere. In the southern hemisphere, the lit side is reversed.
        </p>
      </section>

      <section id="colors">
        <h2>What color is it?</h2>
        <p>It looks white against a black sky, but its rock is about as dark as worn asphalt. Near the horizon, the air scatters blue light away and the Moon turns orange. The browser chose the text color of each label below to suit its background.</p>
        <ul class="colors">
          <li v-for="color in colors" :key="color.name">
            <SoReadableText mode="contrast" :background="color.background" class="colors__label">
              {{ color.name }}
            </SoReadableText>
          </li>
        </ul>
      </section>

      <section id="eclipse">
        <h2>In Earth’s shadow</h2>
        <SoShapeWrap side="end" shape="polygon(100% 0, 100% 100%, 0 50%)" margin="1rem" class="cone">
          <template #visual>
            <div class="cone__shadow" />
          </template>
          <p>Earth casts a cone of shadow about 1.4 million kilometers long, pointing away from the Sun. The Moon crosses it only when it is full, and only if the three bodies line up closely enough. Its orbit is tilted by about five degrees, so most months it passes above or below.</p>
          <p>At the Moon’s distance the shadow is still more than twice as wide as the Moon, which is why totality can last over an hour and a half. The Moon does not vanish: sunlight bent through our atmosphere still reaches it, tinted red by every sunrise and sunset on Earth at once.</p>
          <p>You can watch a lunar eclipse without any protection for your eyes.</p>
        </SoShapeWrap>
      </section>

      <section id="questions">
        <h2>Common questions</h2>
        <SoAccordion v-for="question in questions" :key="question.id" :title="question.title">
          <p>{{ question.text }}</p>
        </SoAccordion>
        <p class="unsupported unsupported--accordion">
          Your browser does not animate the opening of the answers yet. Everything else works the same.
        </p>
      </section>

      <section id="observation">
        <h2>Your observation</h2>
        <p>Go out tonight, look up, and write down what you see: the phase, the color, the landmarks you recognize.</p>
        <SoSelect id="phase" class="phase" label="Which phase was it?" placeholder="Choose a phase" hint="Your choice stays on this page. It is not sent anywhere, and it is lost when you reload." error="Choose a phase." :options="phaseOptions" required autocomplete="off" />
        <p class="unsupported unsupported--select">
          Your browser opens its own menu for this field instead of a styled one. Everything else works the same.
        </p>
        <SoTextarea label="What did you see?" placeholder="If you add more lines, this field grows in height." hint="Your note stays on this page. It is not sent anywhere, and it is lost when you reload." error="Write at least 10 characters." required minlength="10" autocomplete="off" />
        <p class="unsupported unsupported--textarea">
          Your browser does not show the error message of this field. Your note should have at least 10 characters.
        </p>
      </section>

      <section id="page">
        <h2>About this page</h2>
        <p>It was written with Vue components, rendered to HTML at build time and published without scripts. The controls below are plain radio buttons: CSS reads which one is checked, and every color follows from a single seed.</p>
        <form class="controls">
          <fieldset>
            <legend>Accent</legend>
            <label v-for="(accent, index) in accents" :key="accent.id">
              <input :id="`accent-${accent.id}`" type="radio" name="accent" :checked="index === 0">
              {{ accent.label }}
            </label>
          </fieldset>
          <fieldset>
            <legend>Color scheme</legend>
            <label v-for="(scheme, index) in schemes" :key="scheme.id">
              <input :id="`scheme-${scheme.id}`" type="radio" name="scheme" :checked="index === 0">
              {{ scheme.label }}
            </label>
          </fieldset>
        </form>
        <h3>Where the components are</h3>
        <dl class="components">
          <dt>SoReadableText</dt>
          <dd><a href="#top">The title</a>, which changes color with what is behind it, and <a href="#colors">the color labels</a>.</dd>
          <dt>SoToc</dt>
          <dd><a href="#menu">The menu</a>, which marks the section you are reading.</dd>
          <dt>SoSelect</dt>
          <dd><a href="#phase">The phase you observed</a>, which shows an error message if you go back to the first choice.</dd>
          <dt>SoShapeWrap</dt>
          <dd>The text around <a href="#surface">the Moon</a> and along <a href="#eclipse">Earth’s shadow</a>.</dd>
          <dt>SoCarousel</dt>
          <dd><a href="#phase-carousel">The phases of the Moon</a>, which you can slide with the buttons, the dots or the arrow keys.</dd>
          <dt>SoDialog</dt>
          <dd>The descriptions of <a href="#landmarks">the three landmarks</a>, when you activate their buttons.</dd>
          <dt>SoTooltip</dt>
          <dd>The size of <a href="#landmarks">each landmark</a>, when you hover or focus its button, and a word about <a href="#masthead">the bar at the top</a>.</dd>
          <dt>SoAccordion</dt>
          <dd><a href="#questions">The common questions</a>.</dd>
          <dt>SoStickyHeader</dt>
          <dd><a href="#masthead">The bar at the top</a>, which stays visible while you scroll and then looks raised. It is lighter when you scroll back up.</dd>
          <dt>SoTextarea</dt>
          <dd><a href="#observation">The field for your observation</a>, which grows with your text and shows an error message if you leave it with fewer characters than required.</dd>
        </dl>
        <p><a href="https://github.com/laruiss/so-css/tree/main/examples/demo">Read the source of this page</a></p>
      </section>
    </main>
  </div>
</template>

<style>
:root {
  --so-seed: oklch(50% 0.13 245);
}
:root:has(#accent-harvest:checked) { --so-seed: oklch(54% 0.13 60); }
:root:has(#accent-eclipse:checked) { --so-seed: oklch(48% 0.16 28); }
:root:has(#scheme-light:checked) { color-scheme: light; }
:root:has(#scheme-dark:checked) { color-scheme: dark; }

/* The seed is dark enough for text on light surfaces: lift it on dark ones. */
:root {
  --so-accent: light-dark(var(--so-seed), oklch(from var(--so-seed) 78% c h));
}

body {
  margin: 0;
  background: var(--so-surface);
  color: var(--so-text);
  font: 1.0625rem/1.65 'Avenir Next', Avenir, 'Segoe UI', system-ui, sans-serif;
}

main a { color: var(--so-accent); }
:focus-visible { outline: 3px solid var(--so-accent); outline-offset: 3px; }

.masthead {
  --so-sticky-header-padding: 0.5rem clamp(1rem, 4vw, 3rem);
  font-weight: 600;

  /* Always in view: following a link to it must not move the page. */
  scroll-margin-top: -4rem;
}
/* Fills the free space, so that hovering the bar itself shows its tooltip. */
.masthead__home { flex: 1; min-height: 2.5rem; }
/* Below the bar, to leave the shadow it talks about in view. */
#masthead-hint { --so-tooltip-gap: 1.5rem; }
.masthead nav { display: flex; gap: clamp(1rem, 3vw, 2rem); }
.masthead svg { width: 1.2em; height: 1.2em; fill: currentColor; }
.masthead a { display: inline-flex; align-items: center; gap: 0.4em; color: inherit; text-decoration: none; }
.masthead a:hover { text-decoration: underline; }

/* Night on one side, day on the other: the title crosses the line. */
.hero {
  display: grid;
  align-items: center;
  min-height: min(82svh - 4rem, 42rem);
  padding: 3rem clamp(1rem, 4vw, 3rem);
  isolation: isolate;
  background: radial-gradient(circle at 105% 50%, #e9ecf0 0 62%, #0a0c11 62.1%);
}
.hero__title {
  max-width: 9ch;
  margin: 0;
  font-size: clamp(3.25rem, 13.5vw, 12rem);
  font-weight: 700;
  line-height: 0.95;
  letter-spacing: -0.035em;
}

.layout {
  display: grid;
  grid-template-columns: 13rem minmax(0, 42rem);
  gap: clamp(2rem, 4vw, 5rem);
  max-width: 76rem;
  margin-inline: auto;
  padding: 4rem clamp(1rem, 4vw, 3rem) 8rem;
}
.aside { position: sticky; top: 5rem; align-self: start; }
.lead { margin-top: 0; font-size: 1.375rem; line-height: 1.5; text-wrap: pretty; }

section { margin-top: 5.5rem; }
section, h3 { scroll-margin-top: 1rem; }
#phase { scroll-margin-top: 3rem; }
.phase { margin-block: 1.5rem; }
section > h2 { margin: 0 0 1rem; font-size: 2.25rem; line-height: 1.1; letter-spacing: -0.02em; text-wrap: balance; }
h3 { margin: 2.5rem 0 0.5rem; font-size: 1.25rem; }

.moon .so-shape-wrap__visual { width: 20rem; }
.moon p:first-of-type, .cone p:first-of-type { margin-top: 0; }

.button {
  padding: 0.6rem 1.1rem;
  border: 0;
  border-radius: var(--so-radius);
  background: var(--so-accent);
  color: var(--so-on-accent);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}
.button:hover { background: var(--so-accent-hover); }
.landmarks { display: flex; flex-wrap: wrap; gap: 0.75rem; padding: 0; list-style: none; }
.landmark__facts { color: var(--so-text-muted); }
.so-accordion__body p { margin: 0; }
.so-dialog__body p { margin: 0 0 0.75rem; }

/* The width cuts the last visible phase, to show that there are more. */
.phases { --so-carousel-slide-size: 30%; --so-carousel-side-scale: 0.75; margin: 2rem 0; line-height: 1.35; text-align: center; }
.phases svg { display: block; width: 6rem; margin: 0 auto 0.75rem; }
.phases__dark { fill: #20242d; stroke: var(--so-border); stroke-width: 0.03; }
.phases__lit { fill: #e4e7ec; }
.phases strong, .phases span { display: block; }
.phases span, .note { color: var(--so-text-muted); font-size: 0.9375rem; }

.colors { margin: 2rem 0; padding: 0; list-style: none; --so-readable-text-padding: 1.1rem 1.25rem; --so-readable-text-radius: 0; }
.colors__label { display: block; font-weight: 600; }

.cone .so-shape-wrap__visual { width: 22rem; }
.cone__shadow { aspect-ratio: 1; background: linear-gradient(90deg, #7d2415, #20242d 70%); clip-path: polygon(100% 0, 100% 100%, 0 50%); }

.controls { display: flex; flex-wrap: wrap; gap: 1.5rem 3rem; margin: 2rem 0; }
.controls fieldset { display: flex; flex-wrap: wrap; gap: 0.25rem 1.25rem; margin: 0; padding: 0; border: 0; }
.controls legend { margin-bottom: 0.25rem; padding: 0; font-weight: 600; }
.controls label { display: flex; align-items: center; gap: 0.4rem; min-height: 2.25rem; cursor: pointer; }
.controls input { width: 1.1rem; height: 1.1rem; margin: 0; accent-color: var(--so-accent); }
.components dt { font-weight: 600; }
.components dd { margin: 0 0 0.75rem; }

/* CSS-only notices for browsers missing a feature. */
.unsupported { display: none; color: var(--so-text-muted); font-size: 0.875rem; }
@supports not (scroll-target-group: auto) {
  .unsupported--toc { display: block; }
}
@supports not (container-type: scroll-state) {
  .unsupported--sticky-header { display: block; }
}
@supports not selector(::scroll-button(*)) {
  .unsupported--carousel { display: block; }
}
@supports not (interest-delay: 0s) {
  .unsupported--tooltip { display: block; }
}
@supports not selector(:user-invalid) {
  .unsupported--textarea { display: block; }
}
@supports not (appearance: base-select) {
  .unsupported--select { display: block; }
}
@supports not (interpolate-size: allow-keywords) {
  .unsupported--accordion { display: block; }
}
@supports not (color: contrast-color(red)) {
  .unsupported--page { display: block; }
}

@media (max-width: 52rem) {
  .hero { background: radial-gradient(circle at 160vw 50%, #e9ecf0 0 110vw, #0a0c11 calc(110vw + 1px)); }
  .layout { grid-template-columns: minmax(0, 1fr); padding-top: 2.5rem; }
  .aside { position: static; }
}
@media (max-width: 34rem) {
  section > h2 { font-size: 1.875rem; }
  .lead { font-size: 1.2rem; }
  .phases { --so-carousel-slide-size: 44%; }
  .moon .so-shape-wrap__visual, .cone .so-shape-wrap__visual { width: 9.5rem; }
}
</style>
