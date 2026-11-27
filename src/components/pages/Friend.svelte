<script>
  let { children, name, badge, url, hotlink } = $props();
  import BlockLink from "components/BlockLink.svelte";

  const urlShort = url.match(/\/\/(.*)/)[1];
  let imageSrc = $state(`/img/88x31/${badge}.gif`);
  let stopLoad = $state(false);
  const loadHotlink = () => {
    if (hotlink && stopLoad === true) {
      imageSrc = `${url}${hotlink}`;
    }
  };
  const loadFallback = () => {
    imageSrc = `/img/88x31/${badge}.gif`;
    stopLoad = true;
  }

</script>

<div class="friend">
  <div class="friend-desc">
    <h3>{name}</h3>
    {@render children()}
  </div>
  <BlockLink external href={url}>
    <img src={imageSrc} alt={`badge for ${urlShort}`} onload={loadHotlink} onerror={loadFallback}/>
  </BlockLink>
</div>