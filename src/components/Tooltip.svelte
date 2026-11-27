<script>
  let { children, text, extraClasses } = $props();
</script>

<div class="tooltip">
  {@render children()}
  <span class="tooltip-text">{text}</span>
</div>