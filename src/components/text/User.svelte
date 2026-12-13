<script>
  let { uname } = $props();
  import { audio, playSound } from "src/routes/sfx.svelte";

  const users = {
    "mangoafterdawn": {color: "#ccea4e", link: "https://mangoafterdawn.bsky.social"},
    "sorae":          {color: "#8b96e9", link: "https://soraeee.bsky.social"},
    "som1sezhi":      {color: "#6acad1", link: "https://github.com/som1sezhi"}
  }

  const style = `
    color: color-mix(in oklab, ${users[uname].color} 100%, black 50%);
    background-color: color-mix(in oklab, ${users[uname].color} 100%, white 80%);
  `;

</script>

<a class="user external block-link" {style} href={users[uname].link}
target="_blank" rel="noopener" onclick={playSound(audio.click)}>@{uname}</a>