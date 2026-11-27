<script lang="js">
  let { name, prev, next } = $props();
  import BlockLink from "components/BlockLink.svelte";
</script>

<div class="nav-webring">
  <BlockLink classes={["nav-webring-prev"]} href={prev}>prev</BlockLink> <!--aria-label="Previous">prev-->
  <span class="nav-webring-name">{name}</span>
  <BlockLink classes={["nav-webring-next"]} href={next}>next</BlockLink> <!--aria-label="Next"-->
</div>