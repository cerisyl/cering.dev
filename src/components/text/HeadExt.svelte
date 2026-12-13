<script lang="js">
  let { text, classes=[], id, page } = $props();
  import BlockLink from '../BlockLink.svelte';
  import Tooltip from '../Tooltip.svelte';
  import linkIcon from 'src/img/icons/link.svg?raw';
  import { audio, playSound } from "src/routes/sfx.svelte";

  const classesAll = classes.length > 0 ? classes.join(" ") : null;

  // copying
  let tooltipText = $state("click to copy!");
  const copyLink = async () => {
    playSound(audio.copy);
    await navigator.clipboard.writeText(`https://cering.dev/${page}#${id}`);
    tooltipText = "copied!";
  };
  const resetTooltipText = async () => {
    await setTimeout(() => {
      tooltipText = "click to copy!";
    }, 100);
  };

</script>

<div {id} class="hx">
  <div class="hx-copy">
    <h2 class="spacer0">{text}</h2>
    <Tooltip text={tooltipText}>
      <button class="hx-copy-button" onclick={copyLink} onmouseleave={resetTooltipText}>
        {@html linkIcon}
      </button>
    </Tooltip>
  </div>
  <BlockLink silent classes={["hx-top"]} href="#top">
    back to top <span class="symbol">↑</span>
  </BlockLink>
</div>