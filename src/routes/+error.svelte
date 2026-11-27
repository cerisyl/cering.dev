<script lang="js">
	import Meta from 'components/layout/Meta.svelte';
	import GreebleBlock from 'components/greebles/Block.svelte';
	import { page } from '$app/state';
</script>

<svelte:head>
  <Meta title={page.status} desc=""/>
</svelte:head>

<GreebleBlock text={page.status} noMargin={false}/>

<h1 class="spacer0">{page.status}</h1>
<p>{page.error.message.toLowerCase()}. whatever you're looking for isn't here!</p>