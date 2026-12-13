<script lang="js">
  let { children, name, langs, live, source, image } = $props();
	import GreebleLine from '../greebles/Line.svelte';
	import LangBadge from 'components/LangBadge.svelte';
	import Action from 'components/Action.svelte';
</script>

<div class="website-top">
  <h2 class="website-header">{name}</h2>
  <div class="website-langs">
    {#each langs as lang}
      <LangBadge {lang}/>
    {/each}
  </div>
</div>

<div class="website-actions spacer">
  {#if live}
    <Action href={live} text="live" icon=""/>
  {/if}
  {#if source}
    <Action href={source} text="source" icon=""/>
  {/if}
</div>

<div class="website">
  <enhanced:img class="website-img" src={image.src} alt={image.alt}/>
  <div class="website-about">
    <GreebleLine text="about"/>
    <div class="website-desc">
      {@render children()}
    </div>
  </div>
</div>