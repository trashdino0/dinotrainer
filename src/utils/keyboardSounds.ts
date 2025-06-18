
export const playKeyboardSound = (type: 'keypress' | 'error' | 'complete', volume: number = 0.3, enabled: boolean = true) => {
  if (!enabled) return;
  
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  
  if (type === 'keypress') {
    // Enhanced creamy linear switch sound with more realistic characteristics
    
    // Primary downstroke with multiple frequency components
    const downOscillator1 = audioContext.createOscillator();
    const downOscillator2 = audioContext.createOscillator();
    const downGain = audioContext.createGain();
    const downFilter = audioContext.createBiquadFilter();
    
    // Create slight frequency variations for more realistic sound
    const baseFreq = 280 + Math.random() * 40;
    downOscillator1.frequency.setValueAtTime(baseFreq, audioContext.currentTime);
    downOscillator2.frequency.setValueAtTime(baseFreq * 1.5, audioContext.currentTime);
    
    downOscillator1.connect(downFilter);
    downOscillator2.connect(downFilter);
    downFilter.connect(downGain);
    downGain.connect(audioContext.destination);
    
    // Linear switch characteristics: smooth, consistent travel
    downFilter.frequency.setValueAtTime(1200, audioContext.currentTime);
    downFilter.Q.setValueAtTime(2.5, audioContext.currentTime);
    
    downGain.gain.setValueAtTime(0, audioContext.currentTime);
    downGain.gain.linearRampToValueAtTime(volume * 0.15, audioContext.currentTime + 0.003);
    downGain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.02);
    
    downOscillator1.start(audioContext.currentTime);
    downOscillator2.start(audioContext.currentTime);
    downOscillator1.stop(audioContext.currentTime + 0.02);
    downOscillator2.stop(audioContext.currentTime + 0.02);
    
    // Bottom-out contact sound (very brief)
    setTimeout(() => {
      const contactOsc = audioContext.createOscillator();
      const contactGain = audioContext.createGain();
      const contactFilter = audioContext.createBiquadFilter();
      
      contactOsc.connect(contactFilter);
      contactFilter.connect(contactGain);
      contactGain.connect(audioContext.destination);
      
      contactOsc.frequency.setValueAtTime(180 + Math.random() * 20, audioContext.currentTime);
      contactFilter.frequency.setValueAtTime(600, audioContext.currentTime);
      contactFilter.Q.setValueAtTime(1.8, audioContext.currentTime);
      
      contactGain.gain.setValueAtTime(0, audioContext.currentTime);
      contactGain.gain.linearRampToValueAtTime(volume * 0.08, audioContext.currentTime + 0.001);
      contactGain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.008);
      
      contactOsc.start(audioContext.currentTime);
      contactOsc.stop(audioContext.currentTime + 0.008);
    }, 8);
    
    // Upstroke return sound (delayed)
    setTimeout(() => {
      const upOscillator = audioContext.createOscillator();
      const upGain = audioContext.createGain();
      const upFilter = audioContext.createBiquadFilter();
      
      upOscillator.connect(upFilter);
      upFilter.connect(upGain);
      upGain.connect(audioContext.destination);
      
      upOscillator.frequency.setValueAtTime(220 + Math.random() * 25, audioContext.currentTime);
      upFilter.frequency.setValueAtTime(800, audioContext.currentTime);
      upFilter.Q.setValueAtTime(1.2, audioContext.currentTime);
      
      upGain.gain.setValueAtTime(0, audioContext.currentTime);
      upGain.gain.linearRampToValueAtTime(volume * 0.1, audioContext.currentTime + 0.002);
      upGain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.015);
      
      upOscillator.start(audioContext.currentTime);
      upOscillator.stop(audioContext.currentTime + 0.015);
    }, 25);
    
  } else if (type === 'error') {
    // Gentle error sound with warmth
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();
    
    oscillator.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(140, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(120, audioContext.currentTime + 0.15);
    
    filter.frequency.setValueAtTime(400, audioContext.currentTime);
    filter.Q.setValueAtTime(2.5, audioContext.currentTime);
    
    gainNode.gain.setValueAtTime(volume * 0.25, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.2);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
    
  } else if (type === 'complete') {
    // Triumphant completion chord progression
    const frequencies = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    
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
        
        gainNode.gain.setValueAtTime(volume * 0.4, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 1.2);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 1.2);
      }, index * 80);
    });
  }
};
