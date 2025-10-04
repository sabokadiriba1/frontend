// utils/playSound.ts
export function playSound(name: 'save' | 'submit' | 'error' | 'success') {
  const soundMap: Record<string, string> = {
    save: '/sounds/save.mp3',
    submit: '/sounds/submit.mp3',
    error: '/sounds/error.mp3',
    success: '/sounds/success.mp3',
  };

  const soundUrl = soundMap[name];
  if (soundUrl) {
    const audio = new Audio(soundUrl);
    audio.play().catch((e) => {
      console.warn('Sound playback failed:', e);
    });
  }
}
