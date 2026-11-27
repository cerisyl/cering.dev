<script lang="js">
  import SidebarSection from "./SidebarSection.svelte";
  import Webring from "./Webring.svelte";
  // import WebBadge from 'components/WebBadge.svelte';
  // import data from 'src/data/badges.yaml';

  // let button;
  // const loadRandomBadge = () => {
  //   const dataMerged = [...data.mine, ...data.misc];
  //   button = dataMerged[Math.floor(Math.random() * dataMerged.length)];
  // }

</script>

<nav class="nav">

  <div class="nav-main">
    <SidebarSection title="itg content" icon="󰊖" links={[
      {name: "ceristreams 2", href: "/itg/streams2", extra: "(new!)"},
      {name: "stamina",       href: "/itg/stamina"},
      {name: "mods",          href: "/itg/mods"},
      {name: "tech",          href: "/itg/tech"},
      {name: "mixes",         href: "/itg/mixes"},
    ]}/>

    <!-- <SidebarSection title="blogs" icon="" links={[
      {name: "blog",          href: "/blog", extra: "(coming soon!)"},
      {name: "microblog",     href: "/microblog"},
      {name: "rss",           href: "/rss.xml"}
    ]}/> -->

    <SidebarSection title="hobbies" icon="" links={[
      {name: "graphics",      href: "/graphics"},
      {name: "webdev",        href: "/webdev"},
      {name: "music works",   href: "https://cering.bandcamp.com/"},
    ]}/>

    <!-- <SidebarSection title="club ceri" icon="" links={[
      {name: "about",         href: "/about"},
      {name: "playlists",     href: "/playlists"},
      {name: "gallery",       href: "/gallery"},
      {name: "tools",         href: "/tools"},
    ]}/> -->

    <!-- <SidebarSection title="reviews" icon="󰓎" links={[
      {name: "music",         href: "/music"},
      {name: "movies+tv",     href: "/movies-tv"},
      {name: "anime",         href: "/anime"},
      {name: "reviews",       href: "/reviews"},
    ]}/> -->

    <!-- <SidebarSection title="work" icon="󰨭" links={[
      {name: "commissions",   href: "/commissions", extra: "(open!)"},
      {name: "resume",        href: "/resume"},
    ]}/> -->

    <!-- <SidebarSection title="cache" icon="󰉉" links={[
      {name: "games",         href: "/games"},
      {name: "commercials",   href: "/commercials"},
      {name: "bookmarks",     href: "/bookmarks"},
    ]}/> -->

    <SidebarSection title="misc" icon="" links={[
      {name: "about",         href: "/about"},
      {name: "friends",   href: "/friends"},
      // {name: "history",   href: "/history"},
      {name: "support",   href: "/support"},
    ]}/>

  </div>
  <div class="nav-bottom">
    <p class="nav-header">webrings</p>
    <Webring name="itg" prev="https://rems-works.neocities.org/" next="https://rems-works.neocities.org/"/>
  </div>
</nav>