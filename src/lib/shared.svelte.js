export const uiState = $state({ 
  navOpen: false,
  modalOpen: false,
});

const isFrozen = $derived(uiState.navOpen || uiState.modalOpen);
export const frozen = {
  get value() { return isFrozen; }
};