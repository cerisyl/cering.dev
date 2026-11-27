<script lang="js">
	import Meta from 'components/layout/Meta.svelte';
	import GreebleBlock from 'components/greebles/Block.svelte';
	import GreebleLine from 'components/greebles/Line.svelte';
	import Support from 'components/pages/Support.svelte';
</script>

<svelte:head>
  <Meta title="support" desc='support me and my projects'/>
</svelte:head>

<GreebleBlock text="support"/>

<h1 class="right">support</h1>

<p>while i don’t expect financial support for my projects and extracurricular work, i certainly won’t turn down generosity! the best ways to support me are through these platforms:</p>

<GreebleLine right text="platforms"/>

<div class="support-outer">
	<Support platform="paypal" url="https://www.paypal.com/donate/?hosted_button_id=R5LH55LA2HPLW">
		<p>my preferred method of support. if you want to make a one-time donation, this is the place for it!</p>
	</Support>

	<Support platform="patreon" url="https://patreon.com/cering">
		<p>this is strictly here for monthly donations. currently i have no plans of hosting exclusive content!</p>
	</Support>

	<Support platform="twitch" url="https://subs.twitch.tv/cerisyl">
		<p>i occasionally stream here! if your timing is right, i’ll be sure to give your subscription a shoutout!</p>
	</Support>

	<Support platform="bandcamp" url="https://cering.bandcamp.com/">
		<p>if you have to use any streaming service, fill your cart on Bandcamp Friday if you like what you hear!</p>
	</Support>
</div>

<p class="center">from the bottom of my heart, <b>thank you</b> to anyone and everyone who has supported me!</p>