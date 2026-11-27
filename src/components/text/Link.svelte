<script lang="js">
  let { children, classes=[], href, external } = $props();
  import { audio, playSound } from "src/routes/sfx.svelte";

  const classArr    = external ? ["external", ...classes] : classes;
  const target      = external ? "_blank" : undefined;
  const rel         = external ? "noopener" : undefined;
  const classesAll  = classArr.length > 0 ? classArr.join(" ") : null;
</script>

<a class={classesAll} {href} {target} {rel} onclick={() => playSound(audio.click)}>
  {@render children()}
</a>