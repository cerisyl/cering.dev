<script lang="js">
  import Header from 'components/layout/Header.svelte';
  import Sidebar from 'components/layout/Sidebar.svelte';
  import Footer from 'components/layout/Footer.svelte';
  import { afterNavigate } from '$app/navigation';
  import { uiState, frozen } from '$lib/shared.svelte.js';
  import { audio } from "src/routes/sfx.svelte";
  import '../stylus/main.styl';
  let { children } = $props();

  export const prerender = true;

  // Handle UI states
  const resetUiStates = () => {
    Object.keys(uiState).forEach(state => uiState[state] = false);
  }
  afterNavigate(() => resetUiStates());
</script>

<div class="sfx">
  <audio bind:this={audio.copy} src="/media/sfx/copy.wav" preload="auto"></audio>
  <audio bind:this={audio.click} src="/media/sfx/click.wav" preload="auto"></audio>
  <audio bind:this={audio.press} src="/media/sfx/press.wav" preload="auto"></audio>
  <audio bind:this={audio.whoosh} src="/media/sfx/whoosh.wav" preload="auto"></audio>
</div>

<div class="overlays" aria-hidden="true">
  <img src="/img/overlays/texture.webp" alt="">
</div>

<main>
  <div class="wrapper">
    <div class="window">
      <Header/>
      <Sidebar/>
      <div class="content">
        <div class="content-border"></div>
        <div class="content-inner">
          {@render children()}
        </div>
        <img class="ceri" src="/img/ceri.gif" alt="hi! i'm ceri!">
      </div>
      <div class="frieza" class:frieza-active={frozen.value} onclick={resetUiStates} aria-hidden="true"></div>
      <Footer/>
    </div>
  </div>
</main>