<script lang="js">
  let { contents } = $props();
  import Link from "./text/Link.svelte";

  let hideContents = $state(false);
  const toggleContents = () => {hideContents = !hideContents};
</script>

<div class="toc">
  <div class="toc-top">
    <p class="toc-top-text">contents</p>
    <button class="toc-top-min" onclick={toggleContents} aria-label={hideContents ? "show" : "hide"}>
      {hideContents ? "󰐕" : "󰍴"}
    </button>
  </div>
  <ol class="toc-root" class:hidden={hideContents}>
    {#each contents as content}
      {@const id = content.name.replace(" ","-").toLowerCase()}
      <li><Link href={`#${id}`}>{content.name}</Link></li>
      {#if content.children}
        <ol>
          {#each content.children as child}
            {@const jd = child.name.replace(" ","-").toLowerCase()}
            <li><Link href={`#${jd}`}>{child.name}</Link></li>
          {/each}
        </ol>
      {/if}
    {/each}
  </ol>
</div>