<script lang="js">
  let { children, classes=[], href, external, silent=false } = $props();
  import { audio, playSound } from "src/routes/sfx.svelte";

  const classArr    = ["block-link", ...classes];
  const target      = external ? "_blank" : undefined;
  const rel         = external ? "noopener" : undefined;
  const classesAll  = classArr.join(" ");

  const playPress = () => {
    if (silent !== true) { playSound(audio.press) };
  };
</script>

<a class={classesAll} {href} {target} {rel} onclick={() => playPress()}>
  {@render children()}
</a>