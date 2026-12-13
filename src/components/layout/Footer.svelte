<script lang="js">
	import Link from 'components/text/Link.svelte';
  import BlockLink from "components/BlockLink.svelte";
  import { audio, playSound } from "src/routes/sfx.svelte";

  const socials = [
    {name: "Discord",   url: "discord://discord.com/users/210385938918932480"},
    {name: "Bluesky",   url: "https://bsky.app/profile/cering.dev"},
    {name: "YouTube",   url: "https://www.youtube.com/cering"},
    {name: "Twitch",    url: "https://twitch.tv/cerisyl"},
    {name: "Bandcamp",  url: "https://cering.bandcamp.com/"},
    {name: "Github",    url: "https://github.com/cerisyl"},
    {name: "mail",      url: "mailto:hello@cering.dev"},
  ];

  // import svgs
  const icons = import.meta.glob(
    '/src/img/icons/**.svg',
    { eager: true, query: '?raw', import: 'default' }
  );
  const getIcon = name => icons[`/src/img/icons/${name.toLowerCase()}.svg`];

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

</script>

<footer class="footer">
  <div class="socials">
    {#each socials as social}
      <BlockLink external classes={["socials-link"]} href={social.url}> <!--title={social.name} aria-label={social.name}-->
        {@html getIcon(social.name)}
      </BlockLink>
    {/each}
  </div>
  <div class="footer-bg">
    <div class="footer-bg-inner"></div>
  </div>
  <div class="footer-inner">
    <button class="footer-8831" onclick={copyButton} onmouseleave={resetTooltipText}>
      <div class="tooltip-8831">
        <img src="/img/88x31/ceri.gif" alt="cering.dev">
        <span class="tooltip-8831-text">{tooltipText}</span>
      </div>
    </button>
    <p class="footer-text">
      <b>© {new Date().getFullYear()} ceri enn</b>
      <span class="footer-shouts">version {__VERSION__} · <Link classes={["footer-map"]} href="/tree">site map</Link></span>
    </p>
  </div>
</footer>