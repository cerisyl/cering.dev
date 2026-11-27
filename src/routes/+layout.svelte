<script lang="js">
  import Header from 'components/layout/Header.svelte';
  import Sidebar from 'components/layout/Sidebar.svelte';
  import Footer from 'components/layout/Footer.svelte';
  import { audio } from "src/routes/sfx.svelte";
  import '../stylus/main.styl';

  let { children } = $props();
  export const ssr = true;
  export const prerender = true;
</script>

<div class="sfx">
  <audio bind:this={audio.copy} src="/media/sfx/copy.wav" preload="auto"></audio>
  <audio bind:this={audio.click} src="/media/sfx/click.wav" preload="auto"></audio>
  <audio bind:this={audio.hover} src="/media/sfx/hover.wav" preload="auto"></audio>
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
      </div>
      <Footer/>
    </div>
  </div>
</main>