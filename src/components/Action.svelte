<script lang="js">
  let { classes=[], href, text, icon, external=true, disabled=false } = $props();
  import { audio, playSound } from "src/routes/sfx.svelte";

  const mainClass   = disabled ? "action-off" : "action";
  const classArr    = [mainClass, "block-link", ...classes];
  const target      = external ? "_blank" : "_self"
  const rel         = external ? "noopener" : ""
  const classesAll  = classArr.join(" ");
</script>

<a class={classesAll} {href} {target} {rel} onclick={() => playSound(audio.press)} title={text} aria-label={text}>
  <span>{text}</span><span class="action-icon">{icon}&nbsp;</span>
</a>