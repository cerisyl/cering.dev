<script lang="js">
  let { title, pack, bn, link, contrib } = $props();
  import BlockLink from "./BlockLink.svelte";

  // function to import banners
  const banners = import.meta.glob(
    `/src/data/packs/**/**.png`,
    { eager: true, query: '?url', import: 'default' }
  );
  let Banner = banners[`/src/data/packs/misc/${bn}.png`]

  // binding to width
  let titleWidth  = $state(0);
  let windowWidth = $state(0);
  let clearance = $derived(windowWidth - (96+132) - titleWidth);
</script>

<svelte:window bind:innerWidth={windowWidth}/>

<div class="chart-small">
  <div class="chart-small-card">
    <div class="chart-small-bn">
      <enhanced:img class="chart-small-img" src={Banner} alt="{title}"/>
    </div>
    <BlockLink external classes={["chart-small-inner"]} href={link}>
      <p class="chart-small-meta" bind:clientWidth={titleWidth} class:text-cutoff={clearance < 0}
      style:mask-image={clearance < 0 ? `linear-gradient(90deg, #f0f0f0 ${windowWidth-(96+132)}px, transparent ${windowWidth-(76+132)}px)` : ""}>
        {title}
        {#if contrib}
          <span class="chart-small-contrib">(with {contrib})</span>
        {/if}
      </p>
      {#if pack}
        <p class="chart-small-desc">from <b>{pack}</b><span class="symbol-sup"></span></p>
      {:else}
        <p class="chart-small-desc"><b>single</b><span class="symbol-sup"></span></p>
      {/if}
    </BlockLink>
  </div>
</div>