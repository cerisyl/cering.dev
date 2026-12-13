<script lang="js">
	import Meta from 'components/layout/Meta.svelte';
	import GreebleBlock from 'components/greebles/Block.svelte';
	import GreebleLine from 'components/greebles/Line.svelte';
  import WebBadge from 'components/WebBadge.svelte';
  import Friend from 'components/pages/Friend.svelte';
  import data from 'src/data/badges.yaml';
	import Link from 'components/text/Link.svelte';
	import { Masonry } from 'svelte-widgets';
  import { audio, playSound } from "src/routes/sfx.svelte";

  // badge copying
  let tooltipText = "click to copy me!";
  const copyButton = async () => {
    playSound(audio.copy);
    await navigator.clipboard.writeText(`<a href="https://cering.dev"><img src="https://cering.dev/img/88x31/ceri.gif" alt="cering.dev site button" width="88" height="31"></a>`);
    tooltipText = "copied! 💜";
  };
  const resetTooltipText = async () => {
    await setTimeout(() => {
      tooltipText = "click to copy me!";
    }, 100);
  };

  // for masonry
  data.misc.forEach((x,i) => data.misc[i].id = i);
</script>

<svelte:head>
  <Meta title="friends" desc='friends, projects, and badges from across the internet'/>
</svelte:head>

<GreebleBlock text="friends"/>

<h1 class="right">friends</h1>
<p>i've come across a lot of cool and interesting things across the internet. 
here are a couple of friends, projects, and other curosities that i really like!</p>

<h2 class="spacer0">network neighborhood</h2>
<p>my friends! there aren’t many listed here, but that just means i need to do a better job convincing them to make sites...</p>

<Friend name="ivrry" badge="ivrry" url="https://ivrry.nekoweb.org", hotlink="/assets/images/button.png">
  <p>it’s <b>Noelle Willows</b>! this girl makes really cool metalheart and vectorheart forms, has a great eye for web design, and also has banger music taste.</p>
</Friend>
<Friend name="jade" badge="oatzone" url="https://oat.zone" hotlink="/badges/oatzone.png">
  <p><b>Jade</b> is an awesome weirdo, who i met through the ITG mods scene. it’s a big reason why i got into NixOS. i love computer freaks !!!</p>
</Friend>
<Friend name="ash" badge="meowgarden" url="https://meow.garden">
  <p>the wonderfully articulated <b>Ash</b> blogs about music production and computers. her posts are always a treat, highly recommend!</p>
</Friend>
<Friend name="azalea" badge="mayf" url="https://mayf.pink" hotlink="/data/main/buttons/__mayf.gif">
  <p><b>Mayflower</b> is an absolute troublemaker, responsible for the sensation known as <Link external href="https://yugoslavia.best">yugoslavia.best</Link>. they’re also quite fond of Car .</p>
</Friend>

<h2 class="spacer0">cool places</h2>
<p>i’m not mutually associated with any of the netizens below, but i really love their work!</p>

<Friend name="melankorin" badge="melankorin" url="https://melankorin.net" hotlink="/assets/img/buttons/button-2.gif?cbh=c3f487151f3951f01d929cb8c0289bef">
  <p><b>Kori’s</b> site is a masterclass in design, archival, and autism. this is a good example of what i’m striving for here in my corner of the net!</p>
</Friend>
<Friend name="reileky" badge="reileky" url="https://reileky.com" hotlink="/assets/img/ashling_button.png">
  <p>i found <b>reileky’s</b> art through their work at <Link external href="https://hajimeli.net">Hajimeli</Link>. they have a lovely style, i highly encourage taking a peek at their stuff!</p>
</Friend>

<h2 class="spacer0">button collection</h2>
<p>interests, tools, and cliques!</p>

<div class="btncollection">
  <Masonry class="btncollection-all" items={data.misc} order={"row-first"} min_col_width={88} gap={4} animate={false}>
    {#snippet children({ item })}
      <WebBadge {...item}/>
    {/snippet}
  </Masonry>
  <GreebleLine noMargin text="buttons by me"/>
  <div class="btncollection-mine">
    {#each data.mine as button}
      <WebBadge {...button}/>
    {/each}
  </div>
</div>

<div class="mybtn">
  <div class="mybtn-call">
    <p class="mybtn-call-head">want my button?</p>
    <p class="mybtn-call-text">click to copy! hotlinking encouraged!</p>
  </div>
  <p class="mybtn-arrow">⟵</p>
  <button class="mybtn-btn" onclick={copyButton} onmouseleave={resetTooltipText}>
    <div class="tooltip-big">
      <img src="/img/88x31/ceri.gif" alt="cering.dev">
      <span class="tooltip-big-text">{tooltipText}</span>
    </div>
  </button>
</div>

