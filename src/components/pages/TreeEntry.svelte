<script>
  let { title, url, prefix, numFiles, isDir, mtime, size } = $props();
  import Link from "components/text/Link.svelte";

  const padStr = (x, n) => String(x).padStart(n, " ");
  const perms = isDir ? "drwxr-xr-x" : "-rw-r--r--";
  const fname = isDir ? title : `${title}.html`;

  const formatSize = n => {
    const formatted = new Intl.NumberFormat('en-US', {
      notation: 'compact',
      compactDisplay: 'short',
      minimumFractionDigits: (Math.log10(n) % 3 < 1 ? 1 : 0),
      maximumFractionDigits: (Math.log10(n) % 3 < 1 ? 1 : 0)
    }).format(n);
    return padStr(formatted, 4);
  }

  const now = new Date();
  const formatTime = ms => {
    const time = new Date(ms);
    const month = time.toLocaleString('en-US', { month: 'short' });
    const suffix = now.getFullYear() === time.getFullYear()
      ? time.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
      : time.getFullYear()
    return `${month} ${padStr(time.getDate()+1, 2)} ${suffix}`
  };

</script>

<p class="tree-entry">
  <span class="tree-perms">{perms}</span>
  <span class="tree-files">{padStr(numFiles, 2)}</span>
  <span class="tree-owner"><b>ceri</b> users</span>
  <span class="tree-size">{formatSize(size)}</span>
  <span class="tree-mtime">{formatTime(mtime)}</span>
  {#if url !== "/"}
    <span class="tree-indent">{prefix}</span>
  {/if}
  {#if url}
    <Link classes={["tree-name"]} href={url}>{fname}</Link>
  {:else}
    <span class="tree-name">{fname}</span>
  {/if}
</p>