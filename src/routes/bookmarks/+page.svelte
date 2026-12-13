<script lang="js">
	import Meta from 'components/layout/Meta.svelte';
  import Contents from 'components/Contents.svelte';
	import GreebleBlock from 'components/greebles/Block.svelte';
  import HeadExt from 'components/text/HeadExt.svelte';
  import BlockLink from 'components/BlockLink.svelte';
  import data from 'src/data/bookmarks.yaml';

  const dataKeys = Object.keys(data);
  const contents = dataKeys.map(key => { return {name: key} })
</script>

<svelte:head>
  <Meta title="bookmarks" desc='bookmarks and interesting finds from across the internet'/>
</svelte:head>

<GreebleBlock text="bookmarks"/>

<h1 class="right" id="top">bookmarks</h1>
<div class="flowroot">
  <Contents {contents}/>
  <p>as a netizen, there are so many useful tools and resources that i’ve stumbled on. it’s always difficult to even find the right opportunities to share them in conversation with friends, so i’m giving you, the user, a list of my favorites!</p>
</div>

{#each dataKeys as datum}
  <HeadExt classes={["spacer0"]} page="bookmarks" id={datum.replace(" ","-")} text={datum}/>
  <p>{@html data[datum].desc}</p>
    <div class="bookmark-section">
    {#each data[datum].items as entry}
      <p class="bookmark-wrapper">
        <BlockLink external href={entry.url} classes={["bookmark"]}>
          <span class="bookmark-title-outer">
            <span class="bookmark-title">
              {#if entry.favicon}
                <img class="bookmark-icon" src={`/img/favicons/${entry.favicon}.png`} alt={`${entry.favicon} icon`}>
              {/if}
              {entry.name}
            </span>
          </span>
          <span class="bookmark-desc">{@html entry.desc}</span>
        </BlockLink>
      </p>
    {/each}
  </div>
{/each}
