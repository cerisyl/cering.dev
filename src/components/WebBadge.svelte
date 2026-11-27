<script>
  let { badge, alt, url } = $props();
  import BlockLink from "components/BlockLink.svelte";
</script>

{#if url}
  <BlockLink external href={url}>
    <img src={`/img/88x31/${badge}.gif`} {alt}/>
  </BlockLink>
{:else}
  <img src={`/img/88x31/${badge}.gif`} {alt}/>
{/if}