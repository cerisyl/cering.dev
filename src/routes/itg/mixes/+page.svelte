<script lang="js">
	import Meta from 'components/layout/Meta.svelte';
	import GreebleBlock from 'components/greebles/Block.svelte';
	import GreebleExs from 'components/greebles/Exs.svelte';
  import Contents from 'components/Contents.svelte';
	import Mix from 'components/Mix.svelte';
  import HeadExt from 'components/text/HeadExt.svelte';
	import Link from 'components/text/Link.svelte';
  import data from 'src/data/mix.yaml';

	const contents = [
		"Stamina RPG", "CERiSTREAMS", "CERiSTREAMS 2", "soul2sky", "Other"
	].map(x => { return {name: x} });
</script>

<svelte:head>
  <Meta noindex title="mixes" desc='mixes for the ITG community'/>
</svelte:head>

<GreebleBlock text="mixes"/>

<h1 class="right" id="top">mixes</h1>

<div class="flowroot">
	<Contents page="itg/mixes" {contents}/>
</div>

<HeadExt id="stamina-rpg" page="itg/mixes" text="Stamina RPG"/>
{#each data.srpg as mix}
	<Mix {...mix}/>
{/each}

<GreebleExs/>

<HeadExt id="ceristreams" page="itg/mixes" text="CERiSTREAMS"/>
<p><Link href="/itg/streams">Download CERiSTREAMS</Link></p>
{#each data.streams as mix}
	<Mix {...mix}/>
{/each}

<HeadExt id="ceristreams-2" page="itg/mixes" text="CERiSTREAMS 2"/>
<p><Link href="/itg/streams2">Download CERiSTREAMS 2</Link></p>
{#each data.streams2 as mix}
	<Mix {...mix}/>
{/each}

<GreebleExs/>

<HeadExt id="soul2sky" page="itg/mixes" text="soul2sky"/>
<p>Future release</p>
{#each data.porter as mix}
	<Mix {...mix}/>
{/each}

<GreebleExs/>

<HeadExt id="other" page="itg/mixes" text="other"/>
{#each data.misc as mix}
	<Mix {...mix}/>
{/each}