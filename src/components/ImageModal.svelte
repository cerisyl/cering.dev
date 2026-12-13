<script>
  let { images } = $props();
  import { uiState } from '$lib/shared.svelte.js';

  const count = images.length;

  // Modal state
	let visible = $state(false);
	let index = $state(0);
	export const toggleModal = (i=0) => {
    index = i;
    uiState.modalOpen = !uiState.modalOpen;
    uiState.frozen = uiState.modalOpen;
	};

  const onKeyDown = e => {
    switch (e.key) {
      case "ArrowLeft":   index = index > 0 ? index-1 : count-1 ; break;
      case "ArrowRight":  index = index < count-1 ? index+1 : 0 ; break;
      case "Escape":      uiState.modalOpen = false; uiState.frozen = false;
    };
  };
</script>

<svelte:window on:keydown|preventDefault={onKeyDown}/>

{#if uiState.modalOpen}
  {#key index}
    <div class="modal">
      <p class="modal-index">
        viewing <b>{index + 1} of {count}</b>
        <br>
        <span class="modal-comment">navigate with arrow keys, left-click or press escape to leave</span>
      </p>
      <img class="modal-image" src={images[index].source} alt={images[index].caption} loading="lazy">
      <p class="modal-caption">{@html images[index].caption}</p>
    </div>
  {/key}
{/if}