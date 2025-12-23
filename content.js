/**
 * Floatube - Content Script
 * Detects the active video element and toggles Picture-in-Picture mode.
 */

(async () => {
    // 1. Detect the video element
    // YouTube typically has one main <video> element.
    // Querying specifically for 'video' is usually sufficient.
    const video = document.querySelector('video');
  
    if (!video) {
      console.warn('[Floatube] No <video> element found on this page.');
      alert('Floatube: No video player found.');
      return;
    }
  
    // 2. Check for functionality support
    if (document.pictureInPictureEnabled === false) {
      console.error('[Floatube] Picture-in-Picture is disabled or not supported.');
      return;
    }
  
    try {
      // 3. Toggle Logic
      if (document.pictureInPictureElement) {
        // If PiP is active, exit it.
        await document.exitPictureInPicture();
        console.log('[Floatube] Exited Picture-in-Picture.');
      } else {
        // If PiP is inactive, request it.
        // NOTE: This usually requires a user gesture.
        // Chrome's 'activeTab' + 'action.onClicked' allows the background script
        // to execute this script, which inherits the user activation in many contexts,
        // but strict policies might block it if the page hasn't been interacted with.
        await video.requestPictureInPicture();
        
        // Fix: Release focus from the video element and window to prevent it 
        // from stealing focus when switching Spaces/Desktops.
        video.blur();
        window.blur();
        
        console.log('[Floatube] Entered Picture-in-Picture.');
      }
    } catch (error) {
      console.error(`[Floatube] Action failed: ${error.message}`);
      
      // Provide user feedback for common errors
      if (error.name === 'NotAllowedError') { // Common for gesture issues
         alert('Floatube: Failed to toggle PiP. Try clicking the video to give it focus, then try again.');
      } else {
         console.log(error);
      }
    }
  })();
