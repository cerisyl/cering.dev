<script lang="js">
  let { children, classes=[], href, external } = $props();
  import { audio, playSound } from "src/routes/sfx.svelte";

  const classArr    = ["block-link", ...classes];
  const target      = external ? "_blank" : undefined;
  const rel         = external ? "noopener" : undefined;
  const classesAll  = classArr.join(" ");
</script>

<a class={classesAll} {href} {target} {rel} onclick={() => playSound(audio.press)}>
  {@render children()}
</a>