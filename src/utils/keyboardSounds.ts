
export const playKeyboardSound = (type: 'keypress' | 'error' | 'complete') => {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  
  if (type === 'keypress') {
    // Create a more realistic creamy linear switch sound
    // This mimics the downstroke and upstroke of a linear switch
    
    // Downstroke (key press)
    const downOscillator = audioContext.createOscillator();
    const downGain = audioContext.createGain();
    const downFilter = audioContext.createBiquadFilter();
    
    downOscillator.connect(downFilter);
    downFilter.connect(downGain);
    downGain.connect(audioContext.destination);
    
    // Linear switch characteristics: quick, clean, no tactile bump
    downOscillator.frequency.setValueAtTime(280 + Math.random() * 40, audioContext.currentTime);
    downFilter.frequency.setValueAtTime(1200, audioContext.currentTime);
    downFilter.Q.setValueAtTime(2, audioContext.currentTime);
    
    downGain.gain.setValueAtTime(0, audioContext.currentTime);
    downGain.gain.linearRampToValueAtTime(0.02, audioContext.currentTime + 0.005);
    downGain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.025);
    
    downOscillator.start(audioContext.currentTime);
    downOscillator.stop(audioContext.currentTime + 0.025);
    
    // Upstroke (key release) - delayed slightly
    setTimeout(() => {
      const upOscillator = audioContext.createOscillator();
      const upGain = audioContext.createGain();
      const upFilter = audioContext.createBiquadFilter();
      
      upOscillator.connect(upFilter);
      upFilter.connect(upGain);
      upGain.connect(audioContext.destination);
      
      upOscillator.frequency.setValueAtTime(220 + Math.random() * 30, audioContext.currentTime);
      upFilter.frequency.setValueAtTime(800, audioContext.currentTime);
      upFilter.Q.setValueAtTime(1.5, audioContext.currentTime);
      
      upGain.gain.setValueAtTime(0, audioContext.currentTime);
      upGain.gain.linearRampToValueAtTime(0.015, audioContext.currentTime + 0.003);
      upGain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.02);
      
      upOscillator.start(audioContext.currentTime);
      upOscillator.stop(audioContext.currentTime + 0.02);
    }, 15);
    
  } else if (type === 'error') {
    // Softer error sound
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();
    
    oscillator.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(150, audioContext.currentTime);
    filter.frequency.setValueAtTime(400, audioContext.currentTime);
    filter.Q.setValueAtTime(3, audioContext.currentTime);
    
    gainNode.gain.setValueAtTime(0.03, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.2);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
    
  } else if (type === 'complete') {
    // Pleasant completion chime
    const frequencies = [523.25, 659.25, 783.99]; // C5, E5, G5 chord
    
    frequencies.forEach((freq, index) => {
      setTimeout(() => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        const filter = audioContext.createBiquadFilter();
        
        oscillator.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
        filter.frequency.setValueAtTime(2000, audioContext.currentTime);
        filter.Q.setValueAtTime(1, audioContext.currentTime);
        
        gainNode.gain.setValueAtTime(0.06, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.8);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.8);
      }, index * 100);
    });
  }
};
