<script lang="js">
  import Header from 'components/layout/Header.svelte';
  import Sidebar from 'components/layout/Sidebar.svelte';
  import Footer from 'components/layout/Footer.svelte';
  import '../stylus/main.styl';

  let { children } = $props();
  export const prerender = true;
</script>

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