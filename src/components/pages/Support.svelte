<script>
  let { children, platform, url } = $props();
  import BlockLink from "components/BlockLink.svelte";

  // import svgs
  const icons = import.meta.glob(
    '/src/img/icons/**.svg',
    { eager: true, query: '?raw', import: 'default' }
  );
  let icon = icons[`/src/img/icons/${platform}.svg`];
</script>

<BlockLink external classes={["support"]} href={url}>
  <p class="support-head">
    {platform}
  </p>
  <div class="support-icon">
    {@html icon}
  </div>
  <div class="support-desc">
    {@render children()}
  </div>
</BlockLink>