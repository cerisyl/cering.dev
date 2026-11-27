<script lang="js">
	import Meta from 'components/layout/Meta.svelte';
	import GreebleLine from 'components/greebles/Line.svelte';
	import GreebleBlock from 'components/greebles/Block.svelte';
  import BlockLink from "components/BlockLink.svelte";
</script>

<svelte:head>
  <Meta title="home" desc="a divine intranet being, a netizen stuck in the 2000s."/>
</svelte:head>

<GreebleBlock noMargin={false} text="home"/>

<div class="home-heroes">
  <div class="home-heroes-main">
    <p>what's new?</p>
    <BlockLink classes={["hero-withside"]} href="/itg/streams2">
      <img src="/img/hero/home-main.png" alt="CERiSTREAMS 2 is out now!">
    </BlockLink>
  </div>

  <GreebleLine noMargin right text="what else to see?"/>

  <div class="home-heroes-ex">
    <div class="home-heroes-ex-l">
      <BlockLink classes={["hero"]} href="/rss.xml">
        <img src="/img/hero/home-sm.png" alt="Subscribe to the RSS feed">
      </BlockLink>
      <BlockLink classes={["hero"]} href="/itg/mods">
        <img src="/img/hero/home-md.png" alt="Explore modfiles">
      </BlockLink>
    </div>
    <BlockLink classes={["hero"]} href="/graphics">
      <img src="/img/hero/home-lg.png" alt="Graphics">
    </BlockLink>
  </div>
</div>

<!-- <GreebleExs/>

<div class="double">
  <div class="double-left">
    <h2>weekly thoughts</h2>
    <GreebleBlock noMargin={false} text="2026 nov 14"/>
    <p>x</p>
    <h3>media</h3>
    <p>currently playing: <b>.</b></p>
  </div>
  <div class="double-right">
    <h2>media center</h2>
    <p>feeling: <b>.</b></p>
    <p>watching: <b>.</b></p>
    <p>playing: <b>.</b></p>
    <p>listening to: <b>.</b></p>
  </div>
</div> -->