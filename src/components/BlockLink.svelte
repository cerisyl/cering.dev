<script lang="js">
  let { children, classes=[], href, external } = $props();
  import { audio, playSound } from "src/routes/sfx.svelte";

  const classArr    = ["block-link", ...classes];
  const target      = external ? "_blank" : "_self"
  const rel         = external ? "noopener" : ""
  const classesAll  = classArr.join(" ");
</script>

<a class={classesAll} {href} {target} {rel} onclick={() => playSound(audio.press)}>
  {@render children()}
</a>