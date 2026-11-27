<script>
  let { children, src, alt, right=false } = $props();
  const mainClass = right ? "figure-right" : "figure-left";
</script>

<figure class={mainClass}>
  <img class="figure-image" {src} {alt}>
  <figcaption class="figure-caption">
    {@render children()}
  </figcaption>
</figure>