/**
 * Floatube - Background Service Worker
 * Handles browser action clicks and injects the content script.
 */

chrome.action.onClicked.addListener(async (tab) => {
  // Guard clause: Check if we have a tab ID and it's a valid http/https page
  // activeTab permission ensures we can script it if invoked by user.
  if (!tab.id) return;

  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['content.js']
    });
    console.log(`[Floatube] Script injected into tab ${tab.id}`);
  } catch (err) {
    console.error(`[Floatube] Injection failed: ${err.message}`);
    // Optional: We could notify the user via a badge or generic alert if injection fails completely
  }
});
