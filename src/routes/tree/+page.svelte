<script lang="js">
	import Meta from 'components/layout/Meta.svelte';
	import TreeEntry from 'components/pages/TreeEntry.svelte';
  import { tree } from '$lib/generated/tree.ts';

  const formatSize = n => new Intl.NumberFormat('en-US', {
    notation: 'compact',
    compactDisplay: 'short',
    minimumFractionDigits: (Math.log10(n) % 3 < 1 ? 1 : 0),
    maximumFractionDigits: (Math.log10(n) % 3 < 1 ? 1 : 0)
  }).format(n);
  const treeTotal = formatSize(tree.reduce((a, v) => a + v.size, 0));
</script>

<svelte:head>
  <Meta noindex title="tree" desc='the site map of cering.dev'/>
</svelte:head>

<div class="tree">
  <p class="tree-start">$ <span class="tree-green">tree</span></p>
  <p class="tree-start">total {treeTotal}</p>
  {#each tree as entry}
    <TreeEntry {...entry}/>
  {/each}
</div>