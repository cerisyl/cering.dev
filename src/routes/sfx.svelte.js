export const audio = $state({ 
  copy:   {},
  click:  {},
  hover:  {},
  press:  {},
  whoosh: {},
});

export const playSound = audio => {
  if (audio) {
    audio.currentTime = 0;
    audio.play();
  }
}